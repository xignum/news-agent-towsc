import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  EVENT_TYPES,
  type ArticleScope,
  type FeedCategory,
  type TopicTag,
} from './src/types.ts';
import {
  getAllFeedHealth,
  getArticleDetailFromDb,
  getDigestFromDb,
  listClustersFromDb,
  searchArticlesInDb,
} from './hubDb.ts';
import { generateDailyDigest } from './hubIngest.ts';

export function createHubMcpServer(): McpServer {
  const server = new McpServer({
    name: 'towsc-offshore-wind-hub',
    version: '1.0.0',
  });

  server.registerTool(
    'search_articles',
    {
      title: 'Search Offshore Wind Articles',
      description:
        'Search persisted offshore wind and Taiwan energy-system articles by keyword, region, scope, topic, language, entity event_type, and time window.',
      inputSchema: {
        query: z.string().optional().describe('Keyword query matched against title, English translation, summary, full text, and entities'),
        region: z
          .enum(['taiwan', 'japan', 'korea', 'global', 'all'])
          .optional()
          .describe('Market focus filter'),
        scope: z
          .enum(['offshore_wind', 'energy_system', 'other_renewable'])
          .optional()
          .describe('Domain scope filter (offshore_wind, energy_system, or other_renewable)'),
        topic: z
          .enum([
            'Wind Farm Update',
            'Project Risk & Exits',
            'Government & Policy',
            'Tenders & Permitting',
            'Supply Chain & Contracts',
            'Vessel & Maritime',
            'Finance & CPPA',
            'Floating Wind',
            'Grid & Storage',
            'Power Market & Grid',
            'Energy Mix & Policy',
          ])
          .optional(),
        language: z.enum(['en', 'zh', 'ja', 'ko']).optional(),
        event_type: z
          .string()
          .optional()
          .describe(`Orthogonal event_type such as ${EVENT_TYPES.join(', ')}`),
        days: z.number().int().min(1).max(365).optional().describe('Lookback window in days (default 14)'),
        limit: z.number().int().min(1).max(100).optional().describe('Max results to return (default 25)'),
      },
    },
    async (args) => {
      const results = searchArticlesInDb({
        query: args.query,
        region: args.region as FeedCategory | undefined,
        scope: args.scope as ArticleScope | undefined,
        topic: args.topic as TopicTag | undefined,
        language: args.language,
        eventType: args.event_type,
        days: args.days,
        limit: args.limit,
      });

      const payload = results.map((a) => ({
        id: a.id,
        canonicalUrl: a.canonicalUrl,
        title: a.title,
        titleEn: a.titleEn,
        source: a.source,
        language: a.language,
        scope: a.scope,
        pubDate: a.pubDate,
        firstSeenAt: a.firstSeenAt,
        clusterId: a.clusterId,
        topics: a.topics,
        entities: a.entities,
        contentStatus: a.contentStatus,
        summary: a.summary,
        regions: a.regions,
      }));

      return {
        content: [{ type: 'text', text: JSON.stringify({ count: payload.length, articles: payload }, null, 2) }],
      };
    }
  );

  server.registerTool(
    'get_article',
    {
      title: 'Get Full Article Details',
      description:
        'Retrieve full persisted article text, structured entity extraction, raw payload metadata, and sibling articles in the same cross-language event cluster.',
      inputSchema: {
        idOrUrl: z.string().min(1).describe('Deterministic article ID (art_...) or canonical/original URL'),
      },
    },
    async ({ idOrUrl }) => {
      const detail = getArticleDetailFromDb(idOrUrl);
      if (!detail) {
        return {
          isError: true,
          content: [{ type: 'text', text: `Article not found for identifier: ${idOrUrl}` }],
        };
      }
      const { article, clusterSiblings } = detail;
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                article: {
                  id: article.id,
                  canonicalUrl: article.canonicalUrl,
                  originalUrl: article.originalUrl,
                  title: article.title,
                  titleEn: article.titleEn,
                  source: article.source,
                  language: article.language,
                  scope: article.scope,
                  pubDate: article.pubDate,
                  firstSeenAt: article.firstSeenAt,
                  fetchedAt: article.fetchedAt,
                  clusterId: article.clusterId,
                  topics: article.topics,
                  entities: article.entities,
                  contentStatus: article.contentStatus,
                  summary: article.summary,
                  fullText: article.fullText,
                  regions: article.regions,
                },
                clusterSiblings: clusterSiblings.map((s) => ({
                  id: s.id,
                  title: s.title,
                  titleEn: s.titleEn,
                  source: s.source,
                  language: s.language,
                  canonicalUrl: s.canonicalUrl,
                  pubDate: s.pubDate,
                })),
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  server.registerTool(
    'list_clusters',
    {
      title: 'List Cross-Language Story Clusters',
      description:
        'List event clusters combining multi-language (EN/ZH/JA/KO) coverage of the same offshore wind story.',
      inputSchema: {
        region: z.enum(['taiwan', 'japan', 'korea', 'global', 'all']).optional(),
        days: z.number().int().min(1).max(90).optional().describe('Lookback window in days (default 7)'),
        minSources: z.number().int().min(1).max(20).optional().describe('Minimum articles per cluster (default 1)'),
        limit: z.number().int().min(1).max(100).optional().describe('Maximum clusters to return (default 30)'),
      },
    },
    async (args) => {
      const clusters = listClustersFromDb({
        region: args.region as FeedCategory | undefined,
        days: args.days,
        minSources: args.minSources,
        limit: args.limit,
      });
      return {
        content: [{ type: 'text', text: JSON.stringify({ count: clusters.length, clusters }, null, 2) }],
      };
    }
  );

  server.registerTool(
    'get_daily_digest',
    {
      title: 'Get Daily Intelligence Digest',
      description: 'Return the generated daily digest markdown and top cluster summary for a given YYYY-MM-DD date (defaults to latest).',
      inputSchema: {
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
      },
    },
    async ({ date }) => {
      let digest = getDigestFromDb(date);
      if (!digest) {
        await generateDailyDigest(date);
        digest = getDigestFromDb(date);
      }
      if (!digest) {
        return {
          content: [{ type: 'text', text: 'No digest available yet.' }],
        };
      }
      return {
        content: [{ type: 'text', text: digest.markdown }],
      };
    }
  );

  server.registerTool(
    'get_feed_health',
    {
      title: 'Get Feed Health Status',
      description: 'Inspect per-feed ingestion health, consecutive failure counts, ETag/Last-Modified status, and item yields.',
      inputSchema: {
        onlyFailing: z.boolean().optional().describe('Return only feeds currently experiencing failures'),
      },
    },
    async ({ onlyFailing }) => {
      const feeds = getAllFeedHealth();
      const filtered = onlyFailing ? feeds.filter((f) => f.consecutiveFailures > 0) : feeds;
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                totalTracked: feeds.length,
                failingCount: feeds.filter((f) => f.consecutiveFailures > 0).length,
                feeds: filtered,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  return server;
}
