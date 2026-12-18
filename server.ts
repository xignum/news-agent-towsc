import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Type } from '@google/genai';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import type { ArticleScope, FeedCategory } from './src/types.ts';
import { buildMasterSourcesCatalog } from './serverSources.ts';
import {
  ALL_FEEDS,
  APAC_FEEDS,
  CHINA_FEEDS,
  GLOBAL_FEEDS,
  JAPAN_FEEDS,
  KOREA_FEEDS,
  TAIWAN_FEEDS,
  generateDailyDigest,
  getEffectiveAllFeeds,
  getHealthSnapshot,
  googleNewsRss,
  parseCustomSocialFeeds,
  runIngestionCycle,
  startIngestScheduler,
} from './hubIngest.ts';
import {
  backfillStoredArticles,
  clearSyncedWorkbookRecord,
  exportArticlesFromDb,
  getAllFeedHealth,
  getArticleDetailFromDb,
  getArticlesForCategoryFromDb,
  getDigestFromDb,
  getHubDb,
  getPersistedTranslationByTitle,
  getStoredArticleCount,
  getSyncedWorkbookRecord,
  listClustersFromDb,
  parseRequestedDays,
  savePersistedTranslationByTitle,
  saveSyncedWorkbookRecord,
  summarizeFailedFeeds,
} from './hubDb.ts';
import {
  GEMINI_ENRICHMENT_MODEL,
  clusterPendingArticlesDeterministic,
  getGeminiClient,
} from './hubEnrich.ts';
import {
  assertSafePublicUrl,
  createSlidingWindowRateLimiter,
  verifyFirebaseAuthHeader,
  verifyHubApiKey,
} from './hubSecurity.ts';
import { createHubMcpServer } from './hubMcp.ts';
import { buildDefaultWorkbookData, mergeWorkbookIntoCatalog } from './serverWorkbook.ts';
import {
  KEYWORD_TAB_TITLE,
  WORKBOOK_CATEGORY_SPECS,
  recalculateKeywordRowNumbers,
  recalculateSourceRowNumbers,
  serializeKeywordsByCategoryMarkdown,
  serializeSourcesMarkdown,
} from './src/shared/sheetsWorkbook.ts';
import type {
  SyncedWorkbookSnapshot,
  WorkbookCategoryTab,
  WorkbookKeywordRow,
  WorkbookSourceRow,
  WorkbookSyncMetadata,
} from './src/types.ts';

export { GLOBAL_FEEDS, TAIWAN_FEEDS, CHINA_FEEDS, JAPAN_FEEDS, KOREA_FEEDS, APAC_FEEDS, ALL_FEEDS };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '4mb' }));
const PORT = process.env.PORT || 3000;

// Initialize SQLite store and backfill any legacy rows on boot
getHubDb();
const backfillStats = backfillStoredArticles();
if (backfillStats.updatedRows > 0 || backfillStats.removedStaleNoise > 0) {
  console.log(
    `[hub-db] Backfilled ${backfillStats.updatedRows} rows (reset ${backfillStats.resetLegacyEntities} legacy entities, pruned ${backfillStats.removedStaleNoise} stale non-gate rows)`
  );
}
const bootClustered = clusterPendingArticlesDeterministic(5000);
if (bootClustered > 0) {
  console.log(`[hub-cluster] Clustered ${bootClustered} pending articles on boot`);
}

const translatePerUserLimiter = createSlidingWindowRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 20,
});

const translateDailyLimiter = createSlidingWindowRateLimiter({
  windowMs: 24 * 60 * 60 * 1000,
  maxRequests: 250,
});

function resolveCategoryConfig(rawCategory: string | undefined): {
  category: FeedCategory;
  categoryName: string;
  feedUrls: string[];
} {
  if (rawCategory === 'china') {
    return { category: 'china', categoryName: 'China Offshore Wind', feedUrls: CHINA_FEEDS };
  }
  if (rawCategory === 'japan') {
    return { category: 'japan', categoryName: 'Japan Offshore Wind', feedUrls: JAPAN_FEEDS };
  }
  if (rawCategory === 'korea') {
    return { category: 'korea', categoryName: 'Korea Offshore Wind', feedUrls: KOREA_FEEDS };
  }
  if (rawCategory === 'apac') {
    return { category: 'apac', categoryName: 'Other APAC Offshore Wind', feedUrls: APAC_FEEDS };
  }
  if (rawCategory === 'global') {
    return { category: 'global', categoryName: 'Global Offshore Wind News', feedUrls: GLOBAL_FEEDS };
  }
  if (rawCategory === 'all') {
    return { category: 'all', categoryName: 'All Offshore Wind Digest', feedUrls: getEffectiveAllFeeds() };
  }
  return { category: 'taiwan', categoryName: 'Taiwan Offshore Wind', feedUrls: TAIWAN_FEEDS };
}

function buildSourcesPayload() {
  const customSocialRows = parseCustomSocialFeeds().map((url) => {
    let host = 'Social RSS Bridge';
    try {
      host = new URL(url).hostname;
    } catch {
      // ignore
    }
    return {
      category: '18. Social Media · 社群媒體與企業專頁',
      website: `Custom Social Feed (${host})`,
      links: url,
      description: 'User-configured LinkedIn/Facebook RSS or Atom bridge via CUSTOM_SOCIAL_FEEDS.',
      kind: 'feed' as const,
    };
  });

  const baseSources = [...buildMasterSourcesCatalog(googleNewsRss), ...customSocialRows];
  const storedSync = getSyncedWorkbookRecord();
  const workbook = storedSync?.workbook || buildDefaultWorkbookData();
  const syncMeta: WorkbookSyncMetadata = storedSync?.meta || {
    isCustomSynced: false,
    syncedAt: null,
    spreadsheetId: null,
    spreadsheetUrl: null,
    syncedByEmail: null,
  };

  const sources = mergeWorkbookIntoCatalog(baseSources, workbook, syncMeta.isCustomSynced);
  const totalFeeds = sources.filter((s) => s.kind === 'feed').length;
  const totalPortals = sources.filter((s) => s.kind === 'indexed_portal').length;

  return {
    sources,
    totalFeeds,
    totalPortals,
    workbook,
    syncMeta,
  };
}

function isQuickSafeUrlSyntax(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host === 'metadata.google.internal' ||
      host.startsWith('127.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '0.0.0.0' ||
      host === '::1'
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

// 1. Source Catalog Route
app.get('/api/sources', (_req, res) => {
  res.json(buildSourcesPayload());
});

// 1b. Apply Manual Google Sheet Workbook Changes (Authenticated)
app.post('/api/sources/sync-from-sheet', async (req, res) => {
  try {
    let callerEmail: string | null = null;
    try {
      const verified = await verifyFirebaseAuthHeader(req.headers.authorization);
      callerEmail = verified.email ?? null;
    } catch (authErr: unknown) {
      return res.status(401).json({
        error: authErr instanceof Error ? authErr.message : 'Authentication required.',
      });
    }

    const body = (req.body || {}) as {
      spreadsheetId?: unknown;
      spreadsheetUrl?: unknown;
      workbook?: Partial<SyncedWorkbookSnapshot>;
    };

    const rawWorkbook = body.workbook;
    if (!rawWorkbook || !Array.isArray(rawWorkbook.categories)) {
      return res.status(400).json({ error: 'Invalid workbook payload.' });
    }

    const defaultWorkbook = buildDefaultWorkbookData();
    const knownFeedUrls = new Set(ALL_FEEDS);
    const specMap = new Map(WORKBOOK_CATEGORY_SPECS.map((s) => [s.catNum, s]));
    const newActiveFeedUrls: string[] = [];

    const sanitizedCategories: WorkbookCategoryTab[] = [];
    for (const rawCat of rawWorkbook.categories.slice(0, 60)) {
      const catNum = Number(rawCat?.catNum);
      if (!Number.isInteger(catNum) || catNum < 1 || catNum > 60) continue;
      const spec = specMap.get(catNum);
      const fallbackCat = defaultWorkbook.categories.find((c) => c.catNum === catNum);
      const rawRows = Array.isArray(rawCat.rows) ? rawCat.rows.slice(0, 2000) : [];

      const sanitizedRows: WorkbookSourceRow[] = [];
      for (const r of rawRows) {
        if (!r || typeof r !== 'object') continue;
        const link = typeof r.link === 'string' ? r.link.trim().slice(0, 1200) : '';
        const source = typeof r.source === 'string' ? r.source.trim().slice(0, 300) : '';
        if (!source && !link) continue;
        if (link && !isQuickSafeUrlSyntax(link)) {
          return res.status(400).json({
            error: `Blocked invalid or unsafe URL in Category ${catNum}: ${link.slice(0, 120)}`,
          });
        }
        const tracking =
          typeof r.tracking === 'string' && r.tracking.trim()
            ? r.tracking.trim().slice(0, 100)
            : 'Indexed Portal 🔍';
        const isFeedRow =
          /active feed|active social feed|direct feed|✅/i.test(tracking) ||
          /^https:\/\/news\.google\.com\/rss\/search\?/i.test(link);
        if (isFeedRow && link && !knownFeedUrls.has(link)) {
          newActiveFeedUrls.push(link);
        }

        sanitizedRows.push({
          index: sanitizedRows.length + 1,
          subIndex: sanitizedRows.length + 1,
          subcategory:
            typeof r.subcategory === 'string' && r.subcategory.trim()
              ? r.subcategory.trim().slice(0, 200)
              : 'General',
          source: source || link,
          link,
          tracking,
          notes: typeof r.notes === 'string' ? r.notes.trim().slice(0, 1000) : '',
        });
      }

      const resolvedTabTitle =
        typeof rawCat.tabTitle === 'string' && rawCat.tabTitle.trim()
          ? rawCat.tabTitle.trim().slice(0, 95)
          : spec?.tabTitle || fallbackCat?.tabTitle || `${catNum}. Category`;
      const isExactBuiltInTab =
        spec && spec.tabTitle.toLowerCase() === resolvedTabTitle.toLowerCase();
      const rawEn =
        typeof rawCat.enTitle === 'string' && rawCat.enTitle.trim()
          ? rawCat.enTitle.trim().slice(0, 120)
          : '';
      const rawZh =
        typeof rawCat.zhTitle === 'string' && rawCat.zhTitle.trim()
          ? rawCat.zhTitle.trim().slice(0, 120)
          : '';

      sanitizedCategories.push({
        catNum,
        tabTitle: resolvedTabTitle,
        enTitle: rawEn || (isExactBuiltInTab ? spec.enTitle : resolvedTabTitle),
        zhTitle: rawZh || (isExactBuiltInTab ? spec.zhTitle : resolvedTabTitle),
        rows: recalculateSourceRowNumbers(sanitizedRows),
      });
    }

    // Validate any newly added active RSS endpoints via DNS SSRF protection (bounded batch)
    for (const candidateFeedUrl of Array.from(new Set(newActiveFeedUrls)).slice(0, 30)) {
      try {
        await assertSafePublicUrl(candidateFeedUrl);
      } catch (ssrfErr: unknown) {
        return res.status(400).json({
          error: `Rejected unsafe feed URL (${candidateFeedUrl}): ${
            ssrfErr instanceof Error ? ssrfErr.message : 'Invalid destination'
          }`,
        });
      }
    }

    const rawKeywords = Array.isArray(rawWorkbook.keywords)
      ? rawWorkbook.keywords.slice(0, 500)
      : defaultWorkbook.keywords;
    const sanitizedKeywords: WorkbookKeywordRow[] = [];
    for (const k of rawKeywords) {
      if (!k || typeof k !== 'object') continue;
      const ruleName = typeof k.ruleName === 'string' ? k.ruleName.trim().slice(0, 250) : '';
      const keywords = typeof k.keywords === 'string' ? k.keywords.trim().slice(0, 4000) : '';
      if (!ruleName && !keywords) continue;
      sanitizedKeywords.push({
        index: sanitizedKeywords.length + 1,
        subIndex: sanitizedKeywords.length + 1,
        subcategory:
          typeof k.subcategory === 'string' && k.subcategory.trim()
            ? k.subcategory.trim().slice(0, 200)
            : 'General Rules',
        ruleName: ruleName || 'Custom Rule',
        target: typeof k.target === 'string' ? k.target.trim().slice(0, 250) : '',
        status:
          typeof k.status === 'string' && k.status.trim()
            ? k.status.trim().slice(0, 80)
            : 'Active ✅',
        keywords,
      });
    }

    sanitizedCategories.sort((a, b) => a.catNum - b.catNum);
    const nextWorkbook: SyncedWorkbookSnapshot = {
      categories: sanitizedCategories,
      keywords: recalculateKeywordRowNumbers(sanitizedKeywords),
      keywordTabTitle:
        typeof rawWorkbook.keywordTabTitle === 'string' && rawWorkbook.keywordTabTitle.trim()
          ? rawWorkbook.keywordTabTitle.trim().slice(0, 95)
          : KEYWORD_TAB_TITLE,
    };

    const spreadsheetId =
      typeof body.spreadsheetId === 'string' ? body.spreadsheetId.trim().slice(0, 128) : null;
    const rawSpreadsheetUrl =
      typeof body.spreadsheetUrl === 'string' ? body.spreadsheetUrl.trim().slice(0, 400) : null;
    const spreadsheetUrl =
      rawSpreadsheetUrl && /^https:\/\/docs\.google\.com\/spreadsheets\//i.test(rawSpreadsheetUrl)
        ? rawSpreadsheetUrl
        : null;

    const saved = saveSyncedWorkbookRecord({
      spreadsheetId,
      spreadsheetUrl,
      workbook: nextWorkbook,
      syncedByEmail: callerEmail,
    });

    const payload = buildSourcesPayload();
    return res.json({
      ...payload,
      sourcesMarkdown: serializeSourcesMarkdown(payload.workbook, saved.meta.syncedAt),
      keywordsMarkdown: serializeKeywordsByCategoryMarkdown(payload.workbook, saved.meta.syncedAt),
    });
  } catch (error: unknown) {
    console.error('Error applying sheet sync:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to save synced workbook.',
    });
  }
});

// 1c. Reset Synced Workbook Overrides Back to Repository Default (Authenticated)
app.post('/api/sources/reset-default', async (req, res) => {
  try {
    try {
      await verifyFirebaseAuthHeader(req.headers.authorization);
    } catch (authErr: unknown) {
      return res.status(401).json({
        error: authErr instanceof Error ? authErr.message : 'Authentication required.',
      });
    }
    clearSyncedWorkbookRecord();
    const payload = buildSourcesPayload();
    return res.json({
      ...payload,
      sourcesMarkdown: serializeSourcesMarkdown(payload.workbook, null),
      keywordsMarkdown: serializeKeywordsByCategoryMarkdown(payload.workbook, null),
    });
  } catch (error: unknown) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to reset synced workbook.',
    });
  }
});

// 2. UI Articles Route (backed by persistent SQLite + scheduled cron ingestion)
app.get('/api/articles', async (req, res) => {
  try {
    const rawCategory = (req.query.category as string) || 'taiwan';
    const forceRefresh = req.query.refresh === 'true';
    const days = parseRequestedDays(req.query.days ?? req.query.day);

    const { category, categoryName, feedUrls } = resolveCategoryConfig(rawCategory);
    const feedSet = new Set(feedUrls);
    let articles = getArticlesForCategoryFromDb(category, days);
    let healthRows = getAllFeedHealth().filter((h) => feedSet.has(h.feedUrl));

    if (
      forceRefresh ||
      (articles.length === 0 && (getStoredArticleCount() === 0 || healthRows.length === 0))
    ) {
      await runIngestionCycle({
        feedSubset: feedUrls,
        days: 14,
        awaitEnrichment: false,
      });
      articles = getArticlesForCategoryFromDb(category, days);
      healthRows = getAllFeedHealth().filter((h) => feedSet.has(h.feedUrl));
      if (!forceRefresh && category !== 'all') {
        void runIngestionCycle({
          feedSubset: getEffectiveAllFeeds(),
          days: 14,
          awaitEnrichment: false,
        }).catch(() => undefined);
      }
    }

    const failedFeedCount = healthRows.filter((h) => h.consecutiveFailures > 0).length;
    const failedFeedsBreakdown = summarizeFailedFeeds(healthRows);
    const lastIngest = getHealthSnapshot().lastIngest;

    res.json({
      category,
      categoryName,
      days,
      articles,
      failedFeedCount,
      failedFeedsBreakdown,
      totalFeeds: feedUrls.length,
      lastUpdated: lastIngest?.finishedAt || new Date().toISOString(),
    });
  } catch (error: unknown) {
    console.error('Error serving articles:', error);
    res.status(500).json({
      error: 'Failed to load news articles',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 3. Authenticated & Rate-Limited Headline Translation Route
app.post('/api/translate-headlines', async (req, res) => {
  try {
    let callerUid: string;
    try {
      const verified = await verifyFirebaseAuthHeader(req.headers.authorization);
      callerUid = verified.uid;
    } catch (authErr: unknown) {
      return res.status(401).json({
        error: authErr instanceof Error ? authErr.message : 'Authentication required.',
      });
    }

    const minLimit = translatePerUserLimiter(callerUid);
    if (!minLimit.allowed) {
      res.setHeader('Retry-After', String(minLimit.retryAfterSec));
      return res.status(429).json({
        error: `Rate limit exceeded. Please retry in ${minLimit.retryAfterSec}s.`,
      });
    }

    const dayLimit = translateDailyLimiter(callerUid);
    if (!dayLimit.allowed) {
      res.setHeader('Retry-After', String(dayLimit.retryAfterSec));
      return res.status(429).json({
        error: 'Daily translation quota exceeded for this account.',
      });
    }

    const { items } = req.body as {
      items?: { id: string; title: string }[];
    };

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: 'Request must include a non-empty items array.',
      });
    }

    const sanitized = items
      .filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          item.title.trim().length > 0
      )
      .slice(0, 60);

    const translations: Record<string, string> = {};
    const uncached: { id: string; title: string }[] = [];

    for (const item of sanitized) {
      const persisted = getPersistedTranslationByTitle(item.title);
      if (persisted) {
        translations[item.id] = persisted;
      } else {
        uncached.push(item);
      }
    }

    if (uncached.length > 0) {
      const ai = getGeminiClient();
      const batchSize = 25;

      for (let i = 0; i < uncached.length; i += batchSize) {
        const batch = uncached.slice(i, i + batchSize);
        const prompt = JSON.stringify(
          batch.map((b, idx) => ({ index: idx, headline: b.title }))
        );

        const response = await ai.models.generateContent({
          model: GEMINI_ENRICHMENT_MODEL,
          contents: `Translate each offshore wind & energy news headline (Traditional Chinese, Simplified Chinese, Japanese, or Korean) into concise, natural English suitable for an industry news wire. Preserve company/project names accurately (e.g., 海龍 -> Hai Long, 渢妙 -> Fengmiao, 大彰化 -> Greater Changhua, 沃旭 -> Ørsted, 風睿 -> Synera, 世紀鋼/世紀風電 -> Century Iron & Steel / Century Wind Power, 森崴 -> Shinfox, 永冠 -> Yeong Guan, 東方風能 -> Dong Fang Offshore, 台船環海 -> CDWE, 台電 -> Taipower, 能源署 -> Energy Administration, 經濟部 -> MOEA, 區塊開發 -> Zonal Development, 國產化 -> localization, 明阳智能 -> Mingyang Smart Energy, 金风科技 -> Goldwind, 远景能源 -> Envision Energy, 三峡集团 -> China Three Gorges, 中广核 -> CGN, 国家能源局 -> NEA, 洋上風力 -> offshore wind, 浮体式 -> floating, 経産省 -> METI, 東京電力 -> TEPCO, レノバ -> Renova, 三菱商事 -> Mitsubishi Corp., 丸紅 -> Marubeni, 해상풍력 -> offshore wind, 부유식 -> floating, 산업부 -> MOTIE, 한전 -> KEPCO, 두산에너빌리티 -> Doosan Enerbility, 한화오션 -> Hanwha Ocean, 씨에스윈드 -> CS Wind, 세아윈드 -> SeAH Wind, 신안 -> Sinan, 반딧불이 -> Bandibuli). Keep or strip the trailing media outlet tag cleanly, and return every item matching its exact index.\n\nInput:\n${prompt}`,
          config: {
            systemInstruction:
              'You are a specialized Taiwan, China, Japan, Korea & APAC offshore wind news translator. Return accurate, concise English headlines matching the input item index.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  index: { type: Type.INTEGER },
                  translatedTitle: { type: Type.STRING },
                },
                required: ['index', 'translatedTitle'],
              },
            },
          },
        });

        const rawJson = (response.text ?? '[]').trim();
        const parsed = JSON.parse(rawJson) as {
          index: number;
          translatedTitle: string;
        }[];

        for (const row of parsed) {
          const item = batch[row.index];
          if (item && row.translatedTitle) {
            const cleaned = row.translatedTitle.trim();
            translations[item.id] = cleaned;
            savePersistedTranslationByTitle(item.title, cleaned);
          }
        }
      }

      if (Object.keys(translations).length === 0) {
        throw new Error('Translation service returned no translated headlines.');
      }
    }

    res.json({ translations });
  } catch (error: unknown) {
    console.error('Error translating headlines:', error);
    const errObj = error as { status?: number; message?: string };
    const status = typeof errObj?.status === 'number' ? errObj.status : 500;
    res.status(status).json({
      error: errObj?.message || 'Failed to translate headlines.',
    });
  }
});

// 4. Authenticated Agent Export Route (/api/export?since=<ts>&cursor=...&format=ndjson|json)
app.get('/api/export', (req, res) => {
  const auth = verifyHubApiKey(req);
  if (auth.ok === false) {
    return res.status(auth.status).json({ error: auth.error });
  }

  const rawSince = typeof req.query.since === 'string' ? req.query.since.trim() : '';
  let sinceMs = 0;
  if (rawSince) {
    if (/^\d+$/.test(rawSince)) {
      sinceMs = Number(rawSince);
    } else {
      const parsed = Date.parse(rawSince);
      if (isNaN(parsed)) {
        return res.status(400).json({ error: 'Invalid "since" parameter. Use epoch ms or ISO-8601 timestamp.' });
      }
      sinceMs = parsed;
    }
  }

  let cursorMs: number | undefined;
  let cursorId: string | undefined;
  const rawCursor = typeof req.query.cursor === 'string' ? req.query.cursor.trim() : '';
  if (rawCursor) {
    try {
      const decoded = Buffer.from(rawCursor, 'base64url').toString('utf8');
      const sep = decoded.indexOf(':');
      if (sep <= 0) throw new Error('Bad cursor format');
      cursorMs = Number(decoded.slice(0, sep));
      cursorId = decoded.slice(sep + 1);
      if (Number.isNaN(cursorMs) || !cursorId) throw new Error('Bad cursor values');
    } catch {
      return res.status(400).json({ error: 'Invalid "cursor" token.' });
    }
  }

  const limit = Number(req.query.limit || 100);
  const region = typeof req.query.region === 'string' ? (req.query.region as FeedCategory) : undefined;
  const rawScope = typeof req.query.scope === 'string' ? req.query.scope.trim() : '';
  const scope: ArticleScope | undefined =
    rawScope === 'offshore_wind' || rawScope === 'energy_system' || rawScope === 'other_renewable'
      ? rawScope
      : undefined;
  const format = req.query.format === 'json' ? 'json' : 'ndjson';

  const { items, nextCursor } = exportArticlesFromDb({
    sinceMs,
    cursorMs,
    cursorId,
    limit: Number.isFinite(limit) ? limit : 100,
    region,
    scope,
  });

  if (nextCursor) {
    res.setHeader('X-Next-Cursor', nextCursor);
  }

  if (format === 'json') {
    return res.json({ count: items.length, nextCursor, items });
  }

  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  const ndjson = items.map((item) => JSON.stringify(item)).join('\n') + (items.length ? '\n' : '');
  return res.send(ndjson);
});

// 5. Daily Digest & Feed Health Routes
app.get('/api/digest', async (req, res) => {
  try {
    const date =
      typeof req.query.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.query.date)
        ? req.query.date
        : undefined;
    let digest = getDigestFromDb(date);
    if (!digest) {
      await generateDailyDigest(date);
      digest = getDigestFromDb(date);
    }
    if (!digest) {
      return res.status(404).json({ error: 'No digest generated yet.' });
    }
    if (req.query.format === 'markdown') {
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      return res.send(digest.markdown);
    }
    return res.json(digest);
  } catch (error: unknown) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to load digest.',
    });
  }
});

app.get('/api/health/feeds', (_req, res) => {
  res.json(getHealthSnapshot());
});

// Optional authenticated article detail & cluster lookup routes
app.get('/api/clusters', (req, res) => {
  const auth = verifyHubApiKey(req);
  if (auth.ok === false) {
    return res.status(auth.status).json({ error: auth.error });
  }
  const region = typeof req.query.region === 'string' ? (req.query.region as FeedCategory) : undefined;
  const days = Number(req.query.days || 7);
  const minSources = Number(req.query.minSources || 1);
  const limit = Number(req.query.limit || 30);
  const clusters = listClustersFromDb({ region, days, minSources, limit });
  res.json({ count: clusters.length, clusters });
});

app.get('/api/articles/:id', (req, res) => {
  const auth = verifyHubApiKey(req);
  if (auth.ok === false) {
    return res.status(auth.status).json({ error: auth.error });
  }
  const detail = getArticleDetailFromDb(req.params.id);
  if (!detail) return res.status(404).json({ error: 'Article not found.' });
  return res.json(detail);
});

app.post('/api/ingest', async (req, res) => {
  const auth = verifyHubApiKey(req);
  if (auth.ok === false) {
    return res.status(auth.status).json({ error: auth.error });
  }
  try {
    const summary = await runIngestionCycle({ days: 14 });
    return res.json(summary);
  } catch (error: unknown) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Ingestion failed.',
    });
  }
});

// 6. Protected Streamable HTTP MCP Endpoint (/mcp)
app.all('/mcp', async (req, res) => {
  const auth = verifyHubApiKey(req);
  if (auth.ok === false) {
    return res.status(auth.status).json({ error: auth.error });
  }

  try {
    const mcpServer = createHubMcpServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on('close', () => {
      void transport.close();
      void mcpServer.close();
    });
    await mcpServer.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error: unknown) {
    console.error('[hub-mcp] Request error:', error);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: '2.0',
        error: { code: -32603, message: 'Internal MCP server error' },
        id: null,
      });
    }
  }
});

async function startServer() {
  const distDir = path.resolve(__dirname, 'dist');
  const hasDistBuild = fs.existsSync(path.join(distDir, 'index.html'));
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' && hasDistBuild);

  if (isProd && hasDistBuild) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`News Agent server listening on http://0.0.0.0:${PORT}`);
    startIngestScheduler();
  });
}

startServer();
