export type TopicTag =
  | 'Wind Farm Update'
  | 'Government & Policy'
  | 'Tenders & Permitting'
  | 'Supply Chain & Contracts'
  | 'Vessel & Maritime'
  | 'Finance & CPPA'
  | 'Floating Wind'
  | 'Grid & Storage'
  | 'Non-Wind';

export const TOPIC_TAGS: TopicTag[] = [
  'Wind Farm Update',
  'Government & Policy',
  'Tenders & Permitting',
  'Supply Chain & Contracts',
  'Vessel & Maritime',
  'Finance & CPPA',
  'Floating Wind',
  'Grid & Storage',
  'Non-Wind',
];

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
  event_type: string;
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
  topics: TopicTag[];
  features?: ArticleFeature[];
  sourcePriority?: number;
  clusterId?: string;
  contentStatus?: ContentStatus;
  entities?: ArticleEntities;
  relatedSources?: RelatedSource[];
}

export type FeedCategory = 'taiwan' | 'japan' | 'korea' | 'global' | 'all';

export type FeedSortMode = 'top' | 'latest' | 'older';

export interface ArticlesResponse {
  category: FeedCategory;
  categoryName: string;
  days?: 7 | 14;
  articles: Article[];
  failedFeedCount: number;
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

export interface SourcesResponse {
  sources: FeedSourceRow[];
  totalFeeds: number;
  totalPortals: number;
}

