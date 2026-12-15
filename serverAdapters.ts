import { FOURTEEN_DAYS_MS, decodeHtmlEntities } from './serverTextUtils.ts';
import { safeFetchPublic } from './hubSecurity.ts';

export interface ParsedFeedItem {
  guid?: string;
  title: string;
  link: string;
  pubDate?: string;
  contentSnippet?: string;
  content?: string;
  categories?: string[];
  raw?: unknown;
}

export interface ParsedFeedPayload {
  title: string;
  items: ParsedFeedItem[];
  etag?: string;
  lastModified?: string;
  notModified?: boolean;
}

type DateFormatMode = 'iso' | 'roc_ymd' | 'compact_yyyymmdd' | 'slash_ymd' | 'dot_ymd';

interface HtmlRegexAdapterConfig {
  id: string;
  kind: 'html_regex';
  feedTitle: string;
  urlPattern: RegExp;
  itemRegex: RegExp;
  maxItems?: number;
  dateFormat: DateFormatMode;
  extract: (match: RegExpExecArray, sourceUrl: string) => {
    guid: string;
    title: string;
    link: string;
    dateRaw: string;
    snippet?: string;
    categories?: string[];
  } | null;
  defaultSnippet?: string;
  defaultCategories?: string[];
  enrichRecentTeaser?: {
    regex: RegExp;
    gatedRegex?: RegExp;
    gatedSuffix?: string;
  };
}

interface JsonLdAdapterConfig {
  id: string;
  kind: 'jsonld_itemlist';
  feedTitle: string;
  urlPattern: RegExp;
  normalizeItemUrl?: (url: string) => string;
  defaultSnippet: string;
  defaultCategories: string[];
}

export type SiteAdapterConfig = HtmlRegexAdapterConfig | JsonLdAdapterConfig;

const DEFAULT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7',
};

const teaserCache = new Map<string, { snippet: string; section?: string; cachedAt: number }>();
const TEASER_TTL_MS = 30 * 60 * 1000;

function parseConfiguredDate(raw: string, mode: DateFormatMode, now: number): number {
  let ms = NaN;
  if (mode === 'compact_yyyymmdd' && /^\d{8}$/.test(raw)) {
    ms = Date.parse(`${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}T09:00:00+08:00`);
  } else if (mode === 'roc_ymd') {
    const parts = raw.split('-');
    if (parts.length === 3) {
      const yyyy = Number(parts[0]) + 1911;
      ms = Date.parse(`${yyyy}-${parts[1]}-${parts[2]}T09:00:00+08:00`);
    }
  } else if (mode === 'slash_ymd') {
    ms = Date.parse(`${raw.replace(/\//g, '-')}T09:00:00+08:00`);
  } else if (mode === 'dot_ymd') {
    ms = Date.parse(raw.replace(/\./g, '').trim());
    if (!isNaN(ms)) ms += 9 * 3600 * 1000;
  } else {
    ms = Date.parse(`${raw}T09:00:00+08:00`);
    if (isNaN(ms)) ms = Date.parse(raw);
  }
  return isNaN(ms) ? now : Math.min(now, ms);
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchTeaser(articleUrl: string, config: NonNullable<HtmlRegexAdapterConfig['enrichRecentTeaser']>) {
  const cached = teaserCache.get(articleUrl);
  if (cached && Date.now() - cached.cachedAt < TEASER_TTL_MS) {
    return { snippet: cached.snippet, section: cached.section };
  }
  try {
    const res = await safeFetchPublic(articleUrl, { headers: DEFAULT_HEADERS, timeoutMs: 30000 });
    if (res.status < 200 || res.status >= 300) return { snippet: '' };
    const html = res.text;
    const secMatch = html.match(/20\d{2}\.\d{2}\.\d{2}\s*-\s*([^\s<]+)/);
    const section = secMatch?.[1]?.trim();

    const editMatch = html.match(config.regex);
    const editHtml = editMatch ? editMatch[1] : '';
    const paras = [...editHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => ({
        isEm: /^\s*<(em|i)\b/i.test(m[1]),
        text: stripTags(m[1]),
      }))
      .filter((p) => p.text.length > 20 && !p.isEm && !/^圖片來源/.test(p.text));

    const isGated = config.gatedRegex ? config.gatedRegex.test(html) : false;
    let snippet = paras[0]?.text || '';
    if (snippet && isGated && config.gatedSuffix) {
      snippet = `${snippet}${config.gatedSuffix}`;
    }
    if (teaserCache.size >= 300) {
      const oldest = teaserCache.keys().next().value;
      if (oldest) teaserCache.delete(oldest);
    }
    teaserCache.set(articleUrl, { snippet, section, cachedAt: Date.now() });
    return { snippet, section };
  } catch {
    return { snippet: '' };
  }
}

export const SITE_ADAPTERS: SiteAdapterConfig[] = [
  {
    id: 'windtaiwan',
    kind: 'html_regex',
    feedTitle: 'WindTAIWAN',
    urlPattern: /^https:\/\/(?:www\.)?windtaiwan\.com\/Article\.aspx/i,
    itemRegex: /<a href="(ArticleView\.aspx\?ID=(ART\d+))">[\s\S]*?<div class="date">(\d{8})<\/div>[\s\S]*?<div class="title">([\s\S]*?)<\/div>/g,
    dateFormat: 'compact_yyyymmdd',
    extract: (m) => ({
      guid: `windtaiwan-${m[2]}`,
      link: `https://windtaiwan.com/${m[1]}`,
      dateRaw: m[3],
      title: stripTags(m[4]),
    }),
    enrichRecentTeaser: {
      regex: /<div class="edit">([\s\S]*?)<\/div>/i,
      gatedRegex: /trigger-login="1"/i,
      gatedSuffix: '（WindTAIWAN 會員全文）',
    },
  },
  {
    id: 'ea01_moea',
    kind: 'html_regex',
    feedTitle: '風力發電單一服務窗口',
    urlPattern: /^https:\/\/ea01\.moeaea\.gov\.tw\/d0107\/News/i,
    itemRegex: /<a\s+href="(\/d0107\/NewsDetail\/[^"]+)"[^>]*title="([^"]*)"[^>]*>\s*<span>(\d{4}-\d{2}-\d{2})<\/span>/gi,
    dateFormat: 'iso',
    extract: (m) => ({
      guid: `ea01-${m[1]}`,
      link: `https://ea01.moeaea.gov.tw${m[1]}`,
      title: stripTags(m[2]),
      dateRaw: m[3],
    }),
    defaultSnippet: '經濟部能源署「風力發電單一服務窗口」最新公告與政策資訊。',
    defaultCategories: ['Policies'],
  },
  {
    id: 'moeaea_archive',
    kind: 'html_regex',
    feedTitle: '經濟部能源署',
    urlPattern: /^https:\/\/(?:www\.)?moeaea\.gov\.tw\/ECW\/populace\/news\/News\.aspx/i,
    itemRegex: /<a[^>]+href="(?:\.\.\/\.\.\/populace\/news\/)?(News\.aspx\?kind=1&(?:amp;)?menu_id=41&(?:amp;)?news_id=\d+)"[^>]*>([\s\S]*?)<\/a>\s*<span[^>]*>\((\d{2,3})-(\d{2})-(\d{2})\)<\/span>/gi,
    dateFormat: 'roc_ymd',
    extract: (m) => {
      const rel = m[1].replace(/&amp;/g, '&');
      return {
        guid: `moeaea-${rel}`,
        link: `https://www.moeaea.gov.tw/ECW/populace/news/${rel}`,
        title: stripTags(m[2]),
        dateRaw: `${m[3]}-${m[4]}-${m[5]}`,
      };
    },
    defaultSnippet: '經濟部能源署新聞稿與再生能源政策動態。',
    defaultCategories: ['Policies'],
  },
  {
    id: 'storm_media',
    kind: 'jsonld_itemlist',
    feedTitle: '風傳媒',
    urlPattern: /^https:\/\/(?:www\.)?storm\.mg\/keyword\//i,
    normalizeItemUrl: (url) => url.replace('storm.mg//article/', 'storm.mg/article/'),
    defaultSnippet: '風傳媒離岸風電專區報導。',
    defaultCategories: ['Wind Farm Update'],
  },
  {
    id: 'energy_omni',
    kind: 'html_regex',
    feedTitle: 'EnergyOMNI 全能源',
    urlPattern: /^https:\/\/(?:www\.)?energy-omni\.com\/(?:en\/)?news\/categories/i,
    itemRegex: /<a\s+href="(https:\/\/www\.energy-omni\.com\/(?:en\/)?news\/article\/[^"]+)">([\s\S]*?)<\/a>/gi,
    dateFormat: 'dot_ymd',
    extract: (m) => {
      const body = m[2];
      const dateMatch = body.match(/<span class="date[^"]*">([^<]+)<\/span>/i);
      const titleMatch = body.match(/<span class="itemTitle[^"]*">([\s\S]*?)<\/span>/i);
      if (!dateMatch || !titleMatch) return null;
      const contentMatch = body.match(/<span class="content[^"]*">([\s\S]*?)<\/span>/i);
      return {
        guid: m[1],
        link: m[1],
        dateRaw: dateMatch[1],
        title: stripTags(titleMatch[1]),
        snippet: contentMatch ? stripTags(contentMatch[1]) : '',
      };
    },
  },
  {
    id: 'poxa_energy',
    kind: 'html_regex',
    feedTitle: 'POXA Energy',
    urlPattern: /^https:\/\/info\.poxa\.io\/?$/i,
    itemRegex: /<a\s+href="(\/report\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi,
    maxItems: 25,
    dateFormat: 'slash_ymd',
    extract: (m) => {
      const h2 = m[2].match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
      if (!h2) return null;
      const rawTitle = stripTags(h2[1]);
      const dateMatch = rawTitle.match(/^(\d{4}\/\d{2}\/\d{2})\s*/);
      if (!dateMatch) return null;
      const pMatch = m[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      const link = `https://info.poxa.io${m[1]}`;
      return {
        guid: link,
        link,
        title: rawTitle.slice(dateMatch[0].length).trim() || rawTitle,
        dateRaw: dateMatch[1],
        snippet: pMatch ? stripTags(pMatch[1]) : '',
      };
    },
    defaultCategories: ['CPPA'],
  },
  {
    id: 'reccessary',
    kind: 'html_regex',
    feedTitle: 'Reccessary',
    urlPattern: /^https:\/\/(?:www\.)?reccessary\.com\/zh-tw\/news\/list\//i,
    itemRegex: /<a\s+href="(\/zh-tw\/news\/[^"]+)"\s+class="item"[^>]*>([\s\S]*?)<\/a>/gi,
    dateFormat: 'iso',
    extract: (m) => {
      const body = m[2];
      const dateMatch = body.match(/<i\s+class="date">(\d{4}-\d{2}-\d{2})<\/i>/i);
      const nameMatch = body.match(/<h3\s+class="name">([\s\S]*?)<\/h3>/i);
      if (!dateMatch || !nameMatch) return null;
      const sumMatch = body.match(/<div\s+class="summary">([\s\S]*?)<\/div>/i);
      const link = `https://www.reccessary.com${m[1]}`;
      return {
        guid: link,
        link,
        title: stripTags(nameMatch[1]),
        dateRaw: dateMatch[1],
        snippet: sumMatch ? stripTags(sumMatch[1]) : '',
      };
    },
    defaultCategories: ['CPPA'],
  },
  {
    id: 'trec_org',
    kind: 'html_regex',
    feedTitle: 'T-REC 憑證中心',
    urlPattern: /^https:\/\/(?:www\.)?trec\.org\.tw\/hot-news/i,
    itemRegex: /<a\s+href="(https?:\/\/www\.trec\.org\.tw\/(?:hot-news|activity)\/(\d{4}-\d{2}-\d{2})[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
    dateFormat: 'iso',
    extract: (m) => {
      const title = stripTags(m[3]);
      if (!title) return null;
      return {
        guid: m[1],
        link: m[1],
        title,
        dateRaw: m[2],
      };
    },
    defaultSnippet: '國家再生能源憑證中心（T-REC）最新消息與綠電憑證動態。',
    defaultCategories: ['CPPA'],
  },
];

export function findSiteAdapter(url: string): SiteAdapterConfig | undefined {
  return SITE_ADAPTERS.find((adapter) => adapter.urlPattern.test(url));
}

export async function fetchWithSiteAdapter(
  url: string,
  conditional: { etag?: string | null; lastModified?: string | null } = {}
): Promise<ParsedFeedPayload | null> {
  const adapter = findSiteAdapter(url);
  if (!adapter) return null;

  const headers: Record<string, string> = { ...DEFAULT_HEADERS };
  if (conditional.etag) headers['If-None-Match'] = conditional.etag;
  if (conditional.lastModified) headers['If-Modified-Since'] = conditional.lastModified;

  const res = await safeFetchPublic(url, { headers, timeoutMs: 30000 });
  const etag = res.headers.get('etag') || undefined;
  const lastModified = res.headers.get('last-modified') || undefined;

  if (res.status === 304) {
    return { title: adapter.feedTitle, items: [], etag, lastModified, notModified: true };
  }
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`HTTP ${res.status} from ${adapter.feedTitle}`);
  }

  if (adapter.kind === 'jsonld_itemlist') {
    const items: ParsedFeedItem[] = [];
    const seen = new Set<string>();
    const scripts = [
      ...res.text.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
    ];
    for (const s of scripts) {
      try {
        const parsed = JSON.parse(s[1]);
        const graph = Array.isArray(parsed?.['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of graph) {
          if (node?.['@type'] === 'ItemList' && Array.isArray(node.itemListElement)) {
            for (const el of node.itemListElement) {
              const art = el?.item;
              if (!art?.headline || !art?.url) continue;
              const cleanUrl = adapter.normalizeItemUrl
                ? adapter.normalizeItemUrl(String(art.url))
                : String(art.url);
              if (seen.has(cleanUrl)) continue;
              seen.add(cleanUrl);
              items.push({
                guid: cleanUrl,
                title: decodeHtmlEntities(String(art.headline)).trim(),
                link: cleanUrl,
                pubDate: art.datePublished || undefined,
                contentSnippet: adapter.defaultSnippet,
                categories: adapter.defaultCategories,
                raw: art,
              });
            }
          }
        }
      } catch {
        // Ignore unrelated schema blocks
      }
    }
    return { title: adapter.feedTitle, items, etag, lastModified };
  }

  const now = Date.now();
  const seenLinks = new Set<string>();
  const matches = [...res.text.matchAll(adapter.itemRegex)];
  const sliced = adapter.maxItems ? matches.slice(0, adapter.maxItems) : matches;

  const intermediate: {
    guid: string;
    title: string;
    link: string;
    pubMs: number;
    snippet: string;
    categories: string[];
  }[] = [];

  for (const m of sliced) {
    const extracted = adapter.extract(m, url);
    if (!extracted || !extracted.title || !extracted.link) continue;
    if (seenLinks.has(extracted.link)) continue;
    seenLinks.add(extracted.link);
    const pubMs = parseConfiguredDate(extracted.dateRaw, adapter.dateFormat, now);
    intermediate.push({
      guid: extracted.guid,
      title: extracted.title,
      link: extracted.link,
      pubMs,
      snippet: extracted.snippet ?? adapter.defaultSnippet ?? '',
      categories: extracted.categories ?? adapter.defaultCategories ?? [],
    });
  }

  if (adapter.enrichRecentTeaser) {
    const teaserCfg = adapter.enrichRecentTeaser;
    const recent = intermediate.filter((item) => now - item.pubMs <= FOURTEEN_DAYS_MS);
    await Promise.all(
      recent.map(async (item) => {
        const teaser = await fetchTeaser(item.link, teaserCfg);
        if (teaser.snippet) item.snippet = teaser.snippet;
        if (teaser.section) item.categories = [teaser.section];
      })
    );
  }

  return {
    title: adapter.feedTitle,
    etag,
    lastModified,
    items: intermediate.map((item) => ({
      guid: item.guid,
      title: item.title,
      link: item.link,
      pubDate: new Date(item.pubMs).toUTCString(),
      contentSnippet: item.snippet,
      categories: item.categories,
      raw: item,
    })),
  };
}
