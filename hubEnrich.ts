import crypto from 'node:crypto';
import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';
import { GoogleGenAI, Type } from '@google/genai';
import type { ArticleEntities, ContentStatus } from './src/types.ts';
import {
  getArticlesNeedingEmbeddingOrCluster,
  getArticlesNeedingEnrichment,
  getArticlesNeedingFullText,
  getRecentClusters,
  saveArticleEmbeddingAndCluster,
  updateArticleEnrichment,
  updateArticleFullText,
  type StoredArticleRecord,
} from './hubDb.ts';
import { isPaywalledUrl, safeFetchPublic } from './hubSecurity.ts';
import { areSimilarHeadlines, extractCoreHeadline } from './serverTextUtils.ts';

export const GEMINI_ENRICHMENT_MODEL = 'gemini-4-hydrogen';
export const GEMINI_EMBEDDING_MODEL = 'gemini-embedding-2';

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to enable AI enrichment and translation.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function extractArticleFullText(
  article: StoredArticleRecord
): Promise<{ fullText: string | null; contentStatus: ContentStatus }> {
  if (isPaywalledUrl(article.canonicalUrl, article.title, article.summary)) {
    return { fullText: null, contentStatus: 'paywalled_snippet' };
  }

  try {
    const res = await safeFetchPublic(article.canonicalUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      timeoutMs: 8000,
      maxBytes: 2 * 1024 * 1024,
    });

    if (res.status === 401 || res.status === 402 || res.status === 403) {
      return { fullText: null, contentStatus: 'paywalled_snippet' };
    }
    if (res.status < 200 || res.status >= 300 || !res.text) {
      return { fullText: null, contentStatus: 'snippet_only' };
    }

    const contentType = res.headers.get('content-type') || '';
    if (contentType && !/html|xml|text/i.test(contentType)) {
      return { fullText: null, contentStatus: 'snippet_only' };
    }

    const dom = new JSDOM(res.text, { url: article.canonicalUrl });
    try {
      const reader = new Readability(dom.window.document);
      const parsed = reader.parse();
      const body = parsed?.textContent?.replace(/\s+/g, ' ').trim() || '';
      if (body.length < 180) {
        return { fullText: null, contentStatus: 'snippet_only' };
      }
      if (/subscribe to read|sign in to continue|members-only|請登入會員|加入會員即可閱讀/i.test(body.slice(0, 400))) {
        return { fullText: null, contentStatus: 'paywalled_snippet' };
      }
      return {
        fullText: body.slice(0, 25000),
        contentStatus: 'full',
      };
    } finally {
      dom.window.close();
    }
  } catch {
    return { fullText: null, contentStatus: 'snippet_only' };
  }
}

export async function runFullTextExtractionBatch(limit = 25): Promise<number> {
  const candidates = getArticlesNeedingFullText(limit);
  if (candidates.length === 0) return 0;

  let extractedCount = 0;
  const concurrency = 5;
  for (let i = 0; i < candidates.length; i += concurrency) {
    const chunk = candidates.slice(i, i + concurrency);
    await Promise.all(
      chunk.map(async (art) => {
        const result = await extractArticleFullText(art);
        // Mark snippet_only fallback as checked with empty string only if attempted, or keep status distinct
        const storedText = result.fullText ?? '';
        updateArticleFullText(art.id, storedText, result.contentStatus);
        if (result.contentStatus === 'full') extractedCount++;
      })
    );
  }
  return extractedCount;
}

function buildHeuristicEntities(art: StoredArticleRecord): ArticleEntities {
  const text = `${art.title} ${art.summary}`;
  const topic = art.topics[0];
  let eventType = 'other';
  if (topic === 'Tenders & Permitting') eventType = 'tender_permitting';
  else if (topic === 'Government & Policy') eventType = 'policy';
  else if (topic === 'Vessel & Maritime') eventType = 'maritime_vessel';
  else if (topic === 'Finance & CPPA') eventType = 'finance_cppa';
  else if (topic === 'Supply Chain & Contracts') eventType = 'supply_chain_contract';
  else if (topic === 'Grid & Storage') eventType = 'grid_storage';
  else if (topic === 'Wind Farm Update' || topic === 'Floating Wind') eventType = 'construction_milestone';
  else if (topic === 'Non-Wind') eventType = 'non_wind';

  let country: string | null = null;
  if (art.regions.includes('taiwan') || /台灣|臺灣|Taiwan/i.test(text)) country = 'Taiwan';
  else if (art.regions.includes('japan') || /日本|Japan/i.test(text)) country = 'Japan';
  else if (art.regions.includes('korea') || /한국|Korea/i.test(text)) country = 'South Korea';

  const entityFeats = (art.features || []).filter((f) => f.kind === 'entity');
  const firstEnt = entityFeats[0]?.label.split('/')[0]?.trim() || null;

  return {
    project: firstEnt,
    developer: entityFeats[1]?.label.split('/')[0]?.trim() || null,
    agency: null,
    country,
    event_type: eventType,
    confidence: entityFeats.length > 0 ? 0.65 : 0.45,
  };
}

export async function enrichPendingArticlesWithGemini(limit = 30): Promise<number> {
  const pending = getArticlesNeedingEnrichment(limit);
  if (pending.length === 0) return 0;

  if (!process.env.GEMINI_API_KEY?.trim()) {
    let heuristicCount = 0;
    for (const art of pending) {
      updateArticleEnrichment(art.id, {
        titleEn: art.language === 'en' ? art.title : art.titleEn,
        entities: buildHeuristicEntities(art),
      });
      heuristicCount++;
    }
    return heuristicCount;
  }

  const ai = getGeminiClient();
  let enriched = 0;
  const batchSize = 15;

  for (let i = 0; i < pending.length; i += batchSize) {
    const batch = pending.slice(i, i + batchSize);
    const payload = batch.map((art, idx) => ({
      index: idx,
      language: art.language,
      title: art.title,
      snippet: (art.fullText || art.summary).slice(0, 500),
    }));

    try {
      const response = await ai.models.generateContent({
        model: GEMINI_ENRICHMENT_MODEL,
        contents: `For each offshore wind / clean energy article below:
1. If language is non-English ('zh', 'ja', 'ko'), translate the headline into concise, natural English as titleEn (preserve project/company names: 海龍->Hai Long, 渢妙->Fengmiao, 大彰化->Greater Changhua, 沃旭->Ørsted, 風睿->Synera, 世紀鋼/世紀風電->Century Wind Power, 森崴->Shinfox, 永冠->Yeong Guan, 東方風能->Dong Fang Offshore, 台船環海->CDWE, 台電->Taipower, 能源署->MOEA EA, 區塊開發->Zonal Development). If already English, copy/clean the headline.
2. Extract structured domain entities (omit optional fields if unknown):
   - project: wind farm / project name (e.g. "Hai Long", "Fengmiao", "Akita", "Sinan")
   - developer: developer or OEM (e.g. "Ørsted", "CIP", "Vestas", "Doosan Enerbility")
   - agency: government ministry / regulator (e.g. "MOEA", "METI", "MOTIE", "BOEM")
   - country: market country/region (e.g. "Taiwan", "Japan", "South Korea", "UK", "US", "Europe")
   - event_type: one of "policy", "tender_permitting", "construction_milestone", "supply_chain_contract", "finance_cppa", "maritime_vessel", "grid_storage", "non_wind", "other"
   - confidence: number between 0 and 1 indicating extraction certainty.

Input:
${JSON.stringify(payload)}`,
        config: {
          systemInstruction:
            'You are an offshore wind intelligence analyst. Return accurate structured JSON matching each input index.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                index: { type: Type.INTEGER },
                titleEn: { type: Type.STRING },
                project: { type: Type.STRING },
                developer: { type: Type.STRING },
                agency: { type: Type.STRING },
                country: { type: Type.STRING },
                event_type: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
              },
              required: ['index', 'titleEn', 'event_type', 'confidence'],
            },
          },
        },
      });

      const rows = JSON.parse((response.text ?? '[]').trim()) as {
        index: number;
        titleEn: string;
        project?: string | null;
        developer?: string | null;
        agency?: string | null;
        country?: string | null;
        event_type?: string;
        confidence?: number;
      }[];

      for (const row of rows) {
        const art = batch[row.index];
        if (!art) continue;
        const entities: ArticleEntities = {
          project: row.project || null,
          developer: row.developer || null,
          agency: row.agency || null,
          country: row.country || null,
          event_type: row.event_type || 'other',
          confidence:
            typeof row.confidence === 'number' && Number.isFinite(row.confidence)
              ? Math.max(0, Math.min(1, Number(row.confidence.toFixed(2))))
              : 0.7,
        };
        updateArticleEnrichment(art.id, {
          titleEn: row.titleEn?.trim() || (art.language === 'en' ? art.title : null),
          entities,
        });
        enriched++;
      }
    } catch {
      for (const art of batch) {
        updateArticleEnrichment(art.id, {
          titleEn: art.language === 'en' ? art.title : art.titleEn,
          entities: buildHeuristicEntities(art),
        });
        enriched++;
      }
      break;
    }
  }

  return enriched;
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (!a.length || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

function averageEmbeddings(prev: number[], next: number[], prevCount: number): number[] {
  if (prev.length !== next.length) return next;
  const out = new Array<number>(prev.length);
  for (let i = 0; i < prev.length; i++) {
    out[i] = (prev[i] * prevCount + next[i]) / (prevCount + 1);
  }
  return out;
}

export async function embedAndClusterPendingArticles(limit = 80): Promise<number> {
  const pending = getArticlesNeedingEmbeddingOrCluster(limit);
  if (pending.length === 0) return 0;

  const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  const ai = hasGeminiKey ? getGeminiClient() : null;

  // Fetch missing embeddings in batches using gemini-embedding-2
  const embeddingMap = new Map<string, number[]>();
  const needingEmbed = pending.filter((a) => !a.embedding);
  if (ai && needingEmbed.length > 0) {
    const batchSize = 20;
    for (let i = 0; i < needingEmbed.length; i += batchSize) {
      const batch = needingEmbed.slice(i, i + batchSize);
      const contents = batch.map((art) =>
        [art.title, art.titleEn, art.summary.slice(0, 280)].filter(Boolean).join(' — ')
      );
      try {
        const res = await ai.models.embedContent({
          model: GEMINI_EMBEDDING_MODEL,
          contents,
        });
        const vectors = res.embeddings || [];
        for (let idx = 0; idx < batch.length; idx++) {
          const vals = vectors[idx]?.values;
          if (Array.isArray(vals) && vals.length > 0) {
            embeddingMap.set(batch[idx].id, vals);
          }
        }
      } catch (err: unknown) {
        console.warn(
          '[hub-cluster] Embedding batch failed:',
          err instanceof Error ? err.message : String(err)
        );
        break;
      }
    }
  }

  const nowMs = Date.now();
  const activeClusters = getRecentClusters(nowMs - 21 * 24 * 60 * 60 * 1000);
  const CLUSTER_WINDOW_MS = 72 * 3600 * 1000;
  let processed = 0;

  for (const art of pending) {
    const vec = art.embedding || embeddingMap.get(art.id) || null;
    const coreTitle = extractCoreHeadline(art.title);
    const coreTitleEn = art.titleEn ? extractCoreHeadline(art.titleEn) : null;

    let bestCluster: (typeof activeClusters)[0] | null = null;
    let bestScore = 0;

    for (const c of activeClusters) {
      if (Math.abs(art.pubMs - c.lastPubMs) > CLUSTER_WINDOW_MS) continue;

      if (vec && c.centroidEmbedding) {
        const sim = cosineSimilarity(vec, c.centroidEmbedding);
        if (sim >= 0.82 && sim > bestScore) {
          bestScore = sim;
          bestCluster = c;
          continue;
        }
      }

      if (
        areSimilarHeadlines(coreTitle, extractCoreHeadline(c.canonicalTitle)) ||
        (coreTitleEn && c.canonicalTitleEn && areSimilarHeadlines(coreTitleEn, extractCoreHeadline(c.canonicalTitleEn)))
      ) {
        bestScore = Math.max(bestScore, 0.85);
        bestCluster = c;
        break;
      }
    }

    if (!bestCluster) {
      const clusterId = `clu_${crypto
        .createHash('sha256')
        .update(`${art.id}:${art.pubMs}`)
        .digest('hex')
        .slice(0, 16)}`;

      const created = {
        clusterId,
        canonicalTitle: art.title,
        canonicalTitleEn: art.titleEn,
        centroidEmbedding: vec,
        primaryArticleId: art.id,
        firstPubMs: art.pubMs,
        lastPubMs: art.pubMs,
        articleCount: 1,
        updatedAt: new Date().toISOString(),
      };
      activeClusters.unshift(created);

      saveArticleEmbeddingAndCluster(art.id, vec, {
        ...created,
        primaryArticleId: art.id,
        isNew: true,
      });
    } else {
      const nextCount = bestCluster.articleCount + 1;
      const nextCentroid =
        vec && bestCluster.centroidEmbedding
          ? averageEmbeddings(bestCluster.centroidEmbedding, vec, bestCluster.articleCount)
          : vec || bestCluster.centroidEmbedding;

      bestCluster.articleCount = nextCount;
      bestCluster.centroidEmbedding = nextCentroid;
      bestCluster.firstPubMs = Math.min(bestCluster.firstPubMs, art.pubMs);
      bestCluster.lastPubMs = Math.max(bestCluster.lastPubMs, art.pubMs);
      if (!bestCluster.canonicalTitleEn && art.titleEn) {
        bestCluster.canonicalTitleEn = art.titleEn;
      }

      saveArticleEmbeddingAndCluster(art.id, vec, {
        clusterId: bestCluster.clusterId,
        canonicalTitle: bestCluster.canonicalTitle,
        canonicalTitleEn: bestCluster.canonicalTitleEn,
        centroidEmbedding: nextCentroid,
        primaryArticleId: bestCluster.primaryArticleId || art.id,
        firstPubMs: bestCluster.firstPubMs,
        lastPubMs: bestCluster.lastPubMs,
        articleCount: nextCount,
        isNew: false,
      });
    }

    processed++;
  }

  return processed;
}
