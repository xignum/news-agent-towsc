import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cron from 'node-cron';
import Parser from 'rss-parser';
import type { ArticleScope, FeedCategory } from './src/types.ts';
import {
  DEDICATED_WIND_FEED_URL,
  FOURTEEN_DAYS_MS,
  JUNK_TITLES,
  cleanSource,
  cleanSummary,
  classifyArticleTopics,
  detectLanguage,
  determineArticleScope,
  evaluateTaiwanEnergySystemGate,
  evaluateWindGate,
  extractArticleFeatures,
  extractCoreHeadline,
  getSourcePriority,
  isOnshoreOnlyArticle,
  normalizeFeedSourceName,
  scoreJapanRelevance,
  scoreKoreaRelevance,
  scoreTaiwanRelevance,
} from './serverTextUtils.ts';
import { fetchWithSiteAdapter, findSiteAdapter } from './serverAdapters.ts';
import {
  canonicalizeUrl,
  hashArticleId,
  resolveGoogleNewsUrl,
  safeFetchPublic,
} from './hubSecurity.ts';
import {
  getAllFeedHealth,
  getCachedResolvedUrl,
  getFeedHealthRecord,
  listClustersFromDb,
  saveCachedResolvedUrl,
  saveDigestToDb,
  searchArticlesInDb,
  upsertFeedHealth,
  upsertIngestedArticles,
  type UpsertArticleInput,
} from './hubDb.ts';
import {
  embedAndClusterPendingArticles,
  enrichPendingArticlesWithGemini,
  runFullTextExtractionBatch,
} from './hubEnrich.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function googleNewsRss(
  query: string,
  locale: 'en' | 'en-GB' | 'zh-TW' | 'ja' | 'ko'
): string {
  const encoded = encodeURIComponent(query);
  if (locale === 'en') {
    return `https://news.google.com/rss/search?q=${encoded}&hl=en-US&gl=US&ceid=US:en`;
  }
  if (locale === 'en-GB') {
    return `https://news.google.com/rss/search?q=${encoded}&hl=en-GB&gl=GB&ceid=GB:en`;
  }
  if (locale === 'ja') {
    return `https://news.google.com/rss/search?q=${encoded}&hl=ja&gl=JP&ceid=JP:ja`;
  }
  if (locale === 'ko') {
    return `https://news.google.com/rss/search?q=${encoded}&hl=ko&gl=KR&ceid=KR:ko`;
  }
  return `https://news.google.com/rss/search?q=${encoded}&hl=zh-TW&gl=TW&ceid=TW:zh-Hant`;
}

export const GLOBAL_FEEDS = [
  'https://www.offshorewind.biz/feed/',
  'https://services.rechargenews.com/api/feed/rss',
  'https://www.windpowermonthly.com/rss/news',
  'https://feeds.feedburner.com/WindpowerEngineering',
  'https://cleantechnica.com/category/clean-power/wind-energy/feed/',
  'https://www.gwec.net/gwec-news/rss.xml',
  'https://www.evwind.es/feed',
  'https://w3.windfair.net/wind-energy/news.rss',
  'https://www.energy-storage.news/feed/',
  'https://gcaptain.com/feed/',
  'https://splash247.com/feed/',
  'https://windeurope.org/feed/',
  'https://www.energyconnects.com/rss.xml',
  'https://www.oedigital.com/news/latest?format=feed',
  'https://www.offshore-mag.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22renewable-energy%22%7D',
  'https://www.offshore-technology.com/feed/',
  'https://www.power-technology.com/feed/',
  'https://www.nsenergybusiness.com/feed/',
  'https://www.cleanenergywire.org/rss.xml',
  'https://maritime-executive.com/articles.rss',
  'https://www.marinelink.com/news/rss',
  'https://www.shipuniverse.com/feed/',
  'https://www.seatrade-maritime.com/rss.xml',
  'https://asia.nikkei.com/rss/feed/nar',
  'https://www.ft.com/energy?format=rss',
  'https://about.bnef.com/feed/',
  'https://www.carbonbrief.org/feed/',
  'https://www.energymonitor.ai/feed/',
  'https://www.canarymedia.com/rss/',
  'https://heatmap.news/feeds/feed.rss',
  'https://www.utilitydive.com/feeds/news/',
  'https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D',
  'https://electrek.co/feed/',
  'https://windpowernl.com/feed/',
  'https://windtaiwan.com/Article.aspx?cate=ARC00005',
  'https://insideclimatenews.org/tags/offshore-wind/feed/',
  'https://www.powermag.com/feed/',
  'https://www.rtoinsider.com/feed/',
  'https://www.latitudemedia.com/feed/',
  'https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml',
  googleNewsRss('("offshore wind" OR "floating wind") when:7d', 'en'),
  googleNewsRss('"offshore wind" Europe', 'en-GB'),
  googleNewsRss(
    '("offshore wind" OR "floating wind") (auction OR tender OR CfD OR AR7 OR AR8 OR "Clean Industry Bonus" OR BOEM OR "Crown Estate" OR lease OR permitting) when:7d',
    'en'
  ),
  googleNewsRss(
    '("offshore wind" OR "wind turbine") ("Siemens Gamesa" OR Vestas OR "GE Vernova" OR Mingyang OR Goldwind OR Orsted OR Equinor OR RWE OR Iberdrola OR Vattenfall) when:7d',
    'en'
  ),
  googleNewsRss(
    '("offshore wind" OR "floating wind") (site:renews.biz OR site:windpowermonthly.com OR site:rechargenews.com OR site:4coffshore.com OR site:offshore-energy.biz OR site:theguardian.com OR site:renewableuk.com) when:7d',
    'en'
  ),
  googleNewsRss(
    '("offshore wind" OR "floating wind" OR "wind farm") (site:reuters.com OR site:bloomberg.com OR site:apnews.com OR site:intellinews.com OR site:enerdata.net OR site:woodmac.com OR site:rystadenergy.com OR site:spglobal.com OR site:argusmedia.com OR site:montelnews.com OR site:carbontrust.com OR site:pinsentmasons.com) when:7d',
    'en'
  ),
  googleNewsRss(
    '("offshore wind" OR "floating wind" OR "wind vessel") (site:energyglobal.com OR site:energyvoice.com OR site:current-news.co.uk OR site:euractiv.com OR site:rivieramm.com OR site:lloydslist.com OR site:tradewindsnews.com OR site:eenews.net) when:7d',
    'en'
  ),
];

export const TAIWAN_FEEDS = [
  'https://www.offshorewind.biz/feed/',
  'https://windtaiwan.com/Article.aspx?cate=ARC00000',
  'https://windtaiwan.com/Article.aspx?cate=ARC00001',
  'https://windtaiwan.com/Article.aspx?cate=ARC00002',
  'https://windtaiwan.com/Article.aspx?cate=ARC00004',
  'https://windtaiwan.com/Article.aspx?cate=ARC00005',
  'https://windtaiwan.com/Article.aspx?cate=FreeLancerArticl',
  'https://cdn.technews.tw/feed/',
  'https://technews.tw/category/%e8%83%bd%e6%ba%90%e7%a7%91%e6%8a%80/feed/',
  'https://feeds.feedburner.com/rsscna/finance',
  'https://feeds.feedburner.com/rsscna/technology',
  'https://feeds.feedburner.com/ettoday/finance',
  'https://tw.stock.yahoo.com/rss',
  'https://topics.amcham.com.tw/feed/',
  'https://www.taipeitimes.com/xml/index.rss',
  'https://news.pts.org.tw/xml/newsfeed.xml',
  'https://www.twreporter.org/a/rss2.xml',
  'https://money.udn.com/rssfeed/news/1001/5591',
  'https://udn.com/rssfeed/news/2/6644',
  'https://news.ltn.com.tw/rss/business.xml',
  'https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1',
  'https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3',
  'https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483',
  'https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094',
  'https://ea01.moeaea.gov.tw/d0107/News',
  'https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41',
  'https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB',
  'https://www.energy-omni.com/news/categories',
  'https://www.energy-omni.com/en/news/categories',
  'https://info.poxa.io/',
  'https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1',
  'https://www.reccessary.com/zh-tw/news/list/re-energy',
  'https://www.reccessary.com/zh-tw/news/list/green-policy',
  'https://www.trec.org.tw/hot-news',
  googleNewsRss(
    'Taiwan ("offshore wind" OR "wind farm" OR "wind power" OR "wind energy") when:7d',
    'en'
  ),
  googleNewsRss(
    '("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d',
    'en'
  ),
  googleNewsRss(
    'Taiwan ("floating wind" OR "wind turbine" OR "wind energy" OR "offshore wind" OR "wind farm") ("Focus Taiwan" OR "Taipei Times" OR Taipower OR MOEA OR Orsted OR Synera OR CIP OR Northland OR Yunneng OR Fengmiao OR site:taiwannews.com.tw OR site:focustaiwan.tw OR site:windtech-international.com OR site:energy-omni.com OR site:orsted.tw OR site:cip.dk OR site:sreglobal.com OR site:yunlin-offshore.com OR site:hailongoffshorewind.com OR site:tpc-offshorewind-p2.tw OR site:linkedin.com/company/synerarenewableenergy OR site:linkedin.com/company/skyborn-renewables OR site:linkedin.com/company/hai-long-offshore-wind-project) when:7d',
    'en'
  ),
  googleNewsRss(
    'Taiwan ("offshore wind" OR "wind farm" OR "green power" OR "renewable energy") (site:digitimes.com OR site:taiwanplus.com OR site:taiwantoday.tw OR site:english.cw.com.tw OR site:topics.amcham.com.tw) when:7d',
    'en'
  ),
  googleNewsRss('離岸風電 when:7d', 'zh-TW'),
  googleNewsRss(
    '(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(區塊開發 OR 3-3 OR 風電國產化 OR TOWIA OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署 OR 環境部環評) (離岸風電 OR 風力發電 OR 綠電) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 綠電轉供 OR 台智電 OR 小額綠電 OR 再生能源憑證 OR T-REC OR RE100 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電 OR 綠電) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 海廣 OR 海碩 OR 環洋 OR 台亞 OR 韋能 OR 富崴 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐 OR NKT) (風電 OR 風場 OR 離岸 OR 海底電纜) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 礙航公告 OR 航行安全 OR 嘉時航運 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場 OR 風電) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電交易) (site:ctee.com.tw OR site:udn.com OR site:money.udn.com OR site:ltn.com.tw OR site:technews.tw OR site:nownews.com OR site:storm.mg OR site:setn.com OR site:n.yam.com OR site:uanalyze.com.tw) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電交易 OR 風電) (site:chinatimes.com OR site:wantrich.chinatimes.com OR site:mirrormedia.mg OR site:ettoday.net OR site:tvbs.com.tw OR site:ftvnews.com.tw OR site:cnyes.com OR site:moneydj.com OR site:tw.stock.yahoo.com OR site:wealth.com.tw OR site:gvm.com.tw OR site:managertoday.com.tw OR site:inside.com.tw OR site:newsmarket.com.tw) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電轉供) (site:cna.com.tw OR site:news.pts.org.tw OR site:twreporter.org OR site:reccessary.com OR site:energy-omni.com OR site:poxa.io OR site:energytrend.com.tw OR site:e-info.org.tw OR site:cw.com.tw OR site:bnext.com.tw OR site:businesstoday.com.tw) when:7d',
    'zh-TW'
  ),
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電 OR 海底電纜 OR 礙航公告) (site:moeaea.gov.tw OR site:moenv.gov.tw OR site:motcmpb.gov.tw OR site:fa.gov.tw OR site:trec.org.tw OR site:pcc.gov.tw OR site:mops.twse.com.tw OR site:mtic.org.tw OR "政府電子採購網" OR "公開資訊觀測站" OR "國家再生能源憑證中心") when:7d',
    'zh-TW'
  ),
];

export const JAPAN_FEEDS = [
  'https://www.offshorewind.biz/feed/',
  'https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml',
  'https://xtech.nikkei.com/rss/xtech-ene.rdf',
  'https://www.japantimes.co.jp/feed/',
  'https://www3.nhk.or.jp/rss/news/cat0.xml',
  'https://windtaiwan.com/Article.aspx?cate=ARC00001',
  'https://windtaiwan.com/Article.aspx?cate=ARC00005',
  googleNewsRss(
    'Japan ("offshore wind" OR "floating wind" OR "wind farm" OR "wind power") when:7d',
    'en'
  ),
  googleNewsRss(
    '(Akita OR Noshiro OR Yurihonjo OR Choshi OR Ishikari OR Goto OR Murakami OR Saikai OR Oga OR Happo OR Enoshima OR METI OR JERA OR TEPCO OR Renova OR Marubeni OR Mitsubishi) "offshore wind" when:7d',
    'en'
  ),
  googleNewsRss(
    '("offshore wind" OR "floating wind") (site:renewable-ei.org OR site:japantimes.co.jp OR site:asia.nikkei.com) when:7d',
    'en'
  ),
  googleNewsRss('洋上風力', 'ja'),
  googleNewsRss(
    '(洋上風力 OR 浮体式洋上風力 OR FLOWRA) (経産省 OR 公募 OR セントラル方式 OR 秋田 OR 長崎 OR 北海道 OR 千葉 OR 新潟 OR 青森 OR 北九州 OR JERA OR 東京電力 OR 三菱商事 OR 丸紅 OR 住友商事 OR レノバ OR ENEOS) when:7d',
    'ja'
  ),
  googleNewsRss(
    '(洋上風力 OR 浮体式洋上風力) (site:newswitch.jp OR site:nikkei.com OR site:denkishimbun.com OR site:kankyo-business.jp OR site:xtech.nikkei.com OR site:jwpa.jp OR site:nhk.or.jp) when:7d',
    'ja'
  ),
];

export const KOREA_FEEDS = [
  'https://www.koreawindintel.com/rss/',
  'https://www.offshorewind.biz/feed/',
  'https://www.electimes.com/rss/allArticle.xml',
  'https://www.energy-news.co.kr/rss/allArticle.xml',
  'https://www.todayenergy.kr/rss/allArticle.xml',
  'https://www.e2news.com/rss/allArticle.xml',
  'https://rss.mt.co.kr/mt_news.xml',
  'https://www.segye.com/Articles/RSSList/segye_recent.xml',
  'https://newstapa.org/rss',
  'https://www.yna.co.kr/rss/news.xml',
  'https://rss.etnews.com/Section901.xml',
  'https://www.hankyung.com/feed/all-news',
  'https://cdn.energydaily.co.kr/rss/gn_rss_allArticle.xml',
  'https://www.businesskorea.co.kr/rss/gns_allArticle.xml',
  'https://www.koreaherald.com/rss/newsAll',
  'https://windtaiwan.com/Article.aspx?cate=ARC00004',
  'https://windtaiwan.com/Article.aspx?cate=ARC00005',
  googleNewsRss(
    '("South Korea" OR Korea) ("offshore wind" OR "floating wind" OR "wind farm" OR "wind power") when:7d',
    'en'
  ),
  googleNewsRss(
    '(Sinan OR Shinan OR Anma OR Jeonnam OR Ulsan OR Boryeong OR Haeundae OR Bandibuli OR Firefly OR KEPCO OR Doosan OR Hanwha OR Equinor OR "CS Wind" OR MOTIE) ("offshore wind" OR wind) when:7d',
    'en'
  ),
  googleNewsRss(
    '("offshore wind" OR "floating wind") (site:businesskorea.co.kr OR site:koreaherald.com) when:7d',
    'en'
  ),
  googleNewsRss('해상풍력 when:7d', 'ko'),
  googleNewsRss(
    '(해상풍력 OR 부유식) (신안 OR 안마 OR 울산 OR 전남 OR 태안 OR 보령 OR 영광 OR 추자 OR 제주 OR 낙월 OR 한전 OR 두산에너빌리티 OR 한화오션 OR SK에코플랜트 OR SK이터닉스 OR SK오션플랜트 OR LS마린솔루션 OR 씨에스윈드 OR 산업부 OR 기후에너지환경부 OR 입찰) when:7d',
    'ko'
  ),
  googleNewsRss(
    '(해상풍력 OR 부유식) (site:mt.co.kr OR site:segye.com OR site:sidae.com OR site:sisajournal-e.com OR site:newstapa.org OR site:korea.kr OR site:yna.co.kr OR site:etnews.com OR site:hankyung.com OR site:mk.co.kr OR site:sedaily.com OR site:ekn.kr OR site:energydaily.co.kr) when:7d',
    'ko'
  ),
];

export const ALL_FEEDS = Array.from(
  new Set([...GLOBAL_FEEDS, ...TAIWAN_FEEDS, ...JAPAN_FEEDS, ...KOREA_FEEDS])
);

const GLOBAL_FEED_SET = new Set(GLOBAL_FEEDS);
const TAIWAN_FEED_SET = new Set(TAIWAN_FEEDS);
const JAPAN_FEED_SET = new Set(JAPAN_FEEDS);
const KOREA_FEED_SET = new Set(KOREA_FEEDS);

export interface FeedDefinition {
  url: string;
  regions: ('taiwan' | 'japan' | 'korea' | 'global')[];
  publisherRegion: 'taiwan' | 'japan' | 'korea' | 'global' | 'mixed';
  tier: 1 | 2 | 3;
  dedicatedWind: boolean;
}

const AGGREGATOR_FEED_URL = /tw\.stock\.yahoo\.com|pchome|cmoney|yam\.com/i;
const TIER_2_GENERAL_FEED_URL =
  /electrek\.co|marinelink\.com|shipuniverse\.com|seatrade-maritime\.com|powermag\.com|rtoinsider\.com|latitudemedia\.com|nytimes\.com|mt\.co\.kr|segye\.com|newstapa\.org|ettoday|news\.ltn\.com\.tw|udn\.com\/rssfeed|japantimes\.co\.jp|nhk\.or\.jp/i;

function classifyFeedDefinition(url: string): FeedDefinition {
  const regions: ('taiwan' | 'japan' | 'korea' | 'global')[] = [];
  if (TAIWAN_FEED_SET.has(url)) regions.push('taiwan');
  if (JAPAN_FEED_SET.has(url)) regions.push('japan');
  if (KOREA_FEED_SET.has(url)) regions.push('korea');
  if (GLOBAL_FEED_SET.has(url)) regions.push('global');

  const isGoogleNews = url.startsWith('https://news.google.com/rss/search?');
  const dedicatedWind = DEDICATED_WIND_FEED_URL.test(url);

  let publisherRegion: FeedDefinition['publisherRegion'] = 'mixed';
  if (!isGoogleNews) {
    if (/offshorewind\.biz/i.test(url)) {
      publisherRegion = 'global';
    } else if (/windtaiwan\.com/i.test(url)) {
      publisherRegion = 'taiwan';
    } else if (TAIWAN_FEED_SET.has(url)) {
      publisherRegion = 'taiwan';
    } else if (JAPAN_FEED_SET.has(url)) {
      publisherRegion = 'japan';
    } else if (KOREA_FEED_SET.has(url)) {
      publisherRegion = 'korea';
    } else {
      publisherRegion = 'global';
    }
  }

  let tier: 1 | 2 | 3 = 1;
  if (AGGREGATOR_FEED_URL.test(url)) {
    tier = 3;
  } else if (isGoogleNews || TIER_2_GENERAL_FEED_URL.test(url)) {
    tier = 2;
  }

  return {
    url,
    regions,
    publisherRegion,
    tier,
    dedicatedWind,
  };
}

export const FEED_CATALOG: FeedDefinition[] = ALL_FEEDS.map(classifyFeedDefinition);
const FEED_META_BY_URL = new Map<string, FeedDefinition>(
  FEED_CATALOG.map((def) => [def.url, def])
);

export function getFeedDefinition(url: string): FeedDefinition | undefined {
  return FEED_META_BY_URL.get(url);
}

const rssParser = new Parser({
  timeout: 10000,
  customFields: {
    item: [
      ['a10:updated', 'a10Updated'],
      ['dc:date', 'dcDate'],
    ],
  },
});

const DEFAULT_FEED_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
};

function expandFeedUrlForDays(rawUrl: string, days: 7 | 14): string {
  if (days !== 14 || !rawUrl.startsWith('https://news.google.com/rss/search?')) {
    return rawUrl;
  }
  try {
    const u = new URL(rawUrl);
    const q = u.searchParams.get('q');
    if (!q) return rawUrl;
    const expandedQ = /\bwhen:\d+d\b/i.test(q)
      ? q.replace(/\bwhen:\d+d\b/gi, 'when:14d')
      : `${q} when:14d`;
    u.searchParams.set('q', expandedQ);
    return u.toString();
  } catch {
    return rawUrl;
  }
}

// Keep parsed XML payload in short-lived memory when remote sends HTTP 304 Not Modified
const lastParsedFeedByUrl = new Map<string, { title: string; items: any[] }>();

const RSS_READER_HEADERS = {
  'User-Agent': 'TOWSC-NewsHub/1.0 (RSS Reader)',
  Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
};

const CLOUDFLARE_RSS_FALLBACKS: Record<string, string> = {
  'https://www.offshorewind.biz/feed/': googleNewsRss(
    '("offshore wind" OR "floating wind") site:offshorewind.biz when:7d',
    'en'
  ),
  'https://insideclimatenews.org/tags/offshore-wind/feed/': googleNewsRss(
    '("offshore wind" OR "floating wind") site:insideclimatenews.org when:7d',
    'en'
  ),
};

async function fetchSingleFeedWithHealth(
  canonicalFeedUrl: string,
  days: 7 | 14
): Promise<{
  feedUrl: string;
  ok: boolean;
  title: string;
  items: any[];
}> {
  const fetchUrl = expandFeedUrlForDays(canonicalFeedUrl, days);
  const existingHealth = getFeedHealthRecord(canonicalFeedUrl);
  const conditional = {
    etag: existingHealth?.etag,
    lastModified: existingHealth?.lastModified,
  };

  try {
    const adapter = findSiteAdapter(canonicalFeedUrl);
    if (adapter) {
      const result = await fetchWithSiteAdapter(fetchUrl, conditional);
      if (!result) throw new Error('Adapter returned null.');
      if (result.notModified) {
        upsertFeedHealth({
          feedUrl: canonicalFeedUrl,
          feedName: result.title,
          etag: result.etag ?? existingHealth?.etag,
          lastModified: result.lastModified ?? existingHealth?.lastModified,
          ok: true,
          status: 304,
        });
        const prev = lastParsedFeedByUrl.get(canonicalFeedUrl);
        return {
          feedUrl: canonicalFeedUrl,
          ok: true,
          title: prev?.title || result.title,
          items: prev?.items || [],
        };
      }
      lastParsedFeedByUrl.set(canonicalFeedUrl, { title: result.title, items: result.items });
      upsertFeedHealth({
        feedUrl: canonicalFeedUrl,
        feedName: result.title,
        etag: result.etag ?? null,
        lastModified: result.lastModified ?? null,
        ok: true,
        status: 200,
        itemCount: result.items.length,
      });
      return {
        feedUrl: canonicalFeedUrl,
        ok: true,
        title: result.title,
        items: result.items,
      };
    }

    const requestHeaders: Record<string, string> = { ...DEFAULT_FEED_HEADERS };
    if (conditional.etag) requestHeaders['If-None-Match'] = conditional.etag;
    if (conditional.lastModified) requestHeaders['If-Modified-Since'] = conditional.lastModified;

    let res = await safeFetchPublic(fetchUrl, {
      headers: requestHeaders,
      timeoutMs: 10000,
      maxBytes: 4 * 1024 * 1024,
    });

    // Cloudflare/WAF often rejects browser UA without TLS fingerprint or rate-limits; retry with RSS-reader UA
    if (res.status === 403 || res.status === 429) {
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 800));
      }
      const readerHeaders: Record<string, string> = { ...RSS_READER_HEADERS };
      if (conditional.etag) readerHeaders['If-None-Match'] = conditional.etag;
      if (conditional.lastModified) readerHeaders['If-Modified-Since'] = conditional.lastModified;
      res = await safeFetchPublic(fetchUrl, {
        headers: readerHeaders,
        timeoutMs: 10000,
        maxBytes: 4 * 1024 * 1024,
      });
    }

    // Fallback to Google News site: RSS when origin direct RSS still returns WAF 403/429
    let usedFallback = false;
    if ((res.status === 403 || res.status === 429) && CLOUDFLARE_RSS_FALLBACKS[canonicalFeedUrl]) {
      const fallbackUrl = expandFeedUrlForDays(CLOUDFLARE_RSS_FALLBACKS[canonicalFeedUrl], days);
      res = await safeFetchPublic(fallbackUrl, {
        headers: DEFAULT_FEED_HEADERS,
        timeoutMs: 10000,
        maxBytes: 4 * 1024 * 1024,
      });
      usedFallback = true;
    }

    const etag = res.headers.get('etag') || undefined;
    const lastModified = res.headers.get('last-modified') || undefined;

    if (res.status === 304) {
      const prev = lastParsedFeedByUrl.get(canonicalFeedUrl);
      upsertFeedHealth({
        feedUrl: canonicalFeedUrl,
        feedName: prev?.title,
        etag: etag ?? existingHealth?.etag,
        lastModified: lastModified ?? existingHealth?.lastModified,
        ok: true,
        status: 304,
      });
      return {
        feedUrl: canonicalFeedUrl,
        ok: true,
        title: prev?.title || existingHealth?.feedName || 'RSS Feed',
        items: prev?.items || [],
      };
    }

    if (res.status < 200 || res.status >= 300) {
      throw new Error(`HTTP ${res.status}`);
    }

    const parsed = await rssParser.parseString(res.text);
    const feedTitle = normalizeFeedSourceName(
      usedFallback ? canonicalFeedUrl : parsed.title || 'RSS Feed',
      canonicalFeedUrl
    );
    const items = parsed.items || [];
    lastParsedFeedByUrl.set(canonicalFeedUrl, { title: feedTitle, items });

    upsertFeedHealth({
      feedUrl: canonicalFeedUrl,
      feedName: feedTitle,
      etag: etag ?? null,
      lastModified: lastModified ?? null,
      ok: true,
      status: res.status,
      itemCount: items.length,
    });

    return {
      feedUrl: canonicalFeedUrl,
      ok: true,
      title: feedTitle,
      items,
    };
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    const statusMatch = errMsg.match(/HTTP\s+(\d{3})/);
    const status = statusMatch ? Number(statusMatch[1]) : 0;
    upsertFeedHealth({
      feedUrl: canonicalFeedUrl,
      feedName: existingHealth?.feedName || undefined,
      ok: false,
      status,
      error: errMsg.slice(0, 240),
    });
    return {
      feedUrl: canonicalFeedUrl,
      ok: false,
      title: existingHealth?.feedName || 'RSS Feed',
      items: [],
    };
  }
}

async function resolveWithCache(rawUrl: string): Promise<string> {
  if (!rawUrl || rawUrl === '#') return '#';
  if (!/^https:\/\/news\.google\.com\/(?:rss\/)?articles\//i.test(rawUrl)) {
    return canonicalizeUrl(rawUrl);
  }
  const cached = getCachedResolvedUrl(rawUrl);
  if (cached) return cached;
  const resolved = await resolveGoogleNewsUrl(rawUrl);
  if (resolved && resolved !== rawUrl) {
    saveCachedResolvedUrl(rawUrl, resolved);
  }
  return resolved;
}

export interface IngestSummary {
  totalFeeds: number;
  failedFeedCount: number;
  discoveredItems: number;
  insertedCount: number;
  updatedCount: number;
  fullTextExtractedCount: number;
  geminiEnrichedCount: number;
  clusteredCount: number;
  finishedAt: string;
}

let activeIngestPromise: Promise<IngestSummary> | null = null;
let lastIngestSummary: IngestSummary | null = null;

export function getLastIngestSummary(): IngestSummary | null {
  return lastIngestSummary;
}

export async function generateDailyDigest(dateStr?: string): Promise<void> {
  const targetDate = dateStr || new Date().toISOString().slice(0, 10);
  const topClusters = listClustersFromDb({ days: 2, minSources: 1, limit: 35 });
  const recentArticles = searchArticlesInDb({ days: 2, limit: 150 });

  const byRegion = {
    taiwan: searchArticlesInDb({ region: 'taiwan', days: 2, limit: 15 }),
    japan: searchArticlesInDb({ region: 'japan', days: 2, limit: 10 }),
    korea: searchArticlesInDb({ region: 'korea', days: 2, limit: 10 }),
    global: searchArticlesInDb({ region: 'global', days: 2, limit: 15 }),
  };

  const windCount = recentArticles.filter((a) => a.scope === 'offshore_wind').length;
  const energySystemCount = recentArticles.filter((a) => a.scope === 'energy_system').length;
  const otherRenewableCount = recentArticles.filter((a) => a.scope === 'other_renewable').length;

  const lines: string[] = [
    `# Offshore Wind Intelligence Digest — ${targetDate}`,
    ``,
    `Generated: ${new Date().toISOString()}`,
    `Active Stories (48h): ${recentArticles.length} articles across ${topClusters.length} clusters (Offshore Wind: ${windCount} · TW Energy System: ${energySystemCount} · Other Renewable: ${otherRenewableCount})`,
    ``,
    `## Top Multi-Source Story Clusters`,
  ];

  for (const cluster of topClusters.filter((c) => c.articleCount > 1).slice(0, 12)) {
    const headline = cluster.canonicalTitleEn || cluster.canonicalTitle;
    lines.push(
      `- **${headline}** (${cluster.articleCount} sources · ${cluster.languages.join(', ').toUpperCase()})`
    );
    for (const art of cluster.articles.slice(0, 4)) {
      lines.push(`  - [${art.source}] ${art.title} — ${art.canonicalUrl}`);
    }
  }

  const addRegionSection = (title: string, items: typeof recentArticles) => {
    lines.push('', `## ${title}`);
    if (items.length === 0) {
      lines.push('_No matching articles in window._');
      return;
    }
    for (const art of items.slice(0, 10)) {
      const label = art.titleEn && art.language !== 'en' ? `${art.titleEn} (${art.title})` : art.title;
      const entTag = art.entities?.project || art.entities?.developer || '';
      lines.push(
        `- **${label}** — *${art.source}* [${art.scope}] (${art.topics.join(', ')}${entTag ? ` · ${entTag}` : ''}) — ${art.canonicalUrl}`
      );
    }
  };

  addRegionSection('Taiwan Focus', byRegion.taiwan);
  addRegionSection('Japan Focus', byRegion.japan);
  addRegionSection('Korea Focus', byRegion.korea);
  addRegionSection('Global & Europe Focus', byRegion.global);

  const markdown = lines.join('\n');
  const payload = {
    digestDate: targetDate,
    generatedAt: new Date().toISOString(),
    articleCount: recentArticles.length,
    clusterCount: topClusters.length,
    scopeBreakdown: {
      offshore_wind: windCount,
      energy_system: energySystemCount,
      other_renewable: otherRenewableCount,
    },
    topClusters: topClusters.slice(0, 15),
    regions: {
      taiwan: byRegion.taiwan.map((a) => ({ id: a.id, title: a.title, titleEn: a.titleEn, source: a.source, url: a.canonicalUrl, scope: a.scope, topics: a.topics, entities: a.entities })),
      japan: byRegion.japan.map((a) => ({ id: a.id, title: a.title, titleEn: a.titleEn, source: a.source, url: a.canonicalUrl, scope: a.scope, topics: a.topics, entities: a.entities })),
      korea: byRegion.korea.map((a) => ({ id: a.id, title: a.title, titleEn: a.titleEn, source: a.source, url: a.canonicalUrl, scope: a.scope, topics: a.topics, entities: a.entities })),
      global: byRegion.global.map((a) => ({ id: a.id, title: a.title, titleEn: a.titleEn, source: a.source, url: a.canonicalUrl, scope: a.scope, topics: a.topics, entities: a.entities })),
    },
  };

  saveDigestToDb({
    digestDate: targetDate,
    generatedAt: payload.generatedAt,
    articleCount: recentArticles.length,
    clusterCount: topClusters.length,
    markdown,
    payload,
  });

  try {
    const digestDir = path.resolve(__dirname, 'data', 'digests');
    fs.mkdirSync(digestDir, { recursive: true });
    fs.writeFileSync(path.join(digestDir, `${targetDate}.md`), markdown, 'utf8');
    fs.writeFileSync(path.join(digestDir, `${targetDate}.json`), JSON.stringify(payload, null, 2), 'utf8');
  } catch (err: unknown) {
    console.warn('[hub-digest] Could not write digest file:', err instanceof Error ? err.message : String(err));
  }
}

let activeEnrichPromise: Promise<{
  fullTextExtractedCount: number;
  geminiEnrichedCount: number;
  clusteredCount: number;
}> | null = null;

async function runPostIngestEnrichment(): Promise<{
  fullTextExtractedCount: number;
  geminiEnrichedCount: number;
  clusteredCount: number;
}> {
  if (activeEnrichPromise) return activeEnrichPromise;
  activeEnrichPromise = (async () => {
    const fullTextExtractedCount = await runFullTextExtractionBatch(25);
    const geminiEnrichedCount = await enrichPendingArticlesWithGemini(25);
    const clusteredCount = await embedAndClusterPendingArticles(80);
    await generateDailyDigest();
    return { fullTextExtractedCount, geminiEnrichedCount, clusteredCount };
  })();
  try {
    return await activeEnrichPromise;
  } finally {
    activeEnrichPromise = null;
  }
}

export async function runIngestionCycle(options: {
  feedSubset?: string[];
  days?: 7 | 14;
  awaitEnrichment?: boolean;
} = {}): Promise<IngestSummary> {
  if (activeIngestPromise) {
    return activeIngestPromise;
  }

  activeIngestPromise = (async () => {
    const targetFeeds = options.feedSubset || ALL_FEEDS;
    const days: 7 | 14 = options.days ?? 14;
    const awaitEnrichment = options.awaitEnrichment ?? true;
    const now = Date.now();
    const fetchedAt = new Date(now).toISOString();
    const maxAgeMs = FOURTEEN_DAYS_MS;

    const batchSize = 12;
    const feedResults: { feedUrl: string; ok: boolean; title: string; items: any[] }[] = [];
    for (let i = 0; i < targetFeeds.length; i += batchSize) {
      const batch = targetFeeds.slice(i, i + batchSize);
      const settled = await Promise.all(
        batch.map((feedUrl) => fetchSingleFeedWithHealth(feedUrl, days))
      );
      feedResults.push(...settled);
      if (i + batchSize < targetFeeds.length) {
        await new Promise((r) => setTimeout(r, 60));
      }
    }

    const failedFeedCount = feedResults.filter((f) => !f.ok).length;

    interface RawCandidate {
      feedUrl: string;
      feedTitle: string;
      rawItem: any;
      rawCategories: string[];
      title: string;
      source: string;
      summary: string;
      originalUrl: string;
      pubDate: string;
      pubMs: number;
      pubDateIsFallback: boolean;
      language: 'en' | 'zh' | 'ja' | 'ko';
      isDedicatedWindFeed: boolean;
    }

    const candidates: RawCandidate[] = [];
    for (const feed of feedResults) {
      if (!feed.ok) continue;
      const feedMeta = getFeedDefinition(feed.feedUrl);
      const isDedicatedWindFeed = feedMeta?.dedicatedWind ?? DEDICATED_WIND_FEED_URL.test(feed.feedUrl);
      const isKwiFeed = /koreawindintel\.com/i.test(feed.feedUrl);

      for (const item of feed.items) {
        const title = String(item.title ?? 'Untitled').trim();
        const core = extractCoreHeadline(title);
        if (JUNK_TITLES.test(core)) continue;

        const resolvedPubDate = item.pubDate || item.isoDate || item.a10Updated || item.dcDate;
        let pubMs = resolvedPubDate ? new Date(resolvedPubDate).getTime() : NaN;
        const pubDateIsFallback = Number.isNaN(pubMs);
        if (pubDateIsFallback) {
          pubMs = now;
        }
        if (now - pubMs > maxAgeMs) continue;

        const source = cleanSource(feed.title, title, feed.feedUrl);
        const rawCategories: string[] = Array.isArray(item.categories)
          ? item.categories
              .map((c: any) => (typeof c === 'string' ? c : String(c?._ || c?.$?.term || '')))
              .filter(Boolean)
          : [];

        const isKwiWeekly =
          isKwiFeed &&
          (rawCategories.some((c) => /weekly/i.test(c)) || /^KWI Weekly:/i.test(title));
        const summary = cleanSummary(item.contentSnippet || item.content, isKwiWeekly);
        const fullTextCheck = `${title} ${summary}`;

        if (isOnshoreOnlyArticle(fullTextCheck)) {
          continue;
        }

        const language = detectLanguage(fullTextCheck);

        candidates.push({
          feedUrl: feed.feedUrl,
          feedTitle: feed.title,
          rawItem: item,
          rawCategories,
          title,
          source,
          summary,
          originalUrl: String(item.link || '#'),
          pubDate: new Date(pubMs).toUTCString(),
          pubMs,
          pubDateIsFallback,
          language,
          isDedicatedWindFeed,
        });
      }
    }

    // Determine regional membership and scope before expensive resolution/upsert
    const filteredCandidates: (RawCandidate & {
      regions: FeedCategory[];
      scope: ArticleScope;
      topics: ReturnType<typeof classifyArticleTopics>;
    })[] = [];
    for (const c of candidates) {
      const fullText = `${c.title} ${c.summary}`;
      const gate = evaluateWindGate(fullText);
      const strongGatePassed = c.isDedicatedWindFeed || gate.strongMatch;
      const hasWindGate = gate.passed;
      const twEnergySystemGate =
        TAIWAN_FEED_SET.has(c.feedUrl) && !c.isDedicatedWindFeed && !hasWindGate
          ? evaluateTaiwanEnergySystemGate(c)
          : false;
      const feedMeta = getFeedDefinition(c.feedUrl);
      const pubRegion = feedMeta?.publisherRegion ?? 'mixed';
      const regions: FeedCategory[] = [];

      if (TAIWAN_FEED_SET.has(c.feedUrl)) {
        if (
          (c.isDedicatedWindFeed || hasWindGate || twEnergySystemGate) &&
          scoreTaiwanRelevance(c, {
            strongGatePassed,
            energySystemMatched: twEnergySystemGate,
            publisherRegion: pubRegion,
          }) >= 2
        ) {
          regions.push('taiwan');
        }
      }
      if (JAPAN_FEED_SET.has(c.feedUrl)) {
        if (
          (c.isDedicatedWindFeed || hasWindGate) &&
          scoreJapanRelevance(c, { strongGatePassed, publisherRegion: pubRegion }) >= 2
        ) {
          regions.push('japan');
        }
      }
      if (KOREA_FEED_SET.has(c.feedUrl)) {
        if (
          (c.isDedicatedWindFeed || hasWindGate) &&
          scoreKoreaRelevance(c, { strongGatePassed, publisherRegion: pubRegion }) >= 2
        ) {
          regions.push('korea');
        }
      }
      if (GLOBAL_FEED_SET.has(c.feedUrl)) {
        if (c.isDedicatedWindFeed || hasWindGate) {
          regions.push('global');
        }
      }

      // Preserve dedicated wind stories from single-region feeds if they cover international wind farms
      if (regions.length === 0 && c.isDedicatedWindFeed && strongGatePassed) {
        regions.push('global');
      }

      if (regions.length === 0) continue;
      regions.push('all');

      const scope = determineArticleScope(fullText, c.isDedicatedWindFeed, hasWindGate);
      const topics = classifyArticleTopics(c.title, c.summary, c.rawCategories, { scope });

      filteredCandidates.push({ ...c, regions, scope, topics });
    }

    // Resolve Google News redirect URLs (cache hits are instant; cap fresh network resolutions per run for fast startup)
    filteredCandidates.sort((a, b) => b.pubMs - a.pubMs);
    const dedupMap = new Map<string, UpsertArticleInput>();
    const resolveBatchSize = 20;
    let freshResolveBudget = 80;

    for (let i = 0; i < filteredCandidates.length; i += resolveBatchSize) {
      const chunk = filteredCandidates.slice(i, i + resolveBatchSize);
      const resolvedUrls = await Promise.all(
        chunk.map((item) => {
          const isGNews = /^https:\/\/news\.google\.com\/(?:rss\/)?articles\//i.test(item.originalUrl);
          if (isGNews && !getCachedResolvedUrl(item.originalUrl)) {
            if (freshResolveBudget <= 0) {
              return Promise.resolve(canonicalizeUrl(item.originalUrl));
            }
            freshResolveBudget--;
          }
          return resolveWithCache(item.originalUrl);
        })
      );

      for (let idx = 0; idx < chunk.length; idx++) {
        const c = chunk[idx];
        const canonicalUrl = resolvedUrls[idx];
        const id = hashArticleId(canonicalUrl);
        const feedMeta = getFeedDefinition(c.feedUrl);
        const sourcePriority = getSourcePriority(c.source, feedMeta?.tier);
        const features = extractArticleFeatures(c.title, c.summary, c.source, c.topics);

        const existing = dedupMap.get(id);
        if (existing) {
          existing.regions = Array.from(new Set([...existing.regions, ...c.regions]));
          if (c.scope === 'offshore_wind') {
            existing.scope = 'offshore_wind';
          }
          existing.topics = Array.from(new Set([...existing.topics, ...c.topics])).slice(0, 3);
        } else {
          dedupMap.set(id, {
            id,
            canonicalUrl,
            originalUrl: c.originalUrl,
            title: c.title,
            source: c.source,
            summary: c.summary,
            pubDate: c.pubDate,
            pubMs: c.pubMs,
            pubDateIsFallback: c.pubDateIsFallback,
            fetchedAt,
            language: c.language,
            scope: c.scope,
            topics: c.topics,
            features,
            sourcePriority,
            regions: c.regions,
            feedUrl: c.feedUrl,
            rawPayload: c.rawItem?.raw ?? c.rawItem,
          });
        }
      }
    }

    const upsertInputs = Array.from(dedupMap.values());
    const { insertedIds, updatedIds } = upsertIngestedArticles(upsertInputs);

    let fullTextExtractedCount = 0;
    let geminiEnrichedCount = 0;
    let clusteredCount = 0;

    if (awaitEnrichment) {
      const stats = await runPostIngestEnrichment();
      fullTextExtractedCount = stats.fullTextExtractedCount;
      geminiEnrichedCount = stats.geminiEnrichedCount;
      clusteredCount = stats.clusteredCount;
    } else {
      void runPostIngestEnrichment()
        .then((stats) => {
          console.log(
            `[hub-enrich] Background pass finished: ${stats.fullTextExtractedCount} full-text, ${stats.geminiEnrichedCount} entity-enriched, ${stats.clusteredCount} clustered`
          );
        })
        .catch(() => {
          // Non-fatal background enrichment error
        });
    }

    const summary: IngestSummary = {
      totalFeeds: targetFeeds.length,
      failedFeedCount,
      discoveredItems: upsertInputs.length,
      insertedCount: insertedIds.length,
      updatedCount: updatedIds.length,
      fullTextExtractedCount,
      geminiEnrichedCount,
      clusteredCount,
      finishedAt: new Date().toISOString(),
    };
    lastIngestSummary = summary;
    console.log(
      awaitEnrichment
        ? `[hub-ingest] Complete: +${summary.insertedCount} new, ${summary.updatedCount} updated, ${summary.fullTextExtractedCount} full-text, ${summary.geminiEnrichedCount} entity-enriched, ${summary.clusteredCount} clustered (${summary.failedFeedCount}/${summary.totalFeeds} feeds unavailable)`
        : `[hub-ingest] Synced +${summary.insertedCount} new, ${summary.updatedCount} updated (${summary.failedFeedCount}/${summary.totalFeeds} feeds unavailable); enrichment queued`
    );
    return summary;
  })();

  try {
    return await activeIngestPromise;
  } finally {
    activeIngestPromise = null;
  }
}

export function getHealthSnapshot() {
  const feeds = getAllFeedHealth();
  const failing = feeds.filter((f) => f.consecutiveFailures > 0);
  const notModified = feeds.filter((f) => f.lastStatus === 304);
  return {
    totalTrackedFeeds: feeds.length,
    healthyCount: feeds.length - failing.length,
    failingCount: failing.length,
    notModifiedCount: notModified.length,
    lastIngest: lastIngestSummary,
    feeds,
  };
}

let schedulerStarted = false;

export function startIngestScheduler(): void {
  if (schedulerStarted) return;
  schedulerStarted = true;

  // Scheduled background ingestion every 20 minutes
  cron.schedule('*/20 * * * *', () => {
    void runIngestionCycle({ days: 14 }).catch((err) => {
      console.error('[hub-cron] Scheduled ingestion error:', err);
    });
  });

  // Non-blocking initial warmup shortly after server binds to port
  setTimeout(() => {
    void runIngestionCycle({ days: 14 }).catch((err) => {
      console.error('[hub-warmup] Initial ingestion error:', err);
    });
  }, 1500);
}
