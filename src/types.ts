export type TopicTag =
  | 'Wind Farm Update'
  | 'Government & Policy'
  | 'Tenders & Permitting'
  | 'Supply Chain & Contracts'
  | 'Finance & CPPA'
  | 'Floating Wind'
  | 'Grid & Storage'
  | 'Non-Wind';

export const TOPIC_TAGS: TopicTag[] = [
  'Wind Farm Update',
  'Government & Policy',
  'Tenders & Permitting',
  'Supply Chain & Contracts',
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

export interface RelatedSource {
  id: string;
  title: string;
  source: string;
  link: string;
  pubDate?: string;
}

export interface Article {
  id: string;
  title: string;
  source: string;
  summary: string;
  link: string;
  pubDate?: string;
  language?: 'en' | 'zh' | 'ja' | 'ko';
  topics: TopicTag[];
  features?: ArticleFeature[];
  sourcePriority?: number;
  relatedSources?: RelatedSource[];
}

export type FeedCategory = 'taiwan' | 'japan' | 'korea' | 'global' | 'all';

export interface ArticlesResponse {
  category: FeedCategory;
  categoryName: string;
  articles: Article[];
  failedFeedCount: number;
  totalFeeds: number;
  lastUpdated: string;
}
