export type TopicTag =
  | 'Wind Farm Update'
  | 'Project Risk & Exits'
  | 'Safety & Incidents'
  | 'Security, Legal & Trade'
  | 'Government & Policy'
  | 'Tenders & Permitting'
  | 'Supply Chain & Contracts'
  | 'Decommissioning & Circularity'
  | 'Vessel & Maritime'
  | 'Environment & Ecology'
  | 'Finance & CPPA'
  | 'Floating Wind'
  | 'Grid & Storage'
  | 'Power Market & Grid'
  | 'Energy Mix & Policy';

export const TOPIC_TAGS: TopicTag[] = [
  'Wind Farm Update',
  'Project Risk & Exits',
  'Safety & Incidents',
  'Security, Legal & Trade',
  'Government & Policy',
  'Tenders & Permitting',
  'Supply Chain & Contracts',
  'Decommissioning & Circularity',
  'Vessel & Maritime',
  'Environment & Ecology',
  'Finance & CPPA',
  'Floating Wind',
  'Grid & Storage',
  'Power Market & Grid',
  'Energy Mix & Policy',
];

export type ArticleScope = 'offshore_wind' | 'energy_system' | 'other_renewable';

export const ARTICLE_SCOPES: readonly ArticleScope[] = [
  'offshore_wind',
  'energy_system',
  'other_renewable',
] as const;

export const EVENT_TYPES = [
  'award',
  'termination',
  'delay',
  'financing',
  'divestment',
  'corporate_ma',
  'commissioning',
  'decommissioning',
  'incident',
  'security_incident',
  'legal_dispute',
  'fisheries_dispute',
  'outage',
  'policy_ruling',
  'rate_review',
  'restart',
  'demand_forecast',
  'cppa_deal',
  'supply_chain_contract',
  'maritime_vessel',
  'other',
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface ArticleFeature {
  key: string;
  label: string;
  kind: 'entity' | 'topic' | 'source';
}

export type ContentStatus = 'full' | 'paywalled_snippet' | 'snippet_only';

export interface ArticleEntities {
  project: string | null;
  developer: string | null;
  agency: string | null;
  country: string | null;
  event_type: EventType | string;
  confidence: number;
}

export interface RelatedSource {
  id: string;
  title: string;
  titleEn?: string;
  source: string;
  link: string;
  pubDate?: string;
  language?: 'en' | 'zh' | 'ja' | 'ko';
}

export interface Article {
  id: string;
  title: string;
  titleEn?: string;
  source: string;
  summary: string;
  link: string;
  canonicalUrl?: string;
  pubDate?: string;
  language?: 'en' | 'zh' | 'ja' | 'ko';
  scope?: ArticleScope;
  topics: TopicTag[];
  features?: ArticleFeature[];
  sourcePriority?: number;
  clusterId?: string;
  contentStatus?: ContentStatus;
  entities?: ArticleEntities;
  relatedSources?: RelatedSource[];
}

export type FeedCategory = 'taiwan' | 'china' | 'japan' | 'korea' | 'apac' | 'global' | 'all';

export type FeedSortMode = 'top' | 'latest' | 'older';

export type ArticleTimeFilter = '24h' | '3d' | '7d';

export type OlderTimeFilter = '8-14d' | '14d';

export interface FailedFeedBreakdownGroup {
  reason: string;
  count: number;
}

export interface ArticlesResponse {
  category: FeedCategory;
  categoryName: string;
  days?: number;
  articles: Article[];
  failedFeedCount: number;
  failedFeedsBreakdown?: FailedFeedBreakdownGroup[];
  totalFeeds: number;
  lastUpdated: string;
}

export interface FeedSourceRow {
  category: string;
  website: string;
  links: string;
  description: string;
  kind: 'feed' | 'indexed_portal';
}

export interface WorkbookSourceRow {
  index: number;
  subIndex: number;
  subcategory: string;
  source: string;
  link: string;
  tracking: string;
  notes: string;
}

export interface WorkbookCategoryTab {
  catNum: number;
  tabTitle: string;
  enTitle: string;
  zhTitle: string;
  rows: WorkbookSourceRow[];
}

export interface WorkbookKeywordRow {
  index: number;
  subIndex: number;
  subcategory: string;
  ruleName: string;
  target: string;
  status: string;
  keywords: string;
}

export interface WorkbookSyncMetadata {
  isCustomSynced: boolean;
  syncedAt: string | null;
  spreadsheetId: string | null;
  spreadsheetUrl: string | null;
  syncedByEmail: string | null;
}

export interface SyncedWorkbookSnapshot {
  categories: WorkbookCategoryTab[];
  keywords: WorkbookKeywordRow[];
  keywordTabTitle: string;
}

export interface SourcesResponse {
  sources: FeedSourceRow[];
  totalFeeds: number;
  totalPortals: number;
  workbook?: SyncedWorkbookSnapshot;
  syncMeta?: WorkbookSyncMetadata;
}

