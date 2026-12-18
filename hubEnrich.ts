import crypto from 'node:crypto';
import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';
import { GoogleGenAI, Type } from '@google/genai';
import {
  EVENT_TYPES,
  type ArticleEntities,
  type ContentStatus,
  type EventType,
} from './src/types.ts';
import {
  getArticlesNeedingClusterOnly,
  getArticlesNeedingEmbeddingOrCluster,
  getArticlesNeedingEnrichment,
  getArticlesNeedingFullText,
  getRecentClusters,
  repairConflictingClusters,
  saveArticleEmbeddingAndCluster,
  updateArticleEnrichment,
  updateArticleFullText,
  type StoredArticleRecord,
} from './hubDb.ts';
import { isPaywalledUrl, safeFetchPublic } from './hubSecurity.ts';
import {
  CABLE_SECURITY_TERMS,
  FISHERIES_DISPUTE_TERMS,
  SAFETY_INCIDENT_TERMS,
  areSimilarHeadlines,
  extractCoreHeadline,
  getHeadlineMatchIndexKeys,
  haveConflictingStoryAnchors,
} from './serverTextUtils.ts';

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
      timeoutMs: 30000,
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

const EVENT_TYPE_SET = new Set<string>(EVENT_TYPES);

function normalizeEventType(raw: unknown): EventType {
  if (typeof raw === 'string') {
    const normalized = raw.trim().toLowerCase();
    if (EVENT_TYPE_SET.has(normalized)) return normalized as EventType;
  }
  return 'other';
}

function inferOrthogonalEventType(art: StoredArticleRecord): EventType {
  const text = `${art.title} ${art.summary}`;

  if (
    /終止行政契約|行政契約終止|解除契約|解約|撤案|撤回(?:申請|開發|環評)|退場|退出(?:台灣|市場|風電)|棄標|下市|終止上市|沒收保證金|違約|contract\s+terminat|terminat(?:e|ing|ion)\s+(?:the\s+)?(?:administrative\s+)?(?:contract|project|lease|agreement)|project\s+(?:exit|withdrawal|cancellation)|withdraw(?:s|ing|n)?\s+from|\bdelist(?:ed|ing)?\b/i.test(
      text
    )
  ) {
    return 'termination';
  }
  if (
    /葉片回收|回收葉片|微波熱裂解|熱裂解|可回收樹脂|\bEzCiclo\b|除役|拆解|blade\s+recycl(?:ing|able)|recyclable\s+blade|\bRecyclableBlade\b|end[- ]of[- ]life|pyrolysis|decommission(?:ing|ed)?/i.test(
      text
    )
  ) {
    return 'decommissioning';
  }
  if (
    /\bWTO\b|世界貿易組織|仲裁|國際仲裁|訴訟|興訟|控告|禁制令|假處分|關鍵礦物|稀土|出口管制|反傾銷|反補貼|關稅|301條款|232條款|受關注外國實體|injunction|arbitration|litigation|lawsuit|anti-?dumping|countervailing|export\s+controls?|Section\s+(?:232|301)|\bFEOC\b|\bCRMA\b|trade\s+(?:dispute|complaint|countermeasure)|local\s+content\s+(?:dispute|ruling|panel)/i.test(
      text
    )
  ) {
    return 'legal_dispute';
  }
  if (
    /延宕|展延|工程停擺|停工|延期|併網延宕|\bdelay(?:ed|s|ing)?\b|postpone|defer|slippage|push(?:ed)?\s+back|stop-?work(?:\s+order)?|lease\s+suspension/i.test(
      text
    )
  ) {
    return 'delay';
  }
  if (
    /釋股|出售股權|股權出售|賣股|轉讓股權|減碼|撤資|divest(?:ment|ing|s)?|stake\s+sale|sell[- ]down|farm[- ]down/i.test(
      text
    )
  ) {
    return 'divestment';
  }
  if (
    /併購|合資|反壟斷|merger\s+clearance|take-private|joint\s+venture|\bM&A\b|\bBCFR\b/i.test(
      text
    )
  ) {
    return 'corporate_ma';
  }
  if (
    /重啟核電|核電重啟|核能延役|核電延役|重啟|\brestart\b|life\s+extension|recommission|nuclear\s+referendum/i.test(
      text
    )
  ) {
    return 'restart';
  }
  if (
    /電價|電費|電價審議|電價調整|躉購費率|\bFIT\b|electricity\s+(?:tariff|price|rate)|rate\s+(?:review|hike)|feed-in\s+tariff/i.test(
      text
    )
  ) {
    return 'rate_review';
  }
  if (
    CABLE_SECURITY_TERMS.test(text) ||
    /資安|中資|國安審查|cyber\s*security(?:\s+act)?|remote\s+access|national\s+security(?:\s+review)?|sabotage|cyber\s*attack|gray[- ]zone/i.test(
      text
    )
  ) {
    return 'security_incident';
  }
  if (FISHERIES_DISPUTE_TERMS.test(text)) {
    return 'fisheries_dispute';
  }
  if (
    /停電|跳電|故障|斷電|限電|減載|棄風|降載|\boutage\b|\bblackout\b|curtailment|grid\s+trip/i.test(
      text
    )
  ) {
    return 'outage';
  }
  if (
    SAFETY_INCIDENT_TERMS.test(text) ||
    /事故|意外|碰撞|擱淺|傷亡|斷裂|火災|漏油|\bincident\b|\baccident\b|collision|blade\s+failure|capsize/i.test(
      text
    )
  ) {
    return 'incident';
  }
  if (
    /得標|決標|選商結果|獲配|獲選|中選|\baward(?:ed|s)?\b|wins?\s+(?:bid|tender|auction|cfd|contract|lease)/i.test(
      text
    )
  ) {
    return 'award';
  }
  if (
    /商轉|全數併網|併網發電|正式完工|首支風機|發電運轉|commissioned|commissioning|first\s+power|full\s+operation|commercial\s+operation/i.test(
      text
    )
  ) {
    return 'commissioning';
  }
  if (
    /企業購電|購售電|\bCPPA\b|\bPPA\b|\bDPPA\b|綠電轉供|綠電採購|\bT-REC\b|offtake\s+agreement|power\s+purchase/i.test(
      text
    )
  ) {
    return 'cppa_deal';
  }
  if (
    /聯貸|融資|融保|專案融資|增資|發債|綠色債|募資|壽險|Cathay\s+Life|國泰人壽|financial\s+close|project\s+finance|syndicated\s+loan|credit\s+facility|equity\s+raise/i.test(
      text
    )
  ) {
    return 'financing';
  }
  if (
    /用電預測|用電成長|用電需求成長|尖峰負載|用電大戶|\bAIDC\b|資料中心用電|電力供需報告|demand\s+forecast|load\s+growth|power\s+demand|power\s+siege|fab\s+power/i.test(
      text
    )
  ) {
    return 'demand_forecast';
  }
  if (
    /法規|條例|核管法|延役條例|環評通過|環評審查|籌設許可|電業執照|容許使用|選商規則|國產化|碳費|自主減量計畫|總量管制與排放交易|\b(?:TW|EU|UK|K|GX)-?ETS\b|\bQCPS\b|\bCBAM\b|排出量取引|배출권거래제|탄소국경조정제도|水素基本戦略|\bCHPS\b|Clean\s+Industry\s+Bonus|carbon\s+pricing|emissions\s+trading|policy|regulation|ruling|eia\s+approv|permit|consent|auction\s+rules|special\s+act|\bNZIA\b/i.test(
      text
    )
  ) {
    return 'policy_ruling';
  }
  if (
    /採購|合約|訂單|在手訂單|水下基礎|單樁|套筒|葉片|海纜|supply\s+contract|signed\s+order|epc\s+contract|turbine\s+supply|cable\s+contract/i.test(
      text
    )
  ) {
    return 'supply_chain_contract';
  }
  if (
    /安裝船|佈纜船|維運船|航港局|礙航|海事工程|船舶|\bWTIV\b|\bCSOV\b|\bSOV\b|\bCTV\b|vessel|shipyard|cable[- ]?lay/i.test(
      text
    )
  ) {
    return 'maritime_vessel';
  }

  const topic = art.topics[0];
  if (topic === 'Project Risk & Exits') return 'delay';
  if (topic === 'Safety & Incidents') return 'incident';
  if (topic === 'Security, Legal & Trade') return 'legal_dispute';
  if (topic === 'Decommissioning & Circularity') return 'decommissioning';
  if (topic === 'Environment & Ecology') return 'policy_ruling';
  if (topic === 'Tenders & Permitting' || topic === 'Government & Policy') return 'policy_ruling';
  if (topic === 'Vessel & Maritime') return 'maritime_vessel';
  if (topic === 'Finance & CPPA') return 'financing';
  if (topic === 'Supply Chain & Contracts') return 'supply_chain_contract';
  if (topic === 'Wind Farm Update' || topic === 'Floating Wind') return 'commissioning';
  if (topic === 'Power Market & Grid') return 'rate_review';
  if (topic === 'Energy Mix & Policy') return 'policy_ruling';
  return 'other';
}

function inferHeuristicAgency(text: string): string | null {
  if (/核安會/.test(text)) return 'Nuclear Safety Commission (核安會)';
  if (/海保署|海洋保育署/.test(text)) return 'Ocean Conservation Administration (海保署)';
  if (/經濟部|能源署|產發署|\bMOEA\b/i.test(text)) return 'MOEA';
  if (/環境部|環評|\bMOENV\b/i.test(text)) return 'MOENV';
  if (/航港局|\bMOTCMPB\b/i.test(text)) return 'MOTCMPB';
  if (/海巡署|Coast\s+Guard/i.test(text)) return 'Coast Guard Administration (海巡署)';
  if (/漁業署/.test(text)) return 'Fisheries Agency';
  if (/(?:農業部|農委會).{0,12}(?:漁業|風電|補償)/.test(text)) {
    return 'Ministry of Agriculture (農業部)';
  }
  if (/資源エネルギー庁|経産省|経済産業省|\bMETI\b/i.test(text)) return 'METI';
  if (/電力広域的運営推進機関|\bOCCTO\b/i.test(text)) return 'OCCTO';
  if (/기후에너지환경부|\bMCEE\b/i.test(text)) return 'MCEE (기후에너지환경부)';
  if (/産業通商資源部|산업부|\bMOTIE\b/i.test(text)) return 'MOTIE';
  if (/전력거래소|\bKPX\b/i.test(text)) return 'KPX';
  if (/台灣風能訓練|風訓中心|\bTIWTC\b/i.test(text)) return 'TIWTC';
  if (/Philippines\s+DOE|\bGEA-?5\b/i.test(text)) return 'Philippines DOE';
  if (/\bEMA\s+Singapore\b|Energy\s+Market\s+Authority/i.test(text)) return 'Singapore EMA';
  if (/\bBOEM\b/i.test(text)) return 'BOEM';
  if (/國家能源局|国家能源局|National\s+Energy\s+Administration/i.test(text)) {
    return 'National Energy Administration (NEA)';
  }
  if (/國家發改委|国家发改委|\bNDRC\b/i.test(text)) return 'NDRC';
  if (/Crown\s+Estate/i.test(text)) return 'Crown Estate';
  return null;
}

export function buildHeuristicEntities(art: StoredArticleRecord): ArticleEntities {
  const text = `${art.title} ${art.summary}`;
  const eventType = inferOrthogonalEventType(art);

  let country: string | null = null;
  if (art.regions.includes('taiwan') || /台灣|臺灣|\bTaiwan\b/i.test(text)) country = 'Taiwan';
  else if (art.regions.includes('china') || /中國|中国|陽江|阳江|廣東|广东|江蘇|江苏|\bChina\b|\bPRC\b/i.test(text)) {
    country = 'China';
  }
  else if (art.regions.includes('japan') || /日本|\bJapan\b/i.test(text)) country = 'Japan';
  else if (art.regions.includes('korea') || /한국|\bKorea\b/i.test(text)) country = 'South Korea';
  else if (/\bAustralia\b|澳洲/i.test(text)) country = 'Australia';
  else if (/\bPhilippines\b|菲律賓/i.test(text)) country = 'Philippines';
  else if (/\bVietnam\b|越南/i.test(text)) country = 'Vietnam';
  else if (/\bSingapore\b|新加坡/i.test(text)) country = 'Singapore';

  const entityFeats = (art.features || []).filter(
    (f) => f.kind === 'entity' && f.key !== 'entity:risk_exits'
  );
  const firstEnt = entityFeats[0]?.label.split('/')[0]?.trim() || null;

  return {
    project: firstEnt,
    developer: entityFeats[1]?.label.split('/')[0]?.trim() || null,
    agency: inferHeuristicAgency(text),
    country,
    event_type: eventType,
    confidence: entityFeats.length > 0 ? 0.65 : 0.45,
  };
}

export async function enrichPendingArticlesWithGemini(limit = 30): Promise<number> {
  const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  const pending = getArticlesNeedingEnrichment(limit, {
    requireTranslation: hasGeminiKey,
  });
  if (pending.length === 0) return 0;

  if (!hasGeminiKey) {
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
      scope: art.scope,
      title: art.title,
      snippet: (art.fullText || art.summary).slice(0, 500),
    }));

    try {
      const response = await ai.models.generateContent({
        model: GEMINI_ENRICHMENT_MODEL,
        contents: `For each offshore wind / energy system article below:
1. If language is non-English ('zh', 'ja', 'ko'), translate the headline into concise, natural English as titleEn (preserve project/company names: 海龍->Hai Long, 渢妙->Fengmiao, 大彰化->Greater Changhua, 又德->Youde, 海峽->Hai Xia, 竹風->Chu-Feng, 沃旭->Ørsted, 風睿->Synera, 世紀鋼/世紀風電->Century Wind Power, 森崴->Shinfox, 永冠->Yeong Guan, 東方風能->Dong Fang Offshore, 台船環海->CDWE, 台電->Taipower, 能源署->MOEA EA, 核安會->Nuclear Safety Commission, 區塊開發->Zonal Development, 明陽智能/明阳智能->Mingyang Smart Energy, 金風科技/金风科技->Goldwind, 遠景能源/远景能源->Envision Energy, 電氣風電/电气风电->Shanghai Electric Wind Power, 東方電氣/东方电气->Dongfang Electric, 三峽集團/三峡集团->China Three Gorges, 中廣核/中广核->CGN, 國家電投/国家电投->SPIC, 龍源電力/龙源电力->Longyuan Power, 國家能源局/国家能源局->NEA). If already English, copy/clean the headline.
2. Extract structured domain entities (omit optional fields if unknown):
   - project: wind farm / project / power plant name (e.g. "Hai Long", "Fengmiao", "Youde", "Yangjiang Qingzhou", "Akita", "Sinan", "Star of the South", "Maanshan NPP")
   - developer: developer, OEM, or utility (e.g. "Ørsted", "CIP", "Taipower", "Vestas", "Mingyang", "Goldwind", "China Three Gorges", "CGN", "Doosan Enerbility", "Cathay Life")
   - agency: government ministry / regulator (e.g. "MOEA", "MOENV", "NEA", "NDRC", "METI", "OCCTO", "MOTIE", "KPX", "BOEM", "Nuclear Safety Commission", "Ocean Conservation Administration", "Philippines DOE", "Singapore EMA")
   - country: market country/region (e.g. "Taiwan", "China", "Japan", "South Korea", "Australia", "Philippines", "Vietnam", "Singapore", "UK", "US", "Europe")
   - event_type: orthogonal event classification — pick the single best value from: ${EVENT_TYPES.map((v) => `"${v}"`).join(', ')} (use "fisheries_dispute" for 漁業補償/fishermen compensation protests; "security_incident" for subsea cable sabotage/gray-zone damage/cybersecurity/remote access bans; "legal_dispute" for WTO complaints/arbitration/lawsuits/injunctions/critical mineral export controls/tariffs/anti-dumping; "incident" for blade failure/fire/safety incidents; "decommissioning" for blade recycling/end-of-life/decommissioning; "corporate_ma" for M&A/JVs/merger clearance; "policy_ruling" for carbon pricing/ETS/CBAM/CHPS/GX-ETS/auction rules; "termination" for contract exits/delistings; "delay" for schedule slippage)
   - confidence: number between 0 and 1 indicating extraction certainty.

Input:
${JSON.stringify(payload)}`,
        config: {
          systemInstruction:
            'You are an offshore wind and power-system intelligence analyst. Return accurate structured JSON matching each input index.',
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
                event_type: {
                  type: Type.STRING,
                  enum: [...EVENT_TYPES],
                },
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
          event_type: normalizeEventType(row.event_type),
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

export function clusterPendingArticlesDeterministic(limit = 5000): number {
  repairConflictingClusters();
  const pending = getArticlesNeedingClusterOnly(limit);
  if (pending.length === 0) return 0;

  const nowMs = Date.now();
  const activeClusters = getRecentClusters(nowMs - 21 * 24 * 60 * 60 * 1000);
  const CLUSTER_WINDOW_MS = 72 * 3600 * 1000;
  const clusterIndex = new Map<string, number[]>();

  const indexCluster = (idx: number, title: string, titleEn: string | null) => {
    const keys = new Set([
      ...getHeadlineMatchIndexKeys(title),
      ...(titleEn ? getHeadlineMatchIndexKeys(titleEn) : []),
    ]);
    for (const k of keys) {
      const list = clusterIndex.get(k);
      if (list) list.push(idx);
      else clusterIndex.set(k, [idx]);
    }
  };

  for (let idx = 0; idx < activeClusters.length; idx++) {
    indexCluster(idx, activeClusters[idx].canonicalTitle, activeClusters[idx].canonicalTitleEn);
  }

  let processed = 0;
  for (const art of pending) {
    const keys = [
      ...getHeadlineMatchIndexKeys(art.title),
      ...(art.titleEn ? getHeadlineMatchIndexKeys(art.titleEn) : []),
    ];
    const candIndices = new Set<number>();
    for (const k of keys) {
      const list = clusterIndex.get(k);
      if (list) {
        for (const idx of list) candIndices.add(idx);
      }
    }

    let bestCluster: (typeof activeClusters)[0] | null = null;
    for (const idx of candIndices) {
      const c = activeClusters[idx];
      if (Math.abs(art.pubMs - c.lastPubMs) > CLUSTER_WINDOW_MS) continue;
      if (
        areSimilarHeadlines(art.title, c.canonicalTitle) ||
        (art.titleEn && c.canonicalTitleEn && areSimilarHeadlines(art.titleEn, c.canonicalTitleEn)) ||
        (art.titleEn && areSimilarHeadlines(art.titleEn, c.canonicalTitle)) ||
        (c.canonicalTitleEn && areSimilarHeadlines(art.title, c.canonicalTitleEn))
      ) {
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
        centroidEmbedding: null,
        primaryArticleId: art.id,
        firstPubMs: art.pubMs,
        lastPubMs: art.pubMs,
        articleCount: 1,
        updatedAt: new Date().toISOString(),
      };
      const newIdx = activeClusters.length;
      activeClusters.push(created);
      indexCluster(newIdx, created.canonicalTitle, created.canonicalTitleEn);
      saveArticleEmbeddingAndCluster(art.id, null, {
        ...created,
        isNew: true,
      });
    } else {
      const nextCount = bestCluster.articleCount + 1;
      bestCluster.articleCount = nextCount;
      bestCluster.firstPubMs = Math.min(bestCluster.firstPubMs, art.pubMs);
      bestCluster.lastPubMs = Math.max(bestCluster.lastPubMs, art.pubMs);
      if (!bestCluster.canonicalTitleEn && art.titleEn) {
        bestCluster.canonicalTitleEn = art.titleEn;
      }
      saveArticleEmbeddingAndCluster(art.id, null, {
        clusterId: bestCluster.clusterId,
        canonicalTitle: bestCluster.canonicalTitle,
        canonicalTitleEn: bestCluster.canonicalTitleEn,
        centroidEmbedding: bestCluster.centroidEmbedding,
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
      if (haveConflictingStoryAnchors(art.title, c.canonicalTitle)) continue;

      if (vec && c.centroidEmbedding) {
        const sim = cosineSimilarity(vec, c.centroidEmbedding);
        if (sim >= 0.87 && sim > bestScore) {
          bestScore = sim;
          bestCluster = c;
          continue;
        }
      }

      if (
        areSimilarHeadlines(coreTitle, extractCoreHeadline(c.canonicalTitle)) ||
        (coreTitleEn && c.canonicalTitleEn && areSimilarHeadlines(coreTitleEn, extractCoreHeadline(c.canonicalTitleEn))) ||
        (coreTitleEn && areSimilarHeadlines(coreTitleEn, extractCoreHeadline(c.canonicalTitle))) ||
        (c.canonicalTitleEn && areSimilarHeadlines(coreTitle, extractCoreHeadline(c.canonicalTitleEn)))
      ) {
        bestScore = Math.max(bestScore, 0.88);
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
