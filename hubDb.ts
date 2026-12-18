import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import {
  TOPIC_TAGS,
  type Article,
  type ArticleEntities,
  type ArticleFeature,
  type ArticleScope,
  type ContentStatus,
  type FailedFeedBreakdownGroup,
  type FeedCategory,
  type SyncedWorkbookSnapshot,
  type TopicTag,
  type WorkbookSyncMetadata,
} from './src/types.ts';
import {
  DEDICATED_WIND_FEED_URL,
  POWER_MARKET_GRID_TERMS,
  areSimilarHeadlines,
  classifyArticleTopics,
  cleanSource,
  determineArticleScope,
  evaluateApacEnergySystemGate,
  evaluateChinaEnergySystemGate,
  evaluateJapanEnergySystemGate,
  evaluateKoreaEnergySystemGate,
  evaluateTaiwanEnergySystemGate,
  evaluateWindGate,
  extractArticleFeatures,
  getHeadlineMatchIndexKeys,
  getSourcePriority,
  haveConflictingStoryAnchors,
  isOnshoreOnlyArticle,
  normalizeSocialPostTitleAndSummary,
  scoreApacRelevance,
  scoreChinaRelevance,
  scoreJapanRelevance,
  scoreKoreaRelevance,
  scoreTaiwanRelevance,
} from './serverTextUtils.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface StoredArticleRecord {
  id: string;
  canonicalUrl: string;
  originalUrl: string;
  title: string;
  titleEn: string | null;
  source: string;
  summary: string;
  fullText: string | null;
  contentStatus: ContentStatus;
  pubDate: string;
  pubMs: number;
  firstSeenAt: string;
  firstSeenMs: number;
  fetchedAt: string;
  language: 'en' | 'zh' | 'ja' | 'ko';
  scope: ArticleScope;
  topics: TopicTag[];
  features: ArticleFeature[];
  entities: ArticleEntities | null;
  sourcePriority: number;
  embedding: number[] | null;
  clusterId: string | null;
  regions: FeedCategory[];
  feedUrl: string;
  rawPayload: unknown;
}

export interface UpsertArticleInput {
  id: string;
  canonicalUrl: string;
  originalUrl: string;
  title: string;
  source: string;
  summary: string;
  pubDate: string;
  pubMs: number;
  fetchedAt: string;
  language: 'en' | 'zh' | 'ja' | 'ko';
  scope: ArticleScope;
  topics: TopicTag[];
  features: ArticleFeature[];
  sourcePriority: number;
  regions: FeedCategory[];
  feedUrl: string;
  rawPayload: unknown;
  pubDateIsFallback?: boolean;
}

export interface FeedHealthRecord {
  feedUrl: string;
  feedName: string | null;
  etag: string | null;
  lastModified: string | null;
  lastAttemptAt: string | null;
  lastSuccessAt: string | null;
  lastStatus: number | null;
  lastItemCount: number;
  consecutiveFailures: number;
  lastError: string | null;
}

export interface ClusterRecord {
  clusterId: string;
  canonicalTitle: string;
  canonicalTitleEn: string | null;
  centroidEmbedding: number[] | null;
  primaryArticleId: string | null;
  firstPubMs: number;
  lastPubMs: number;
  articleCount: number;
  updatedAt: string;
}

export interface DigestRecord {
  digestDate: string;
  generatedAt: string;
  articleCount: number;
  clusterCount: number;
  markdown: string;
  payload: unknown;
}

function getDbFilePath(): string {
  const configured = process.env.HUB_DB_PATH?.trim();
  if (configured) return path.resolve(configured);
  return path.resolve(__dirname, 'data', 'hub.sqlite');
}

function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string' || !raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const VALID_TOPIC_SET = new Set<string>(TOPIC_TAGS);

function normalizeScope(raw: unknown): ArticleScope {
  if (raw === 'energy_system' || raw === 'other_renewable' || raw === 'offshore_wind') {
    return raw;
  }
  return 'offshore_wind';
}

function normalizeStoredTopics(raw: unknown, title: string, summary: string): TopicTag[] {
  const parsed = safeJsonParse<string[]>(raw, []);
  const out: TopicTag[] = [];
  for (const tag of parsed) {
    if (tag === 'Non-Wind') {
      const mapped: TopicTag = POWER_MARKET_GRID_TERMS.test(`${title} ${summary}`)
        ? 'Power Market & Grid'
        : 'Energy Mix & Policy';
      if (!out.includes(mapped)) out.push(mapped);
    } else if (VALID_TOPIC_SET.has(tag) && !out.includes(tag as TopicTag)) {
      out.push(tag as TopicTag);
    }
  }
  return out;
}

function rowToArticle(row: Record<string, unknown>): StoredArticleRecord {
  const title = String(row.title);
  const summary = String(row.summary);
  return {
    id: String(row.id),
    canonicalUrl: String(row.canonical_url),
    originalUrl: String(row.original_url),
    title,
    titleEn: typeof row.title_en === 'string' ? row.title_en : null,
    source: String(row.source),
    summary,
    fullText: typeof row.full_text === 'string' ? row.full_text : null,
    contentStatus: (row.content_status as ContentStatus) || 'snippet_only',
    pubDate: String(row.pub_date),
    pubMs: Number(row.pub_ms),
    firstSeenAt: String(row.first_seen_at),
    firstSeenMs: Number(row.first_seen_ms),
    fetchedAt: String(row.fetched_at),
    language: (row.language as 'en' | 'zh' | 'ja' | 'ko') || 'en',
    scope: normalizeScope(row.scope),
    topics: normalizeStoredTopics(row.topics_json, title, summary),
    features: safeJsonParse<ArticleFeature[]>(row.features_json, []),
    entities: safeJsonParse<ArticleEntities | null>(row.entities_json, null),
    sourcePriority: Number(row.source_priority || 2),
    embedding: safeJsonParse<number[] | null>(row.embedding_json, null),
    clusterId: typeof row.cluster_id === 'string' ? row.cluster_id : null,
    regions: safeJsonParse<FeedCategory[]>(row.regions_json, ['all']),
    feedUrl: String(row.feed_url),
    rawPayload: safeJsonParse<unknown>(row.raw_payload_json, null),
  };
}

let dbInstance: DatabaseSync | null = null;

export function getHubDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  const dbPath = getDbFilePath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA synchronous = NORMAL;

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      canonical_url TEXT UNIQUE NOT NULL,
      original_url TEXT NOT NULL,
      title TEXT NOT NULL,
      title_en TEXT,
      source TEXT NOT NULL,
      summary TEXT NOT NULL,
      full_text TEXT,
      content_status TEXT NOT NULL DEFAULT 'snippet_only',
      pub_date TEXT NOT NULL,
      pub_ms INTEGER NOT NULL,
      first_seen_at TEXT NOT NULL,
      first_seen_ms INTEGER NOT NULL,
      fetched_at TEXT NOT NULL,
      language TEXT NOT NULL,
      scope TEXT NOT NULL DEFAULT 'offshore_wind',
      topics_json TEXT NOT NULL,
      features_json TEXT NOT NULL,
      entities_json TEXT,
      source_priority INTEGER NOT NULL DEFAULT 2,
      embedding_json TEXT,
      cluster_id TEXT,
      regions_json TEXT NOT NULL,
      feed_url TEXT NOT NULL,
      raw_payload_json TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_articles_pub_ms ON articles (pub_ms DESC);
    CREATE INDEX IF NOT EXISTS idx_articles_first_seen ON articles (first_seen_ms ASC, id ASC);
    CREATE INDEX IF NOT EXISTS idx_articles_cluster ON articles (cluster_id);

    CREATE TABLE IF NOT EXISTS clusters (
      cluster_id TEXT PRIMARY KEY,
      canonical_title TEXT NOT NULL,
      canonical_title_en TEXT,
      centroid_embedding_json TEXT,
      primary_article_id TEXT,
      first_pub_ms INTEGER NOT NULL,
      last_pub_ms INTEGER NOT NULL,
      article_count INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_clusters_last_pub ON clusters (last_pub_ms DESC);

    CREATE TABLE IF NOT EXISTS feed_health (
      feed_url TEXT PRIMARY KEY,
      feed_name TEXT,
      etag TEXT,
      last_modified TEXT,
      last_attempt_at TEXT,
      last_success_at TEXT,
      last_status INTEGER,
      last_item_count INTEGER NOT NULL DEFAULT 0,
      consecutive_failures INTEGER NOT NULL DEFAULT 0,
      last_error TEXT
    );

    CREATE TABLE IF NOT EXISTS digests (
      digest_date TEXT PRIMARY KEY,
      generated_at TEXT NOT NULL,
      article_count INTEGER NOT NULL,
      cluster_count INTEGER NOT NULL,
      markdown TEXT NOT NULL,
      payload_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS resolved_urls (
      source_url TEXT PRIMARY KEY,
      resolved_url TEXT NOT NULL,
      resolved_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sheet_sync_state (
      id TEXT PRIMARY KEY,
      spreadsheet_id TEXT,
      spreadsheet_url TEXT,
      workbook_json TEXT NOT NULL,
      synced_at TEXT NOT NULL,
      synced_by_email TEXT
    );
  `);

  const articleCols = db.prepare('PRAGMA table_info(articles)').all() as { name: string }[];
  if (!articleCols.some((c) => c.name === 'scope')) {
    db.exec(`ALTER TABLE articles ADD COLUMN scope TEXT NOT NULL DEFAULT 'offshore_wind'`);
  }
  db.exec(`CREATE INDEX IF NOT EXISTS idx_articles_scope ON articles (scope)`);

  dbInstance = db;
  return db;
}

export function getCachedResolvedUrl(sourceUrl: string): string | null {
  const db = getHubDb();
  const row = db
    .prepare('SELECT resolved_url FROM resolved_urls WHERE source_url = ?')
    .get(sourceUrl) as { resolved_url?: string } | undefined;
  return row?.resolved_url || null;
}

export function saveCachedResolvedUrl(sourceUrl: string, resolvedUrl: string): void {
  const db = getHubDb();
  db.prepare(
    `INSERT INTO resolved_urls (source_url, resolved_url, resolved_at)
     VALUES (?, ?, ?)
     ON CONFLICT(source_url) DO UPDATE SET
       resolved_url = excluded.resolved_url,
       resolved_at = excluded.resolved_at`
  ).run(sourceUrl, resolvedUrl, new Date().toISOString());
}

export function upsertIngestedArticles(inputs: UpsertArticleInput[]): {
  insertedIds: string[];
  updatedIds: string[];
} {
  const db = getHubDb();
  const insertedIds: string[] = [];
  const updatedIds: string[] = [];

  const selectExisting = db.prepare(
    'SELECT id, regions_json, topics_json, first_seen_at, first_seen_ms, pub_date, pub_ms, title_en FROM articles WHERE id = ?'
  );

  const insertStmt = db.prepare(`
    INSERT INTO articles (
      id, canonical_url, original_url, title, title_en, source, summary,
      full_text, content_status, pub_date, pub_ms, first_seen_at, first_seen_ms,
      fetched_at, language, scope, topics_json, features_json, entities_json,
      source_priority, embedding_json, cluster_id, regions_json, feed_url, raw_payload_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, 'snippet_only', ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, NULL, NULL, ?, ?, ?)
  `);

  const updateStmt = db.prepare(`
    UPDATE articles SET
      title = ?,
      source = ?,
      summary = CASE WHEN length(?) > length(summary) THEN ? ELSE summary END,
      pub_date = ?,
      pub_ms = ?,
      fetched_at = ?,
      scope = ?,
      topics_json = ?,
      features_json = ?,
      source_priority = ?,
      regions_json = ?,
      raw_payload_json = ?
    WHERE id = ?
  `);

  db.exec('BEGIN');
  try {
    for (const art of inputs) {
      const existing = selectExisting.get(art.id) as
        | {
            id: string;
            regions_json: string;
            topics_json: string;
            pub_date: string;
            pub_ms: number;
          }
        | undefined;
      if (!existing) {
        const nowMs = Date.parse(art.fetchedAt) || Date.now();
        const titleEnInitial = art.language === 'en' ? art.title : null;
        insertStmt.run(
          art.id,
          art.canonicalUrl,
          art.originalUrl,
          art.title,
          titleEnInitial,
          art.source,
          art.summary,
          art.pubDate,
          art.pubMs,
          art.fetchedAt,
          nowMs,
          art.fetchedAt,
          art.language,
          art.scope,
          JSON.stringify(art.topics),
          JSON.stringify(art.features),
          art.sourcePriority,
          JSON.stringify(Array.from(new Set([...art.regions, 'all']))),
          art.feedUrl,
          JSON.stringify(art.rawPayload ?? {})
        );
        insertedIds.push(art.id);
      } else {
        const prevRegions = safeJsonParse<FeedCategory[]>(existing.regions_json, ['all']);
        const mergedRegions = Array.from(new Set([...prevRegions, ...art.regions, 'all']));
        const effectivePubDate = art.pubDateIsFallback ? existing.pub_date : art.pubDate;
        const effectivePubMs = art.pubDateIsFallback ? Number(existing.pub_ms) : art.pubMs;
        updateStmt.run(
          art.title,
          art.source,
          art.summary,
          art.summary,
          effectivePubDate,
          effectivePubMs,
          art.fetchedAt,
          art.scope,
          JSON.stringify(art.topics),
          JSON.stringify(art.features),
          art.sourcePriority,
          JSON.stringify(mergedRegions),
          JSON.stringify(art.rawPayload ?? {}),
          art.id
        );
        updatedIds.push(art.id);
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return { insertedIds, updatedIds };
}

export function getArticlesNeedingFullText(limit = 30): StoredArticleRecord[] {
  const db = getHubDb();
  const rows = db
    .prepare(
      `SELECT * FROM articles
       WHERE full_text IS NULL AND content_status = 'snippet_only'
       ORDER BY pub_ms DESC
       LIMIT ?`
    )
    .all(limit) as Record<string, unknown>[];
  return rows.map(rowToArticle);
}

export function updateArticleFullText(
  id: string,
  fullText: string | null,
  contentStatus: ContentStatus
): void {
  const db = getHubDb();
  db.prepare('UPDATE articles SET full_text = ?, content_status = ? WHERE id = ?').run(
    fullText,
    contentStatus,
    id
  );
}

const LEGACY_EVENT_TYPES = [
  'policy',
  'tender_permitting',
  'construction_milestone',
  'finance_cppa',
  'grid_storage',
  'non_wind',
];

export function getArticlesNeedingEnrichment(
  limit = 40,
  options?: { requireTranslation?: boolean }
): StoredArticleRecord[] {
  const db = getHubDb();
  const requireTranslation = options?.requireTranslation ?? true;
  const whereClause = requireTranslation
    ? `WHERE entities_json IS NULL
          OR (language != 'en' AND title_en IS NULL)
          OR json_extract(entities_json, '$.event_type') IN ('policy', 'tender_permitting', 'construction_milestone', 'finance_cppa', 'grid_storage', 'non_wind')`
    : `WHERE entities_json IS NULL
          OR json_extract(entities_json, '$.event_type') IN ('policy', 'tender_permitting', 'construction_milestone', 'finance_cppa', 'grid_storage', 'non_wind')`;

  const rows = db
    .prepare(
      `SELECT * FROM articles
       ${whereClause}
       ORDER BY
         CASE WHEN entities_json IS NULL THEN 0 ELSE 1 END,
         pub_ms DESC
       LIMIT ?`
    )
    .all(limit) as Record<string, unknown>[];
  return rows.map(rowToArticle);
}

export function backfillStoredArticles(): {
  scanned: number;
  updatedRows: number;
  resetLegacyEntities: number;
  removedStaleNoise: number;
} {
  const db = getHubDb();
  const rows = db
    .prepare(
      'SELECT id, title, source, summary, feed_url, scope, topics_json, features_json, entities_json, regions_json, cluster_id FROM articles'
    )
    .all() as {
      id: string;
      title: string;
      source: string;
      summary: string;
      feed_url: string;
      scope: string | null;
      topics_json: string;
      features_json: string;
      entities_json: string | null;
      regions_json: string;
      cluster_id: string | null;
    }[];

  let updatedRows = 0;
  let resetLegacyEntities = 0;
  let removedStaleNoise = 0;

  const updateRowStmt = db.prepare(
    `UPDATE articles
     SET title = ?, summary = ?, source = ?, scope = ?, topics_json = ?, features_json = ?, entities_json = ?, regions_json = ?
     WHERE id = ?`
  );
  const deleteRowStmt = db.prepare('DELETE FROM articles WHERE id = ?');
  const decClusterStmt = db.prepare(
    'UPDATE clusters SET article_count = MAX(0, article_count - 1) WHERE cluster_id = ?'
  );

  db.exec('BEGIN');
  try {
    for (const row of rows) {
      const regions = safeJsonParse<FeedCategory[]>(row.regions_json, ['all']);
      const isGNewsFeed = /^https:\/\/news\.google\.com\//i.test(row.feed_url);
      const looksCorruptedTwSource =
        (row.source === '交通部航港局' && !/motcmpb/i.test(row.feed_url)) ||
        (row.source === 'T-REC 憑證中心' && !/trec/i.test(row.feed_url));
      let nextSource = row.source;
      if ((isGNewsFeed || looksCorruptedTwSource) && / - /.test(row.title)) {
        const extracted = cleanSource('Google', row.title, row.feed_url);
        if (extracted && extracted !== 'Offshore Wind News') {
          nextSource = extracted;
        }
      }

      const normalizedSocial = normalizeSocialPostTitleAndSummary(row.title, row.summary, nextSource);
      const nextTitle = normalizedSocial.title;
      const nextSummary = normalizedSocial.summary;

      const fullText = `${nextTitle} ${nextSummary}`;
      const isDedicatedWind = DEDICATED_WIND_FEED_URL.test(row.feed_url);
      const windGate = evaluateWindGate(fullText);
      const passedWindGate = windGate.passed;
      const strongGatePassed = isDedicatedWind || windGate.strongMatch;
      const twEnergyMatched =
        regions.includes('taiwan') &&
        !isDedicatedWind &&
        !passedWindGate &&
        evaluateTaiwanEnergySystemGate({
          title: nextTitle,
          source: nextSource,
          summary: nextSummary,
        });
      const cnEnergyMatched =
        regions.includes('china') &&
        !isDedicatedWind &&
        !passedWindGate &&
        evaluateChinaEnergySystemGate({
          title: nextTitle,
          source: nextSource,
          summary: nextSummary,
        });
      const jpEnergyMatched =
        regions.includes('japan') &&
        !isDedicatedWind &&
        !passedWindGate &&
        evaluateJapanEnergySystemGate({
          title: nextTitle,
          source: nextSource,
          summary: nextSummary,
        });
      const krEnergyMatched =
        regions.includes('korea') &&
        !isDedicatedWind &&
        !passedWindGate &&
        evaluateKoreaEnergySystemGate({
          title: nextTitle,
          source: nextSource,
          summary: nextSummary,
        });
      const apacEnergyMatched =
        regions.includes('apac') &&
        !isDedicatedWind &&
        !passedWindGate &&
        evaluateApacEnergySystemGate({
          title: nextTitle,
          source: nextSource,
          summary: nextSummary,
        });

      const validatedNonAllRegions: FeedCategory[] = [];
      for (const r of regions) {
        if (r === 'all') continue;
        if (r === 'global') {
          if (isDedicatedWind || passedWindGate) validatedNonAllRegions.push('global');
          continue;
        }
        if (r === 'taiwan') {
          if (
            (isDedicatedWind || passedWindGate || twEnergyMatched) &&
            scoreTaiwanRelevance(
              { title: nextTitle, source: nextSource, summary: nextSummary },
              { strongGatePassed, energySystemMatched: twEnergyMatched }
            ) >= 2
          ) {
            validatedNonAllRegions.push('taiwan');
          }
          continue;
        }
        if (r === 'china') {
          if (
            (isDedicatedWind || passedWindGate || cnEnergyMatched) &&
            scoreChinaRelevance(
              { title: nextTitle, source: nextSource, summary: nextSummary },
              { strongGatePassed, energySystemMatched: cnEnergyMatched }
            ) >= 2
          ) {
            validatedNonAllRegions.push('china');
          }
          continue;
        }
        if (r === 'japan') {
          if (
            (isDedicatedWind || passedWindGate || jpEnergyMatched) &&
            scoreJapanRelevance(
              { title: nextTitle, source: nextSource, summary: nextSummary },
              { strongGatePassed, energySystemMatched: jpEnergyMatched }
            ) >= 2
          ) {
            validatedNonAllRegions.push('japan');
          }
          continue;
        }
        if (r === 'korea') {
          if (
            (isDedicatedWind || passedWindGate || krEnergyMatched) &&
            scoreKoreaRelevance(
              { title: nextTitle, source: nextSource, summary: nextSummary },
              { strongGatePassed, energySystemMatched: krEnergyMatched }
            ) >= 2
          ) {
            validatedNonAllRegions.push('korea');
          }
          continue;
        }
        if (r === 'apac') {
          if (
            (isDedicatedWind || passedWindGate || apacEnergyMatched) &&
            scoreApacRelevance(
              { title: nextTitle, source: nextSource, summary: nextSummary },
              { strongGatePassed, energySystemMatched: apacEnergyMatched }
            ) >= 2
          ) {
            validatedNonAllRegions.push('apac');
          }
        }
      }

      if (validatedNonAllRegions.length === 0 && isDedicatedWind && strongGatePassed) {
        validatedNonAllRegions.push('global');
      }

      if (
        isOnshoreOnlyArticle(fullText) ||
        validatedNonAllRegions.length === 0 ||
        (!isDedicatedWind &&
          !passedWindGate &&
          !twEnergyMatched &&
          !cnEnergyMatched &&
          !jpEnergyMatched &&
          !krEnergyMatched &&
          !apacEnergyMatched)
      ) {
        deleteRowStmt.run(row.id);
        if (row.cluster_id) {
          decClusterStmt.run(row.cluster_id);
        }
        removedStaleNoise++;
        continue;
      }

      const nextRegions: FeedCategory[] = [...Array.from(new Set(validatedNonAllRegions)), 'all'];
      const nextRegionsJson = JSON.stringify(nextRegions);

      const nextScope = determineArticleScope(fullText, isDedicatedWind, passedWindGate);
      const rawCats = safeJsonParse<string[]>(row.topics_json, []);
      const nextTopics = classifyArticleTopics(nextTitle, nextSummary, rawCats, { scope: nextScope });
      const nextFeatures = extractArticleFeatures(nextTitle, nextSummary, nextSource, nextTopics);

      const parsedEnt = safeJsonParse<ArticleEntities | null>(row.entities_json, null);
      const hasLegacyEventType =
        Boolean(parsedEnt?.event_type) &&
        LEGACY_EVENT_TYPES.includes(String(parsedEnt?.event_type).toLowerCase());
      const nextEntitiesJson = hasLegacyEventType ? null : row.entities_json;
      if (hasLegacyEventType) {
        resetLegacyEntities++;
      }

      const nextTopicsJson = JSON.stringify(nextTopics);
      const nextFeaturesJson = JSON.stringify(nextFeatures);
      if (
        nextTitle !== row.title ||
        nextSummary !== row.summary ||
        nextSource !== row.source ||
        nextScope !== row.scope ||
        nextTopicsJson !== row.topics_json ||
        nextFeaturesJson !== row.features_json ||
        nextEntitiesJson !== row.entities_json ||
        nextRegionsJson !== row.regions_json
      ) {
        updateRowStmt.run(
          nextTitle,
          nextSummary,
          nextSource,
          nextScope,
          nextTopicsJson,
          nextFeaturesJson,
          nextEntitiesJson,
          nextRegionsJson,
          row.id
        );
        updatedRows++;
      }
    }

    if (removedStaleNoise > 0) {
      db.exec('DELETE FROM clusters WHERE article_count <= 0');
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return {
    scanned: rows.length,
    updatedRows,
    resetLegacyEntities,
    removedStaleNoise,
  };
}

export function updateArticleEnrichment(
  id: string,
  patch: { titleEn?: string | null; entities?: ArticleEntities | null }
): void {
  const db = getHubDb();
  const current = db.prepare('SELECT title_en, entities_json FROM articles WHERE id = ?').get(id) as
    | { title_en: string | null; entities_json: string | null }
    | undefined;
  if (!current) return;

  const nextTitleEn = patch.titleEn !== undefined ? patch.titleEn : current.title_en;
  const nextEntitiesJson =
    patch.entities !== undefined ? JSON.stringify(patch.entities) : current.entities_json;
  db.prepare('UPDATE articles SET title_en = ?, entities_json = ? WHERE id = ?').run(
    nextTitleEn,
    nextEntitiesJson,
    id
  );
}

export function getPersistedTranslationByTitle(title: string): string | null {
  const db = getHubDb();
  const row = db
    .prepare('SELECT title_en FROM articles WHERE title = ? AND title_en IS NOT NULL LIMIT 1')
    .get(title) as { title_en?: string } | undefined;
  return row?.title_en || null;
}

export function savePersistedTranslationByTitle(title: string, titleEn: string): void {
  const db = getHubDb();
  db.prepare('UPDATE articles SET title_en = ? WHERE title = ?').run(titleEn, title);
}

export function getArticlesNeedingEmbeddingOrCluster(limit = 80): StoredArticleRecord[] {
  const db = getHubDb();
  const rows = db
    .prepare(
      `SELECT * FROM articles
       WHERE cluster_id IS NULL OR embedding_json IS NULL
       ORDER BY pub_ms DESC
       LIMIT ?`
    )
    .all(limit) as Record<string, unknown>[];
  return rows.map(rowToArticle);
}

export function getArticlesNeedingClusterOnly(limit = 5000): StoredArticleRecord[] {
  const db = getHubDb();
  const rows = db
    .prepare(
      `SELECT
         id, canonical_url, original_url, title, title_en, source, summary,
         content_status, pub_date, pub_ms, first_seen_at, first_seen_ms,
         fetched_at, language, scope, topics_json, features_json, entities_json,
         source_priority, cluster_id, regions_json, feed_url
       FROM articles
       WHERE cluster_id IS NULL
       ORDER BY pub_ms DESC
       LIMIT ?`
    )
    .all(limit) as Record<string, unknown>[];
  return rows.map(rowToArticle);
}

export function repairConflictingClusters(): number {
  const db = getHubDb();
  const multiClusters = db
    .prepare(
      `SELECT cluster_id, canonical_title FROM clusters WHERE article_count > 1`
    )
    .all() as { cluster_id: string; canonical_title: string }[];
  if (multiClusters.length === 0) return 0;

  const membersStmt = db.prepare(
    `SELECT id, title, pub_ms, source_priority FROM articles WHERE cluster_id = ? ORDER BY source_priority DESC, pub_ms DESC`
  );
  const clearMemberStmt = db.prepare(`UPDATE articles SET cluster_id = NULL WHERE id = ?`);
  const updateClusterCountStmt = db.prepare(`UPDATE clusters SET article_count = ? WHERE cluster_id = ?`);
  const deleteClusterStmt = db.prepare(`DELETE FROM clusters WHERE cluster_id = ?`);

  let ejected = 0;
  db.exec('BEGIN');
  try {
    for (const clu of multiClusters) {
      const members = membersStmt.all(clu.cluster_id) as {
        id: string;
        title: string;
        pub_ms: number;
        source_priority: number;
      }[];
      if (members.length <= 1) continue;
      const anchorTitle = clu.canonical_title || members[0].title;
      let remaining = members.length;
      for (const m of members) {
        if (haveConflictingStoryAnchors(anchorTitle, m.title)) {
          clearMemberStmt.run(m.id);
          ejected++;
          remaining--;
        }
      }
      if (remaining !== members.length) {
        if (remaining <= 0) {
          deleteClusterStmt.run(clu.cluster_id);
        } else {
          updateClusterCountStmt.run(remaining, clu.cluster_id);
        }
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  return ejected;
}

export function getRecentClusters(windowMinMs: number): ClusterRecord[] {
  const db = getHubDb();
  const rows = db
    .prepare(
      `SELECT * FROM clusters
       WHERE last_pub_ms >= ?
       ORDER BY last_pub_ms DESC`
    )
    .all(windowMinMs) as Record<string, unknown>[];
  return rows.map((r) => ({
    clusterId: String(r.cluster_id),
    canonicalTitle: String(r.canonical_title),
    canonicalTitleEn: typeof r.canonical_title_en === 'string' ? r.canonical_title_en : null,
    centroidEmbedding: safeJsonParse<number[] | null>(r.centroid_embedding_json, null),
    primaryArticleId: typeof r.primary_article_id === 'string' ? r.primary_article_id : null,
    firstPubMs: Number(r.first_pub_ms),
    lastPubMs: Number(r.last_pub_ms),
    articleCount: Number(r.article_count || 1),
    updatedAt: String(r.updated_at),
  }));
}

export function saveArticleEmbeddingAndCluster(
  articleId: string,
  embedding: number[] | null,
  cluster: {
    clusterId: string;
    canonicalTitle: string;
    canonicalTitleEn: string | null;
    centroidEmbedding: number[] | null;
    primaryArticleId: string;
    firstPubMs: number;
    lastPubMs: number;
    articleCount: number;
    isNew: boolean;
  }
): void {
  const db = getHubDb();
  const nowIso = new Date().toISOString();
  db.exec('BEGIN');
  try {
    if (embedding) {
      db.prepare('UPDATE articles SET embedding_json = ?, cluster_id = ? WHERE id = ?').run(
        JSON.stringify(embedding),
        cluster.clusterId,
        articleId
      );
    } else {
      db.prepare('UPDATE articles SET cluster_id = ? WHERE id = ?').run(cluster.clusterId, articleId);
    }

    if (cluster.isNew) {
      db.prepare(
        `INSERT INTO clusters (
          cluster_id, canonical_title, canonical_title_en, centroid_embedding_json,
          primary_article_id, first_pub_ms, last_pub_ms, article_count, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(cluster_id) DO UPDATE SET
          canonical_title = excluded.canonical_title,
          canonical_title_en = COALESCE(excluded.canonical_title_en, clusters.canonical_title_en),
          centroid_embedding_json = COALESCE(excluded.centroid_embedding_json, clusters.centroid_embedding_json),
          primary_article_id = excluded.primary_article_id,
          first_pub_ms = MIN(clusters.first_pub_ms, excluded.first_pub_ms),
          last_pub_ms = MAX(clusters.last_pub_ms, excluded.last_pub_ms),
          article_count = clusters.article_count + 1,
          updated_at = excluded.updated_at`
      ).run(
        cluster.clusterId,
        cluster.canonicalTitle,
        cluster.canonicalTitleEn,
        cluster.centroidEmbedding ? JSON.stringify(cluster.centroidEmbedding) : null,
        cluster.primaryArticleId,
        cluster.firstPubMs,
        cluster.lastPubMs,
        cluster.articleCount,
        nowIso
      );
    } else {
      db.prepare(
        `UPDATE clusters SET
          canonical_title = ?,
          canonical_title_en = COALESCE(?, canonical_title_en),
          centroid_embedding_json = COALESCE(?, centroid_embedding_json),
          primary_article_id = ?,
          first_pub_ms = MIN(first_pub_ms, ?),
          last_pub_ms = MAX(last_pub_ms, ?),
          article_count = ?,
          updated_at = ?
        WHERE cluster_id = ?`
      ).run(
        cluster.canonicalTitle,
        cluster.canonicalTitleEn,
        cluster.centroidEmbedding ? JSON.stringify(cluster.centroidEmbedding) : null,
        cluster.primaryArticleId,
        cluster.firstPubMs,
        cluster.lastPubMs,
        cluster.articleCount,
        nowIso,
        cluster.clusterId
      );
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function getFeedHealthRecord(feedUrl: string): FeedHealthRecord | null {
  const db = getHubDb();
  const row = db.prepare('SELECT * FROM feed_health WHERE feed_url = ?').get(feedUrl) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  return {
    feedUrl: String(row.feed_url),
    feedName: typeof row.feed_name === 'string' ? row.feed_name : null,
    etag: typeof row.etag === 'string' ? row.etag : null,
    lastModified: typeof row.last_modified === 'string' ? row.last_modified : null,
    lastAttemptAt: typeof row.last_attempt_at === 'string' ? row.last_attempt_at : null,
    lastSuccessAt: typeof row.last_success_at === 'string' ? row.last_success_at : null,
    lastStatus: typeof row.last_status === 'number' ? row.last_status : null,
    lastItemCount: Number(row.last_item_count || 0),
    consecutiveFailures: Number(row.consecutive_failures || 0),
    lastError: typeof row.last_error === 'string' ? row.last_error : null,
  };
}

export function upsertFeedHealth(update: {
  feedUrl: string;
  feedName?: string;
  etag?: string | null;
  lastModified?: string | null;
  ok: boolean;
  status: number;
  itemCount?: number;
  error?: string | null;
}): void {
  const db = getHubDb();
  const existing = getFeedHealthRecord(update.feedUrl);
  const nowIso = new Date().toISOString();

  const nextFailures = update.ok ? 0 : (existing?.consecutiveFailures || 0) + 1;
  const nextSuccessAt = update.ok ? nowIso : existing?.lastSuccessAt || null;
  const nextEtag = update.etag !== undefined ? update.etag : existing?.etag || null;
  const nextLastModified =
    update.lastModified !== undefined ? update.lastModified : existing?.lastModified || null;
  const nextItemCount =
    update.status === 304
      ? existing?.lastItemCount || 0
      : update.ok
        ? update.itemCount || 0
        : existing?.lastItemCount || 0;

  db.prepare(
    `INSERT INTO feed_health (
      feed_url, feed_name, etag, last_modified, last_attempt_at, last_success_at,
      last_status, last_item_count, consecutive_failures, last_error
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(feed_url) DO UPDATE SET
      feed_name = COALESCE(excluded.feed_name, feed_health.feed_name),
      etag = excluded.etag,
      last_modified = excluded.last_modified,
      last_attempt_at = excluded.last_attempt_at,
      last_success_at = excluded.last_success_at,
      last_status = excluded.last_status,
      last_item_count = excluded.last_item_count,
      consecutive_failures = excluded.consecutive_failures,
      last_error = excluded.last_error`
  ).run(
    update.feedUrl,
    update.feedName || existing?.feedName || null,
    nextEtag,
    nextLastModified,
    nowIso,
    nextSuccessAt,
    update.status,
    nextItemCount,
    nextFailures,
    update.ok ? null : update.error || 'Fetch failed'
  );
}

export function getAllFeedHealth(): FeedHealthRecord[] {
  const db = getHubDb();
  const rows = db
    .prepare(
      `SELECT * FROM feed_health
       ORDER BY consecutive_failures DESC, last_attempt_at DESC`
    )
    .all() as Record<string, unknown>[];
  return rows.map((row) => ({
    feedUrl: String(row.feed_url),
    feedName: typeof row.feed_name === 'string' ? row.feed_name : null,
    etag: typeof row.etag === 'string' ? row.etag : null,
    lastModified: typeof row.last_modified === 'string' ? row.last_modified : null,
    lastAttemptAt: typeof row.last_attempt_at === 'string' ? row.last_attempt_at : null,
    lastSuccessAt: typeof row.last_success_at === 'string' ? row.last_success_at : null,
    lastStatus: typeof row.last_status === 'number' ? row.last_status : null,
    lastItemCount: Number(row.last_item_count || 0),
    consecutiveFailures: Number(row.consecutive_failures || 0),
    lastError: typeof row.last_error === 'string' ? row.last_error : null,
  }));
}

export function classifyFeedFailureReason(
  status: number | null | undefined,
  rawError: string | null | undefined
): string {
  const err = (rawError || '').trim().toLowerCase();
  const code = typeof status === 'number' && status > 0 ? status : null;

  if (code === 403 || /\b403\b|forbidden|cloudflare|access denied/i.test(err)) {
    return 'anti-bot scripts / access blocked (403)';
  }
  if (code === 429 || /\b429\b|too many requests|rate limit/i.test(err)) {
    return 'rate limiting (429)';
  }
  if (code === 404 || code === 410 || /\b404\b|\b410\b|not found/i.test(err)) {
    return 'missing or removed pages (404/410)';
  }
  if (/timeout during dns lookup/i.test(err)) {
    return 'DNS lookup timeouts';
  }
  if (/timeout during tcp\/tls connect|und_err_connect_timeout|connect_timeout/i.test(err)) {
    return 'connection / TLS stalls (firewall drop or unreachable host)';
  }
  if (/timeout after \d+ redirect/i.test(err)) {
    return 'redirect chain timeouts (multi-hop stalls)';
  }
  if (/timeout while downloading response body|und_err_body_timeout/i.test(err)) {
    return 'slow feed download stalls (body timeout)';
  }
  if (/timeout waiting for server response|ttfb|und_err_headers_timeout/i.test(err)) {
    return 'slow server response / silent WAF stalls (TTFB timeout)';
  }
  if (/timeout|timed out|timeoute?rror|aborted|etimedout/i.test(err)) {
    return 'other request timeouts (30s limit)';
  }
  if ((code !== null && code >= 500 && code < 600) || /\bhttp 5\d{2}\b/i.test(err)) {
    return 'upstream server errors (5xx)';
  }
  if (code !== null && code >= 400 && code < 500) {
    return `HTTP ${code} client errors`;
  }
  if (/\bhttp 4\d{2}\b/i.test(err)) {
    return 'HTTP 4xx client errors';
  }
  if (
    /enotfound|econnrefused|econnreset|eai_again|fetch failed|certificate|cert_|tls|ssl|socket|network|resolve hostname|redirect|max allowed bytes|max size/i.test(
      err
    )
  ) {
    return 'network / DNS / SSL errors';
  }
  if (
    /xml|rss|atom|non-whitespace before first tag|feed not recognized|attribute without value|unexpected close tag|adapter returned null|parse|html/i.test(
      err
    )
  ) {
    return 'invalid RSS / XML format';
  }
  return 'other fetch errors';
}

export function summarizeFailedFeeds(
  healthRows: FeedHealthRecord[]
): FailedFeedBreakdownGroup[] {
  const failing = healthRows.filter((h) => h.consecutiveFailures > 0);
  if (failing.length === 0) return [];

  const counts = new Map<string, number>();
  for (const row of failing) {
    const reason = classifyFeedFailureReason(row.lastStatus, row.lastError);
    counts.set(reason, (counts.get(reason) || 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([reason, count]) => ({ reason, count }))
    .sort((a, b) => b.count - a.count || a.reason.localeCompare(b.reason));
}

export function getStoredArticleCount(): number {
  const db = getHubDb();
  const row = db.prepare('SELECT COUNT(*) as cnt FROM articles').get() as { cnt: number };
  return Number(row?.cnt || 0);
}

export function parseRequestedDays(raw: unknown): number {
  const str = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (!str) return 1;
  if (str === '24h' || str === '1d') return 1;
  if (str === '3d') return 3;
  if (str === '7d') return 7;
  if (str === '8-14d' || str === '14d') return 14;
  const parsed = Number(str);
  if (!Number.isFinite(parsed) || parsed <= 0) return 1;
  return Math.max(1, Math.min(14, Math.floor(parsed)));
}

export function getArticlesForCategoryFromDb(
  category: FeedCategory,
  maxAgeDays = 1
): Article[] {
  const db = getHubDb();
  const safeDays = Math.max(1, Math.min(14, Math.floor(Number.isFinite(maxAgeDays) ? maxAgeDays : 1)));
  const cutoffMs = Date.now() - safeDays * 24 * 60 * 60 * 1000;
  const rows = db
    .prepare(
      `SELECT
         id, canonical_url, original_url, title, title_en, source, summary,
         content_status, pub_date, pub_ms, first_seen_at, first_seen_ms,
         fetched_at, language, scope, topics_json, features_json, entities_json,
         source_priority, cluster_id, regions_json, feed_url
       FROM articles
       WHERE pub_ms >= ?
       ORDER BY pub_ms DESC`
    )
    .all(cutoffMs) as Record<string, unknown>[];

  const filtered = rows
    .map(rowToArticle)
    .filter((art) => category === 'all' || art.regions.includes(category));

  const clusterGroups = new Map<string, StoredArticleRecord[]>();
  for (const art of filtered) {
    const key = art.clusterId || art.id;
    const list = clusterGroups.get(key);
    if (list) list.push(art);
    else clusterGroups.set(key, [art]);
  }

  const rawGroups = Array.from(clusterGroups.values()).map((group) => {
    group.sort((a, b) => {
      const pDiff = getSourcePriority(b.source) - getSourcePriority(a.source);
      if (pDiff !== 0) return pDiff;
      return b.pubMs - a.pubMs;
    });
    return group;
  });
  // Sort newest primary first so consolidation merges reliably from most recent outward
  rawGroups.sort((a, b) => b[0].pubMs - a[0].pubMs);

  const CONSOLIDATION_WINDOW_MS = 72 * 3600 * 1000;
  const consolidated: { primary: StoredArticleRecord; items: StoredArticleRecord[] }[] = [];
  const tokenIndex = new Map<string, number[]>();

  for (const group of rawGroups) {
    const candidatePrimary = group[0];
    const keys = [
      ...getHeadlineMatchIndexKeys(candidatePrimary.title),
      ...(candidatePrimary.titleEn ? getHeadlineMatchIndexKeys(candidatePrimary.titleEn) : []),
    ];

    const candIndices = new Set<number>();
    for (const k of keys) {
      const list = tokenIndex.get(k);
      if (list) {
        for (const idx of list) candIndices.add(idx);
      }
    }

    let matchedIdx = -1;
    for (const idx of candIndices) {
      const target = consolidated[idx];
      if (Math.abs(candidatePrimary.pubMs - target.primary.pubMs) > CONSOLIDATION_WINDOW_MS) {
        continue;
      }
      if (
        areSimilarHeadlines(candidatePrimary.title, target.primary.title) ||
        (candidatePrimary.titleEn &&
          target.primary.titleEn &&
          areSimilarHeadlines(candidatePrimary.titleEn, target.primary.titleEn)) ||
        (candidatePrimary.titleEn && areSimilarHeadlines(candidatePrimary.titleEn, target.primary.title)) ||
        (target.primary.titleEn && areSimilarHeadlines(candidatePrimary.title, target.primary.titleEn))
      ) {
        matchedIdx = idx;
        break;
      }
    }

    if (matchedIdx >= 0) {
      const target = consolidated[matchedIdx];
      target.items.push(...group);
      target.items.sort((a, b) => {
        const pDiff = getSourcePriority(b.source) - getSourcePriority(a.source);
        if (pDiff !== 0) return pDiff;
        return b.pubMs - a.pubMs;
      });
      target.primary = target.items[0];
    } else {
      const newIdx = consolidated.length;
      consolidated.push({ primary: candidatePrimary, items: [...group] });
      for (const k of new Set(keys)) {
        const list = tokenIndex.get(k);
        if (list) list.push(newIdx);
        else tokenIndex.set(k, [newIdx]);
      }
    }
  }

  const uiArticles: Article[] = [];
  for (const { primary, items: group } of consolidated) {
    const mergedTopics = Array.from(new Set(group.flatMap((g) => g.topics))).slice(0, 3);
    const groupScope: ArticleScope = group.some((g) => g.scope === 'offshore_wind')
      ? 'offshore_wind'
      : primary.scope;
    const seenUrls = new Set<string>([primary.canonicalUrl]);
    const relatedSources = [];
    for (const item of group.slice(1)) {
      if (seenUrls.has(item.canonicalUrl)) continue;
      seenUrls.add(item.canonicalUrl);
      relatedSources.push({
        id: item.id,
        title: item.title,
        titleEn: item.titleEn || undefined,
        source: item.source,
        link: item.canonicalUrl,
        pubDate: item.pubDate,
        language: item.language,
      });
    }

    uiArticles.push({
      id: primary.id,
      title: primary.title,
      titleEn: primary.titleEn || undefined,
      source: primary.source,
      summary: primary.summary,
      link: primary.canonicalUrl,
      canonicalUrl: primary.canonicalUrl,
      pubDate: primary.pubDate,
      language: primary.language,
      scope: groupScope,
      topics: mergedTopics,
      features: primary.features,
      sourcePriority: primary.sourcePriority,
      clusterId: primary.clusterId || primary.id,
      contentStatus: primary.contentStatus,
      entities: primary.entities || undefined,
      ...(relatedSources.length > 0 ? { relatedSources } : {}),
    });
  }

  uiArticles.sort((a, b) => {
    const ta = a.pubDate ? Date.parse(a.pubDate) : 0;
    const tb = b.pubDate ? Date.parse(b.pubDate) : 0;
    return tb - ta;
  });

  return uiArticles;
}

export function exportArticlesFromDb(params: {
  sinceMs: number;
  cursorMs?: number;
  cursorId?: string;
  limit: number;
  region?: FeedCategory;
  scope?: ArticleScope;
}): {
  items: StoredArticleRecord[];
  nextCursor: string | null;
} {
  const db = getHubDb();
  const safeLimit = Math.max(1, Math.min(200, params.limit));
  const scanLimit = params.scope || (params.region && params.region !== 'all') ? safeLimit * 6 : safeLimit * 2;

  let rows: Record<string, unknown>[];
  if (params.cursorMs !== undefined && params.cursorId) {
    rows = db
      .prepare(
        `SELECT * FROM articles
         WHERE first_seen_ms >= ?
           AND (first_seen_ms > ? OR (first_seen_ms = ? AND id > ?))
         ORDER BY first_seen_ms ASC, id ASC
         LIMIT ?`
      )
      .all(params.sinceMs, params.cursorMs, params.cursorMs, params.cursorId, scanLimit) as Record<
      string,
      unknown
    >[];
  } else {
    rows = db
      .prepare(
        `SELECT * FROM articles
         WHERE first_seen_ms >= ?
         ORDER BY first_seen_ms ASC, id ASC
         LIMIT ?`
      )
      .all(params.sinceMs, scanLimit) as Record<string, unknown>[];
  }

  let mapped = rows.map(rowToArticle);
  if (params.region && params.region !== 'all') {
    mapped = mapped.filter((a) => a.regions.includes(params.region!));
  }
  if (params.scope) {
    mapped = mapped.filter((a) => a.scope === params.scope);
  }

  const hasMore = mapped.length > safeLimit;
  const items = mapped.slice(0, safeLimit);
  const last = items[items.length - 1];
  const nextCursor =
    hasMore && last
      ? Buffer.from(`${last.firstSeenMs}:${last.id}`, 'utf8').toString('base64url')
      : null;

  return { items, nextCursor };
}

export function searchArticlesInDb(params: {
  query?: string;
  region?: FeedCategory;
  scope?: ArticleScope;
  topic?: TopicTag;
  language?: 'en' | 'zh' | 'ja' | 'ko';
  eventType?: string;
  days?: number;
  limit?: number;
}): StoredArticleRecord[] {
  const db = getHubDb();
  const days = Math.max(1, Math.min(365, params.days ?? 14));
  const cutoffMs = Date.now() - days * 24 * 60 * 60 * 1000;
  const limit = Math.max(1, Math.min(100, params.limit ?? 25));

  const rows = db
    .prepare(
      `SELECT * FROM articles
       WHERE pub_ms >= ?
       ORDER BY pub_ms DESC
       LIMIT 1500`
    )
    .all(cutoffMs) as Record<string, unknown>[];

  const q = params.query?.trim().toLowerCase() || '';
  const eventType = params.eventType?.trim().toLowerCase() || '';

  const matched: StoredArticleRecord[] = [];
  for (const row of rows) {
    const art = rowToArticle(row);
    if (params.region && params.region !== 'all' && !art.regions.includes(params.region)) continue;
    if (params.scope && art.scope !== params.scope) continue;
    if (params.language && art.language !== params.language) continue;
    if (params.topic && !art.topics.includes(params.topic)) continue;
    if (eventType && (art.entities?.event_type || '').toLowerCase() !== eventType) continue;
    if (q) {
      const hay = [
        art.title,
        art.titleEn || '',
        art.summary,
        art.fullText || '',
        art.source,
        art.entities?.project || '',
        art.entities?.developer || '',
        art.entities?.agency || '',
        art.entities?.country || '',
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) continue;
    }
    matched.push(art);
    if (matched.length >= limit) break;
  }
  return matched;
}

export function getArticleDetailFromDb(idOrUrl: string): {
  article: StoredArticleRecord;
  clusterSiblings: StoredArticleRecord[];
} | null {
  const db = getHubDb();
  const row = db
    .prepare('SELECT * FROM articles WHERE id = ? OR canonical_url = ? OR original_url = ? LIMIT 1')
    .get(idOrUrl, idOrUrl, idOrUrl) as Record<string, unknown> | undefined;
  if (!row) return null;
  const article = rowToArticle(row);
  let clusterSiblings: StoredArticleRecord[] = [];
  if (article.clusterId) {
    const sibRows = db
      .prepare('SELECT * FROM articles WHERE cluster_id = ? AND id != ? ORDER BY pub_ms DESC')
      .all(article.clusterId, article.id) as Record<string, unknown>[];
    clusterSiblings = sibRows.map(rowToArticle);
  }
  return { article, clusterSiblings };
}

export function listClustersFromDb(params: {
  region?: FeedCategory;
  days?: number;
  minSources?: number;
  limit?: number;
}): {
  clusterId: string;
  canonicalTitle: string;
  canonicalTitleEn: string | null;
  articleCount: number;
  languages: string[];
  lastPubDate: string;
  articles: {
    id: string;
    title: string;
    titleEn: string | null;
    source: string;
    language: string;
    canonicalUrl: string;
    pubDate: string;
    topics: TopicTag[];
    entities: ArticleEntities | null;
  }[];
}[] {
  const db = getHubDb();
  const days = Math.max(1, Math.min(90, params.days ?? 7));
  const cutoffMs = Date.now() - days * 24 * 60 * 60 * 1000;
  const minSources = Math.max(1, params.minSources ?? 1);
  const limit = Math.max(1, Math.min(100, params.limit ?? 30));

  const rows = db
    .prepare(
      `SELECT * FROM articles
       WHERE pub_ms >= ?
       ORDER BY pub_ms DESC`
    )
    .all(cutoffMs) as Record<string, unknown>[];

  const groups = new Map<string, StoredArticleRecord[]>();
  for (const row of rows) {
    const art = rowToArticle(row);
    if (params.region && params.region !== 'all' && !art.regions.includes(params.region)) continue;
    const cid = art.clusterId || art.id;
    const list = groups.get(cid);
    if (list) list.push(art);
    else groups.set(cid, [art]);
  }

  const out = Array.from(groups.entries())
    .map(([clusterId, items]) => {
      items.sort((a, b) => b.sourcePriority - a.sourcePriority || b.pubMs - a.pubMs);
      const primary = items[0];
      return {
        clusterId,
        canonicalTitle: primary.title,
        canonicalTitleEn: primary.titleEn || items.find((i) => i.titleEn)?.titleEn || null,
        articleCount: items.length,
        languages: Array.from(new Set(items.map((i) => i.language))),
        lastPubDate: new Date(Math.max(...items.map((i) => i.pubMs))).toISOString(),
        lastPubMs: Math.max(...items.map((i) => i.pubMs)),
        articles: items.map((i) => ({
          id: i.id,
          title: i.title,
          titleEn: i.titleEn,
          source: i.source,
          language: i.language,
          canonicalUrl: i.canonicalUrl,
          pubDate: i.pubDate,
          topics: i.topics,
          entities: i.entities,
        })),
      };
    })
    .filter((c) => c.articleCount >= minSources)
    .sort((a, b) => b.articleCount - a.articleCount || b.lastPubMs - a.lastPubMs)
    .slice(0, limit)
    .map(({ lastPubMs: _m, ...rest }) => rest);

  return out;
}

export function saveDigestToDb(digest: DigestRecord): void {
  const db = getHubDb();
  db.prepare(
    `INSERT INTO digests (digest_date, generated_at, article_count, cluster_count, markdown, payload_json)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(digest_date) DO UPDATE SET
       generated_at = excluded.generated_at,
       article_count = excluded.article_count,
       cluster_count = excluded.cluster_count,
       markdown = excluded.markdown,
       payload_json = excluded.payload_json`
  ).run(
    digest.digestDate,
    digest.generatedAt,
    digest.articleCount,
    digest.clusterCount,
    digest.markdown,
    JSON.stringify(digest.payload)
  );
}

export function getDigestFromDb(digestDate?: string): DigestRecord | null {
  const db = getHubDb();
  const row = digestDate
    ? (db.prepare('SELECT * FROM digests WHERE digest_date = ?').get(digestDate) as
        | Record<string, unknown>
        | undefined)
    : (db.prepare('SELECT * FROM digests ORDER BY digest_date DESC LIMIT 1').get() as
        | Record<string, unknown>
        | undefined);
  if (!row) return null;
  return {
    digestDate: String(row.digest_date),
    generatedAt: String(row.generated_at),
    articleCount: Number(row.article_count),
    clusterCount: Number(row.cluster_count),
    markdown: String(row.markdown),
    payload: safeJsonParse<unknown>(row.payload_json, null),
  };
}

export interface StoredWorkbookSyncRecord {
  workbook: SyncedWorkbookSnapshot;
  meta: WorkbookSyncMetadata;
}

export function getSyncedWorkbookRecord(): StoredWorkbookSyncRecord | null {
  const db = getHubDb();
  const row = db
    .prepare('SELECT * FROM sheet_sync_state WHERE id = ?')
    .get('active') as Record<string, unknown> | undefined;
  if (!row) return null;
  const workbook = safeJsonParse<SyncedWorkbookSnapshot | null>(row.workbook_json, null);
  if (!workbook || !Array.isArray(workbook.categories)) {
    return null;
  }
  return {
    workbook,
    meta: {
      isCustomSynced: true,
      syncedAt: typeof row.synced_at === 'string' ? row.synced_at : null,
      spreadsheetId: typeof row.spreadsheet_id === 'string' ? row.spreadsheet_id : null,
      spreadsheetUrl: typeof row.spreadsheet_url === 'string' ? row.spreadsheet_url : null,
      syncedByEmail: typeof row.synced_by_email === 'string' ? row.synced_by_email : null,
    },
  };
}

export function saveSyncedWorkbookRecord(input: {
  spreadsheetId?: string | null;
  spreadsheetUrl?: string | null;
  workbook: SyncedWorkbookSnapshot;
  syncedByEmail?: string | null;
}): StoredWorkbookSyncRecord {
  const db = getHubDb();
  const syncedAt = new Date().toISOString();
  db.prepare(
    `INSERT INTO sheet_sync_state (id, spreadsheet_id, spreadsheet_url, workbook_json, synced_at, synced_by_email)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       spreadsheet_id = excluded.spreadsheet_id,
       spreadsheet_url = excluded.spreadsheet_url,
       workbook_json = excluded.workbook_json,
       synced_at = excluded.synced_at,
       synced_by_email = excluded.synced_by_email`
  ).run(
    'active',
    input.spreadsheetId || null,
    input.spreadsheetUrl || null,
    JSON.stringify(input.workbook),
    syncedAt,
    input.syncedByEmail || null
  );
  return {
    workbook: input.workbook,
    meta: {
      isCustomSynced: true,
      syncedAt,
      spreadsheetId: input.spreadsheetId || null,
      spreadsheetUrl: input.spreadsheetUrl || null,
      syncedByEmail: input.syncedByEmail || null,
    },
  };
}

export function clearSyncedWorkbookRecord(): void {
  const db = getHubDb();
  db.prepare('DELETE FROM sheet_sync_state WHERE id = ?').run('active');
}

