import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import Parser from 'rss-parser';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { TopicTag, ArticleFeature } from './src/types.ts';
import { buildMasterSourcesCatalog } from './serverSources.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));
const PORT = process.env.PORT || 3000;

function googleNewsRss(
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
  // Dedicated offshore/wind & maritime trade RSS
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
  // Global wires, analysts & US/Europe clean energy / grid RSS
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
  // Google News RSS (Global, Europe UK-edition, tenders, OEMs & Cloudflare/paywall/non-RSS outlets)
  googleNewsRss('("offshore wind" OR "floating wind") -onshore when:7d', 'en'),
  googleNewsRss('"offshore wind" Europe', 'en-GB'),
  googleNewsRss(
    '("offshore wind" OR "floating wind") (auction OR tender OR CfD OR BOEM OR "Crown Estate" OR lease OR permitting) when:7d',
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
  // 0a. Direct industry trade & Taiwanese news RSS feeds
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
  // 0b. Direct Taiwan HTML portals & topic feeds (server-rendered)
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
  // 1. English: Broad Taiwan offshore wind, wind farms & wind power
  googleNewsRss(
    'Taiwan ("offshore wind" OR "wind farm" OR "wind power" OR "wind energy") when:7d',
    'en'
  ),
  // 2. English: Major Taiwan offshore wind projects & developers
  googleNewsRss(
    '("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d',
    'en'
  ),
  // 3. English: Taiwanese & regional industry coverage + Cloudflare/JS-gated English portals
  googleNewsRss(
    'Taiwan ("floating wind" OR "wind turbine" OR "wind energy" OR "offshore wind" OR "wind farm") ("Focus Taiwan" OR "Taipei Times" OR Taipower OR MOEA OR Orsted OR Synera OR CIP OR Northland OR Yunneng OR Fengmiao OR site:taiwannews.com.tw OR site:focustaiwan.tw OR site:windtech-international.com OR site:energy-omni.com OR site:orsted.tw OR site:cip.dk OR site:sreglobal.com OR site:yunlin-offshore.com OR site:hailongoffshorewind.com OR site:tpc-offshorewind-p2.tw OR site:linkedin.com/company/synerarenewableenergy OR site:linkedin.com/company/skyborn-renewables OR site:linkedin.com/company/hai-long-offshore-wind-project) when:7d',
    'en'
  ),
  // 3b. English: Taiwan English press, business & policy journals
  googleNewsRss(
    'Taiwan ("offshore wind" OR "wind farm" OR "green power" OR "renewable energy") (site:digitimes.com OR site:taiwanplus.com OR site:taiwantoday.tw OR site:english.cw.com.tw OR site:topics.amcham.com.tw) when:7d',
    'en'
  ),
  // 4. Traditional Chinese: Core offshore wind
  googleNewsRss('離岸風電 when:7d', 'zh-TW'),
  // 5. Traditional Chinese: Windfarms & floating wind in Taiwan
  googleNewsRss(
    '(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d',
    'zh-TW'
  ),
  // 6. Traditional Chinese: Policies, Zonal Development, EIA & Government Agencies
  googleNewsRss(
    '(區塊開發 OR 風電國產化 OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署 OR 環境部環評) (離岸風電 OR 風力發電 OR 綠電) when:7d',
    'zh-TW'
  ),
  // 7. Traditional Chinese: CPPA / PPA / Green Power trading, RE100, T-REC & Project Finance
  googleNewsRss(
    '(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 綠電轉供 OR 再生能源憑證 OR T-REC OR RE100 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電 OR 綠電) when:7d',
    'zh-TW'
  ),
  // 8a. Traditional Chinese: Key Taiwan offshore wind projects & developers
  googleNewsRss(
    '(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d',
    'zh-TW'
  ),
  // 8b. Traditional Chinese: Local supply chain & component manufacturers
  googleNewsRss(
    '(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐 OR NKT) (風電 OR 風場 OR 離岸 OR 海底電纜) when:7d',
    'zh-TW'
  ),
  // 9. Traditional Chinese: Vessels, Maritime Engineering, Navigation Warnings & Ports
  googleNewsRss(
    '(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 礙航公告 OR 航行安全 OR 嘉時航運 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場 OR 風電) when:7d',
    'zh-TW'
  ),
  // 10. Traditional Chinese: Major Taiwanese financial, business, tech & general outlets
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電交易) (site:ctee.com.tw OR site:udn.com OR site:money.udn.com OR site:ltn.com.tw OR site:technews.tw OR site:nownews.com OR site:storm.mg OR site:setn.com OR site:n.yam.com OR site:uanalyze.com.tw) when:7d',
    'zh-TW'
  ),
  // 10b. Traditional Chinese: Broadcast, weekly, financial & environment press
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電交易 OR 風電) (site:chinatimes.com OR site:wantrich.chinatimes.com OR site:mirrormedia.mg OR site:ettoday.net OR site:tvbs.com.tw OR site:ftvnews.com.tw OR site:cnyes.com OR site:moneydj.com OR site:tw.stock.yahoo.com OR site:wealth.com.tw OR site:gvm.com.tw OR site:managertoday.com.tw OR site:inside.com.tw OR site:newsmarket.com.tw) when:7d',
    'zh-TW'
  ),
  // 11. Traditional Chinese: CNA, PTS, The Reporter & energy/business media
  googleNewsRss(
    '(離岸風電 OR 離岸風場 OR 綠電轉供) (site:cna.com.tw OR site:news.pts.org.tw OR site:twreporter.org OR site:reccessary.com OR site:energy-omni.com OR site:poxa.io OR site:energytrend.com.tw OR site:e-info.org.tw OR site:cw.com.tw OR site:bnext.com.tw OR site:businesstoday.com.tw) when:7d',
    'zh-TW'
  ),
  // 12. Traditional Chinese: Regulatory, EIA, Procurement, TWSE & Maritime/Certification Portals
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
    '(洋上風力 OR 浮体式洋上風力) (経産省 OR 公募 OR 秋田 OR 長崎 OR 北海道 OR 千葉 OR 新潟 OR 青森 OR JERA OR 東京電力 OR 三菱商事 OR 丸紅 OR 住友商事 OR レノバ OR ENEOS) when:7d',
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
    '(해상풍력 OR 부유식) (신안 OR 안마 OR 울산 OR 전남 OR 태안 OR 보령 OR 영광 OR 한전 OR 두산에너빌리티 OR 한화오션 OR SK에코플랜트 OR SK이터닉스 OR 씨에스윈드 OR 산업부 OR 입찰) when:7d',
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

const DEDICATED_WIND_FEED_URL =
  /(?:offshorewind\.biz|koreawindintel\.com|windtaiwan\.com|ea01\.moeaea\.gov\.tw|windpowermonthly\.com|WindpowerEngineering|cleantechnica\.com\/category\/clean-power\/wind-energy|gwec\.net|evwind\.es|windfair\.net|windpowernl\.com|windeurope\.org|insideclimatenews\.org\/tags\/offshore-wind)/i;

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;

// Cache memory to prevent excessive scraping and keep performance high
interface CacheEntry {
  data: {
    category: string;
    categoryName: string;
    days: 7 | 14;
    articles: any[];
    failedFeedCount: number;
    totalFeeds: number;
    lastUpdated: string;
  };
  timestamp: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes cache

// Server-side in-memory cache for translated headlines
const translationCache = new Map<string, string>();
const MAX_TRANSLATION_CACHE = 2000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to enable headline translation.'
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

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&hellip;/g, '…')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&aring;/g, 'å')
    .replace(/&oslash;/g, 'ø')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCodePoint(parseInt(hex, 16)));
}

function cleanSummary(raw: string | undefined, isMemberPaywallHint = false): string {
  if (!raw) {
    return isMemberPaywallHint
      ? 'Members-only briefing — open link to view on Korea Wind Intelligence.'
      : 'No summary available.';
  }
  // Strip HTML tags and decode entities
  const clean = decodeHtmlEntities(raw.replace(/<[^>]*>?/gm, ' '))
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) {
    return isMemberPaywallHint
      ? 'Members-only briefing — open link to view on Korea Wind Intelligence.'
      : 'No summary available.';
  }
  return clean;
}

function detectLanguage(text: string): 'en' | 'zh' | 'ja' | 'ko' {
  if (/[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/.test(text)) {
    return 'ko';
  }
  if (/[\u3040-\u309f\u30a0-\u30ff]/.test(text)) {
    return 'ja';
  }
  if (/[\u4e00-\u9fa5]/.test(text)) {
    return 'zh';
  }
  return 'en';
}

function normalizeFeedSourceName(rawSource: string, feedUrl?: string): string {
  const s = rawSource.trim();
  if (/Wind Power News & Analysis/i.test(s) || /windpowermonthly\.com/i.test(feedUrl || '')) {
    return 'Windpower Monthly';
  }
  if (/Wind Energy Archives/i.test(s) || /cleantechnica\.com/i.test(feedUrl || '')) {
    return 'CleanTechnica';
  }
  if ((s === 'News' && /gwec\.net/i.test(feedUrl || '')) || /gwec\.net/i.test(feedUrl || '')) {
    return 'GWEC';
  }
  if (/REVE News of the wind/i.test(s) || /evwind\.es/i.test(feedUrl || '')) {
    return 'REVE';
  }
  if (/Latest Wind Energy News/i.test(s) || /windfair\.net/i.test(feedUrl || '')) {
    return 'Windfair';
  }
  if (/Windpower Engineering/i.test(s) || /WindpowerEngineering/i.test(feedUrl || '')) {
    return 'Windpower Engineering';
  }
  if (/TD World/i.test(s) || /tdworld\.com/i.test(feedUrl || '')) {
    return 'T&D World';
  }
  if (/Utility Dive/i.test(s)) return 'Utility Dive';
  if (/TechNews/i.test(s)) return 'TechNews';
  if (/中央社即時新聞/.test(s)) return '中央社';
  if (/公視新聞網/.test(s) || /news\.pts\.org\.tw/i.test(feedUrl || '')) return '公視新聞網 PTS';
  if (/報導者/.test(s) || /twreporter\.org/i.test(feedUrl || '')) return '報導者 The Reporter';
  if (/經濟日報/.test(s) || /money\.udn\.com/i.test(feedUrl || '')) return '經濟日報';
  if (/聯合新聞網/.test(s) || /udn\.com\/rssfeed/i.test(feedUrl || '')) return 'UDN 聯合新聞網';
  if (/自由時報|自由財經/.test(s) || /ltn\.com\.tw/i.test(feedUrl || '')) return '自由財經';
  if (/經濟部能源署/.test(s) || /moeaea\.gov\.tw/i.test(feedUrl || '')) {
    return /ea01\.moeaea\.gov\.tw/i.test(feedUrl || '') ? '風力發電單一服務窗口' : '經濟部能源署';
  }
  if (/航港局|Maritime Port Bureau/i.test(s) || /motcmpb\.gov\.tw/i.test(feedUrl || '')) {
    return '交通部航港局';
  }
  if (/energy-omni\.com/i.test(feedUrl || '') || /EnergyOMNI/i.test(s)) return 'EnergyOMNI 全能源';
  if (/info\.poxa\.io/i.test(feedUrl || '') || /POXA/i.test(s)) return 'POXA Energy';
  if (/reccessary\.com/i.test(feedUrl || '') || /Reccessary/i.test(s)) return 'Reccessary';
  if (/trec\.org\.tw/i.test(feedUrl || '') || /T-REC/i.test(s)) return 'T-REC 憑證中心';
  if (/storm\.mg/i.test(feedUrl || '') || /風傳媒/.test(s)) return '風傳媒';
  if (/에너지신문/.test(s)) return '에너지신문';
  if (/전기신문/.test(s)) return '전기신문';
  if (/투데이에너지/.test(s)) return '투데이에너지';
  if (/이투뉴스/.test(s)) return '이투뉴스';
  if (/スマートジャパン/.test(s) || /smartjapan/i.test(feedUrl || '')) return 'Smart Japan';
  if (/asia\.nikkei\.com/i.test(feedUrl || '')) return 'Nikkei Asia';
  if (/ft\.com/i.test(feedUrl || '')) return 'Financial Times';
  if (/about\.bnef\.com/i.test(feedUrl || '')) return 'BloombergNEF';
  if (/carbonbrief\.org/i.test(feedUrl || '')) return 'Carbon Brief';
  if (/energymonitor\.ai/i.test(feedUrl || '')) return 'Energy Monitor';
  if (/energyconnects\.com/i.test(feedUrl || '')) return 'EnergyConnects';
  if (/oedigital\.com/i.test(feedUrl || '')) return 'OE Digital';
  if (/offshore-mag\.com/i.test(feedUrl || '')) return 'Offshore Magazine';
  if (/offshore-technology\.com/i.test(feedUrl || '')) return 'Offshore Technology';
  if (/power-technology\.com/i.test(feedUrl || '')) return 'Power Technology';
  if (/nsenergybusiness\.com/i.test(feedUrl || '')) return 'NS Energy';
  if (/windeurope\.org/i.test(feedUrl || '')) return 'WindEurope';
  if (/cleanenergywire\.org/i.test(feedUrl || '')) return 'Clean Energy Wire';
  if (/maritime-executive\.com/i.test(feedUrl || '')) return 'Maritime Executive';
  if (/marinelink\.com/i.test(feedUrl || '')) return 'MarineLink';
  if (/shipuniverse\.com/i.test(feedUrl || '')) return 'ShipUniverse';
  if (/seatrade-maritime\.com/i.test(feedUrl || '')) return 'Seatrade Maritime';
  if (/insideclimatenews\.org/i.test(feedUrl || '')) return 'Inside Climate News';
  if (/powermag\.com/i.test(feedUrl || '')) return 'POWER Magazine';
  if (/rtoinsider\.com/i.test(feedUrl || '')) return 'RTO Insider';
  if (/latitudemedia\.com/i.test(feedUrl || '')) return 'Latitude Media';
  if (/nytimes\.com/i.test(feedUrl || '')) return 'The New York Times';
  if (/ettoday/i.test(feedUrl || '') || /ETtoday/i.test(s)) return 'ETtoday 財經';
  if (/tw\.stock\.yahoo\.com/i.test(feedUrl || '')) return 'Yahoo 奇摩股市';
  if (/topics\.amcham\.com\.tw/i.test(feedUrl || '')) return 'Taiwan Business Topics';
  if (/mt\.co\.kr/i.test(feedUrl || '') || /머니투데이/.test(s)) return '머니투데이';
  if (/segye\.com/i.test(feedUrl || '') || /세계일보/.test(s)) return '세계일보';
  if (/newstapa\.org/i.test(feedUrl || '') || /뉴스타파/.test(s)) return '뉴스타파';
  if (/yna\.co\.kr/i.test(feedUrl || '') || /연합뉴스/.test(s)) return '연합뉴스';
  if (/etnews\.com/i.test(feedUrl || '') || /전자신문/.test(s)) return '전자신문';
  if (/hankyung\.com/i.test(feedUrl || '') || /한국경제/.test(s)) return '한국경제';
  if (/energydaily\.co\.kr/i.test(feedUrl || '') || /에너지데일리/.test(s)) return '에너지데일리';
  if (/businesskorea\.co\.kr/i.test(feedUrl || '')) return 'Business Korea';
  if (/koreaherald\.com/i.test(feedUrl || '')) return 'Korea Herald';
  if (/xtech\.nikkei\.com/i.test(feedUrl || '')) return '日経xTECH';
  if (/japantimes\.co\.jp/i.test(feedUrl || '')) return 'The Japan Times';
  if (/nhk\.or\.jp/i.test(feedUrl || '')) return 'NHK News';
  return s;
}

function cleanSource(rawSource: string | undefined, title: string, feedUrl?: string): string {
  if (rawSource && !rawSource.includes('Google') && !rawSource.includes('http')) {
    return normalizeFeedSourceName(rawSource, feedUrl);
  }
  // Often Google news titles end with " - Source Name"
  const dashIndex = title.lastIndexOf(' - ');
  if (dashIndex !== -1 && dashIndex < title.length - 3) {
    return title.substring(dashIndex + 3).trim();
  }
  return rawSource ? normalizeFeedSourceName(rawSource, feedUrl) : 'Offshore Wind News';
}

export const WIND_CORE_KEYWORDS =
  /離岸風|離岸風場|風電場|風電|風場|風機|風力發電|風力|風能|浮動式|浮式風|水下基礎|海事工程|風機葉片|區塊開發|綠電交易|企業購電|購售電|綠電轉供|綠電分售|綠電採購|再生能源憑證|T-REC|海纜|海底電纜|佈纜|布纜|海龍|沃旭|風睿|渢妙|允能|中能|海盛|又德|海鼎|北陸能源|世紀鋼|世紀風電|世紀能源|永冠|森崴|東方風能|台船環海|興達海基|天力|金豐|洋上風力|洋上風車|浮体式|着床式|風力発電|秋田沖|能代|由利本荘|銚子|石狩|五島|村上|胎内|レノバ|해상풍력|부유식|풍력발전|풍력단지|풍력터빈|신안|안마|반딧불이|귀신고래|해울이|두산에너빌리티|씨에스윈드|세아윈드|offshore wind|wind farm|wind power|wind energy|wind turbine|floating wind|hai long|fengmiao|yunneng|zhong neng|formosa\s*[1-4]|orsted|ørsted|synera|northland|rwe|iberdrola|corio|skyborn|jera|tepco|renova|marubeni|doosan|equinor|cs wind|siemens gamesa|vestas|ge vernova|mingyang|goldwind|vattenfall|\bboem\b|crown estate|monopile|jacket|wtiv|\bsov\b|\bcsov\b|\bctv\b|cppa|substation/i;

export const WIND_HEADLINE_STRONG =
  /離岸風|風電|風場|風機|風力|浮動式|浮式|海龍|渢妙|大彰化|彰芳|西島|中能|允能|海盛|又德|海鼎|台電二期|區塊開發|沃旭|風睿|世紀鋼|世紀風電|水下基礎|洋上風力|洋上風車|浮体式|着床式|風力発電|해상풍력|부유식|풍력발전|풍력단지|반딧불이|신안|안마|두산에너빌리티|씨에스윈드|offshore wind|wind farm|wind turbine|floating wind|hai long|fengmiao|yunneng|orsted|ørsted|synera|anma|sinan|shinan|bandibuli|akita|noshiro|choshi|ishikari|goto|dogger bank|nordlicht|siemens gamesa|vestas|ge vernova|mingyang/i;

export const NON_WIND_ENERGY_KEYWORDS =
  /太陽能|太陽光電|光電|浮式光電|海上光電|漁電共生|農電|水力發電|小水力|抽蓄|地熱|生質能|氫能|氨能|核電|核能|核四|核三|核二|太陽光発電|メガソーラー|ペロブスカイト|バイオマス|原発|原子力|태양광|수력|양수|지열|바이오매스|수소|원전|원자력|solar|photovoltaic|\bpv\b|hydropower|hydroelectric|pumped hydro|geothermal|biomass|biogas|nuclear|green hydrogen/i;

const JUNK_TITLES = /^(新聞|頭條新聞|即時頭條|財經資訊.*)$/;

function classifyArticleTopics(
  title: string,
  summary: string,
  rawCategories: string[] = []
): TopicTag[] {
  const scores = new Map<TopicTag, number>();
  const addScore = (tag: TopicTag, pts: number) => {
    scores.set(tag, (scores.get(tag) || 0) + pts);
  };

  const text = `${title} ${summary}`;
  const isWindHeadline = WIND_HEADLINE_STRONG.test(title);
  const isNonWindHeadline = NON_WIND_ENERGY_KEYWORDS.test(title);
  const hasAnyWind = WIND_CORE_KEYWORDS.test(text);
  const hasNonWind = NON_WIND_ENERGY_KEYWORDS.test(text);
  const isPrimarilyNonWind =
    (isNonWindHeadline && !isWindHeadline) || (hasNonWind && !hasAnyWind);

  if (isPrimarilyNonWind) {
    addScore('Non-Wind', 8);
  }

  // 1. Native RSS <category> signals (e.g. from OffshoreWIND.biz, Korea Wind Intelligence, WindTAIWAN)
  for (const rawCat of rawCategories) {
    const c = rawCat.toLowerCase();
    if (/floating/.test(c)) addScore('Floating Wind', 5);
    if (/authorit|government|policy|regulat|ministry|政策解析/.test(c))
      addScore('Government & Policy', 4);
    if (/planning|permitting|tender|auction|cfd/.test(c))
      addScore('Tenders & Permitting', 4);
    if (/vessel|maritime|shipping|cable-lay|installation vessel|port/.test(c))
      addScore('Vessel & Maritime', 5);
    if (/business|finance|investment|ppa|cppa|offtake|綠電/.test(c))
      addScore('Finance & CPPA', 4);
    if (!isPrimarilyNonWind && /wind farm|project update/.test(c))
      addScore('Wind Farm Update', 3);
    if (/foundation|turbine|cable|supply chain|installation|epc|contract|產業動態/.test(c))
      addScore('Supply Chain & Contracts', 4);
    if (/substation|grid|storage|bess/.test(c)) addScore('Grid & Storage', 4);
  }

  // 2. Multilingual ZH + JA + KO + EN industry keyword rules (aligned with Taiwan 6-category taxonomy)
  if (
    /浮動式|浮式風|浮動平台|浮式風機|示範風場|半潛式|張力腿|動態海纜|深水區|浮体式|浮体|부유식|floating\s+(?:offshore\s+)?wind|semi-submersible|\bspar\b|\btlp\b|dynamic cable|mooring/i.test(
      text
    )
  ) {
    addScore('Floating Wind', 5);
  }

  // Category 1 (Taiwan table): Policies
  if (
    /經濟部|能源署|產發署|行政院|環境部|交通部|海委會|海保署|標準局|標檢局|國發會|立法院|立院|單一服務窗口|政府|部長|次長|經濟部長|官員|政策|法規|條例|電業法|國產化|在地化|躉購|保底|併網展延|放寬|放行|補貼|能源轉型|二次能源轉型|淨零|賴建信|郭智輝|龔明鑫|経産省|経済産業省|国交省|国土交通省|環境省|再エネ海域利用法|促進区域|有望区域|制度|補助金|産業通商資源部|산업통상자원부|산업부|해수부|국회|특별법|정책|규제|국산화|government|gov't|ministry|minister|moea|motie|meti|mlit|doe|boem|crown estate|european commission|authority|authorities|regulator|regulatory|policy|policies|legislation|subsidy|localization|local content|energy transition|president|mayor/i.test(
      text
    )
  ) {
    addScore('Government & Policy', 4);
  }

  // Category 4 (Taiwan table): Tender & Permitting
  if (
    /區塊開發|R3\.[1234]|3-[1234]|2\+1|選商|選商規則|競標|招標|決標|開標|流標|截標|標案|投標|得標金額|政府電子採購網|開發權|籌設許可|電業執照|容許使用|環評|環差|環境影響評估|環評書件|海纜上岸|審查|許可|行政契約|申設|代墊工程款|優分析|UAnalyze|公募|ラウンド|第[1234]弾|事業者選定|環境アセス|アセスメント|占有許可|입찰|경쟁입찰|공모|고정가격계약|환경영향평가|발전사업허가|공유수면|auction|tender|bid\b|bidding|bid review|cfd|permitting|permit|consent|consenting|planning|allocation|lease auction|site exclusivity|eia\b|round\s*[1-4]/i.test(
      text
    )
  ) {
    addScore('Tenders & Permitting', 4);
  }

  // Category 5 (Taiwan table): Vessel & Maritime
  if (
    /航港局|漁業署|礙航公告|航船布告|航行安全|航行空間|航道|海事工程|風電維運船|安裝船|佈纜船|布纜船|敷設船|工作船|維運船|工程船|風電船|運輸船|船舶|造船|船廠|海上模擬|動態定位|動態補償棧橋|東方風能|Orient Wind Power|Orient Adventurer|嘉時航運|MP Wind Archer|\bPKR\b|台船環海|\bCDWE\b|SEAONICS|翡翠輪|Green Jade|台中港|台北港|興達港|高雄港|安平港|港埠|作業船|SEP船|港湾|基地港|설치선|전용항만|조선소|\bwtiv\b|\bsov\b|\bcsov\b|\bctv\b|vessel|cable[- ]?lay(?:ing)? vessel|service operation vessel|offshore support vessel|crew transfer vessel|heavy[- ]lift|shipyard|maritime|navigation warning|exclusion zone|gangway/i.test(
      text
    )
  ) {
    addScore('Vessel & Maritime', 5);
  }

  // Category 6 (Taiwan table): CPPA / PPA / Green Power & Project Finance
  if (
    /聯貸|融資|融保|專案融資|綠色金融|貸款|綠電交易|企業購電|買綠電|購售電|綠電轉供|綠電分售|綠電採購|綠市集|餘電|電力交易市場|輔助服務|電力週報|\bT-REC\b|再生能源憑證|憑證中心|\bPOXA\b|璞克斯|\bRE100\b|\bAIDC\b|資料中心|半導體|台積電|\bTSMC\b|併購|入股|股權|外資投資|發債|綠色債|ファイナンス|プロジェクトファイナンス|出資|買収|株式|撤退|採算|\bPF\b|프로젝트 파이낸싱|투자|지분|인수|금융|전력구매계약|\bREC\b|finan|loan|acquire|acquisition|stake|equity|\bfund(?:s|ing)?\b|cppa|\bppa\b|offtake|green power|wheeling|revenue|earnings|\bbank(?:ing|s)?\b|credit/i.test(
      text
    )
  ) {
    addScore('Finance & CPPA', 4);
  }

  // Category 3 (Taiwan table): Supply chain & Contracts
  if (
    /公開資訊觀測站|海洋科技產業創新專區|MTIC|重訊|在手訂單|世紀鋼|世紀風電|世紀能源|永冠|森崴|台船|CSBC|DEME|興達海基|上緯|華新|華新麗華|Walsin|NKT|大亞|天力|金豐|東元|中興電|華城|亞力|台朔重工|銘榮元|水下基礎|套筒|單樁|管架式|塔架|鋼構|葉片|風機|變壓器|海纜|海底電纜|海纜廠|海底電纜廠|採購|合約|得標|訂單|供應鏈|供應商|サプライチェーン|モノパイル|ジャケット|基礎|海底ケーブル|風車|ブレード|ナセル|受注|계약|수주|공급망|터빈|하부구조물|모노파일|재킷|해저케이블|두산에너빌리티|한화오션|씨에스윈드|세아윈드|foundation|turbine|cable|epc|contract|supply chain|manufacturer|monopile|jacket|nacelle|blade|tower|geotechnical|subsea|siemens gamesa|vestas|doosan|hanwha|hyundai|cs wind/i.test(
      text
    )
  ) {
    addScore('Supply Chain & Contracts', 3);
  }

  if (
    /併網|併聯點|電網|電網強韌|變電站|升降壓站|輸電|配電|饋線|儲能|E-dReg|系統連系|送電網|送電線|連系線|変電所|蓄電池|電力網|계통|전력망|송전|변전소|에너지저장|ESS|substation|grid|transmission|interconnect|storage|\bbess\b|curtailment/i.test(
      text
    )
  ) {
    addScore('Grid & Storage', 3);
  }

  // Category 2 (Taiwan table): Windfarms & Project Updates
  if (
    !isPrimarilyNonWind &&
    /商轉|完工|併聯|全數併網|併網目標|安裝|吊裝|運維|維運|開工|動工|風場|離岸風場|海龍|渢妙|大彰化|彰芳|西島|中能|允能|海洋風電|台電二期|海盛|又德|海鼎|EnergyOMNI|全能源|運転開始|着工|建設|保守|点検|洋上風力発電所|준공|착공|상업운전|가동|단지|운영|유지보수|wind farm|installation|installed|commissioned|commissioning|full capacity|full throttle|operation|o&m|construction|milestone|remediation|anma|sinan|shinan|bandibuli|akita|noshiro|choshi|ishikari|goto|dogger bank|nordlicht/i.test(
      text
    )
  ) {
    addScore('Wind Farm Update', 3);
  }

  const ranked = Array.from(scores.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
    .slice(0, 3);

  if (ranked.length === 0) {
    return isPrimarilyNonWind ? ['Non-Wind'] : ['Wind Farm Update'];
  }
  return ranked;
}

const ENTITY_FEATURE_PATTERNS: {
  key: string;
  label: string;
  pattern: RegExp;
}[] = [
  { key: 'entity:hai_long', label: 'Hai Long / 海龍', pattern: /海龍|Hai Long/i },
  { key: 'entity:fengmiao', label: 'Fengmiao / 渢妙', pattern: /渢妙|Fengmiao/i },
  { key: 'entity:greater_changhua', label: 'Greater Changhua / 大彰化', pattern: /大彰化|Greater Changhua/i },
  { key: 'entity:formosa', label: 'Formosa / 海洋風電', pattern: /海洋風電|Formosa\s*[1-4]?/i },
  { key: 'entity:yunneng', label: 'Yunneng / 允能', pattern: /允能|Yunneng/i },
  { key: 'entity:zhong_neng', label: 'Zhong Neng / 中能', pattern: /中能|Zhong Neng/i },
  { key: 'entity:changfang_xidao', label: 'Changfang-Xidao / 彰芳西島', pattern: /彰芳|西島|Changfang|Xidao/i },
  { key: 'entity:taipower_p2', label: 'Taipower Phase 2 / 台電二期', pattern: /台電二期/i },
  { key: 'entity:haisheng', label: 'Haisheng / 海盛', pattern: /海盛/i },
  { key: 'entity:haiding', label: 'Haiding / 海鼎', pattern: /海鼎/i },
  { key: 'entity:orsted', label: 'Ørsted / 沃旭', pattern: /沃旭|Orsted|Ørsted/i },
  { key: 'entity:synera', label: 'Synera / 風睿', pattern: /風睿|Synera/i },
  { key: 'entity:cip', label: 'CIP / 哥本哈根基礎建設', pattern: /\bCIP\b|哥本哈根基礎建設/i },
  { key: 'entity:northland', label: 'Northland / 北陸能源', pattern: /北陸能源|Northland/i },
  { key: 'entity:rwe', label: 'RWE / 萊茵', pattern: /\bRWE\b|萊茵/i },
  { key: 'entity:edf', label: 'EDF / 法電', pattern: /\bEDF\b|法國電力|法電/i },
  { key: 'entity:corio', label: 'Corio / 科理歐', pattern: /Corio|科理歐/i },
  { key: 'entity:jera', label: 'JERA / 捷熱', pattern: /\bJERA\b|捷熱/i },
  { key: 'entity:century_wind', label: 'Century Wind / 世紀鋼', pattern: /世紀鋼|世紀風電|世紀能源|Century Wind|Century Energy/i },
  { key: 'entity:shinfox', label: 'Shinfox / 森崴', pattern: /森崴|Shinfox/i },
  { key: 'entity:yeong_guan', label: 'Yeong Guan / 永冠', pattern: /永冠|Yeong Guan/i },
  { key: 'entity:dong_fang', label: 'Dong Fang / 東方風能', pattern: /東方風能|Dong Fang|Orient Wind Power|Orient Adventurer/i },
  { key: 'entity:pkr', label: 'PKR Offshore / 嘉時航運', pattern: /嘉時航運|MP Wind Archer|\bPKR\b/i },
  { key: 'entity:cdwe', label: 'CDWE / 台船環海', pattern: /台船環海|台船|\bCSBC\b|\bCDWE\b/i },
  { key: 'entity:hsinda', label: 'Hsinda Marine / 興達海基', pattern: /興達海基/i },
  { key: 'entity:swancor', label: 'Swancor / 上緯', pattern: /上緯|Swancor/i },
  { key: 'entity:tien_li', label: 'Tien Li / 天力', pattern: /天力/i },
  { key: 'entity:walsin', label: 'Walsin & NKT / 華新麗華', pattern: /華新麗華|華新|\bNKT\b/i },
  { key: 'entity:fortune_elec', label: 'Fortune Electric / 華城', pattern: /華城/i },
  { key: 'entity:teco', label: 'TECO / 東元', pattern: /東元/i },
  { key: 'entity:chem', label: 'CHEM / 中興電', pattern: /中興電/i },
  { key: 'entity:zonal_dev', label: 'Zonal Dev / 區塊開發', pattern: /區塊開發|R3\.[1234]|3-[1234]/i },
  { key: 'entity:localization', label: 'Localization / 國產化', pattern: /國產化|localization|local content/i },
  { key: 'entity:moea_ea', label: 'MOEA & EA / 經濟部能源署', pattern: /經濟部|能源署|產發署|\bMOEA\b/i },
  { key: 'entity:motcmpb_fa', label: 'MOTCMPB & FA / 航港局·漁業署', pattern: /航港局|漁業署|礙航公告/i },
  { key: 'entity:moenv', label: 'MOENV EIA / 環境部環評', pattern: /環境部|環評/i },
  { key: 'entity:taipower', label: 'Taipower / 台電', pattern: /台電|Taipower/i },
  { key: 'entity:tsmc', label: 'TSMC / 台積電', pattern: /台積電|\bTSMC\b/i },
  { key: 'entity:cppa', label: 'CPPA & T-REC / 購售電與憑證', pattern: /CPPA|\bPPA\b|購售電|綠電交易|企業購電|綠電轉供|T-REC|再生能源憑證|RE100/i },
  { key: 'entity:floating', label: 'Floating Wind / 浮動式', pattern: /浮動式|浮式風|floating\s+(?:offshore\s+)?wind/i },
  { key: 'entity:ports', label: 'Ports / 港口基建', pattern: /台中港|台北港|興達港|高雄港|安平港|馬公港/i },
  { key: 'entity:solar_pv', label: 'Solar PV / 太陽能光電', pattern: /太陽能|太陽光電|光電|太陽光|メガソーラー|태양광|solar|photovoltaic/i },
  { key: 'entity:nuclear', label: 'Nuclear / 核能', pattern: /核電|核能|原発|原子力|원전|nuclear/i },
  { key: 'entity:hydro', label: 'Hydro / 水力', pattern: /水力|抽蓄|수력|양수|hydropower|hydroelectric/i },
  // Japan entities & projects
  { key: 'entity:tepco', label: 'TEPCO / 東京電力', pattern: /\bTEPCO\b|東京電力|東電/i },
  { key: 'entity:renova', label: 'Renova / レノバ', pattern: /\bRenova\b|レノバ/i },
  { key: 'entity:mitsubishi', label: 'Mitsubishi / 三菱商事', pattern: /Mitsubishi|三菱商事/i },
  { key: 'entity:marubeni', label: 'Marubeni / 丸紅', pattern: /Marubeni|丸紅/i },
  { key: 'entity:sumitomo', label: 'Sumitomo / 住友商事', pattern: /Sumitomo|住友商事/i },
  { key: 'entity:eneos', label: 'ENEOS', pattern: /\bENEOS\b/i },
  { key: 'entity:meti', label: 'METI / 経産省', pattern: /\bMETI\b|経産省|経済産業省/i },
  { key: 'entity:akita', label: 'Akita / 秋田', pattern: /\bAkita\b|Noshiro|Yurihonjo|秋田|能代|由利本荘/i },
  { key: 'entity:choshi', label: 'Choshi / 銚子', pattern: /\bChoshi\b|銚子/i },
  { key: 'entity:ishikari', label: 'Ishikari / 石狩', pattern: /\bIshikari\b|石狩/i },
  { key: 'entity:goto', label: 'Goto / 五島', pattern: /\bGoto\b|五島/i },
  // Korea entities & projects
  { key: 'entity:kepco', label: 'KEPCO / 한전', pattern: /\bKEPCO\b|한전|한국전력/i },
  { key: 'entity:doosan', label: 'Doosan / 두산에너빌리티', pattern: /\bDoosan\b|두산에너빌리티/i },
  { key: 'entity:hanwha_ocean', label: 'Hanwha Ocean / 한화오션', pattern: /Hanwha Ocean|한화오션/i },
  { key: 'entity:sk_eco_eternix', label: 'SK / SK이터닉스·에코플랜트', pattern: /SK ecoplant|SK eternix|SK에코플랜트|SK이터닉스/i },
  { key: 'entity:cs_wind', label: 'CS Wind / 씨에스윈드', pattern: /CS Wind|씨에스윈드/i },
  { key: 'entity:seah_wind', label: 'SeAH Wind / 세아윈드', pattern: /SeAH Wind|세아윈드/i },
  { key: 'entity:equinor', label: 'Equinor / 에퀴노르', pattern: /\bEquinor\b|에퀴노르/i },
  { key: 'entity:motie', label: 'MOTIE / 산업부', pattern: /\bMOTIE\b|산업통상자원부|산업부/i },
  { key: 'entity:sinan', label: 'Sinan / 신안', pattern: /\bSinan\b|\bShinan\b|신안/i },
  { key: 'entity:anma', label: 'Anma / 안마', pattern: /\bAnma\b|안마/i },
  { key: 'entity:ulsan', label: 'Ulsan / 울산', pattern: /\bUlsan\b|울산|반딧불이|Bandibuli|Firefly/i },
  // Global OEMs, developers & authorities
  { key: 'entity:siemens_gamesa', label: 'Siemens Gamesa', pattern: /Siemens Gamesa/i },
  { key: 'entity:vestas', label: 'Vestas', pattern: /\bVestas\b/i },
  { key: 'entity:ge_vernova', label: 'GE Vernova', pattern: /GE Vernova/i },
  { key: 'entity:mingyang', label: 'Mingyang / 明陽', pattern: /Mingyang|Ming Yang|明陽/i },
  { key: 'entity:vattenfall', label: 'Vattenfall', pattern: /Vattenfall/i },
  { key: 'entity:boem', label: 'BOEM', pattern: /\bBOEM\b/i },
  { key: 'entity:crown_estate', label: 'Crown Estate', pattern: /Crown Estate/i },
];

function extractArticleFeatures(
  title: string,
  summary: string,
  source: string,
  topics: TopicTag[]
): ArticleFeature[] {
  const features: ArticleFeature[] = [];
  const coreTitle = stripSourceSuffix(title);
  const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = summary.replace(new RegExp(escapedSource + '$'), '').trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  for (const ent of ENTITY_FEATURE_PATTERNS) {
    if (ent.pattern.test(coreText)) {
      features.push({ key: ent.key, label: ent.label, kind: 'entity' });
    }
  }

  for (const topic of topics) {
    features.push({ key: `topic:${topic}`, label: topic, kind: 'topic' });
  }

  if (source) {
    features.push({ key: `source:${source}`, label: source, kind: 'source' });
  }

  return features;
}

const TIER_1_ORIGINALS =
  /^(中央社|經濟日報|工商時報|自由時報|自由財經|TechNews|科技新報|Reccessary|報導者|公視新聞網|公視|太報|民報|Taipei Times|Focus Taiwan|Taiwan News|Taiwan Today|TaiwanPlus|Taiwan Business Topics|CommonWealth|上下游|EnergyOMNI|POXA|T-REC|經濟部能源署|風力發電單一服務窗口|交通部航港局|Offshore Wind|OffshoreWind|Korea Wind Intelligence|WindTAIWAN|reNEWS|Recharge|Windpower Monthly|WindEurope|4C Offshore|GWEC|REVE|Windfair|Windpower Engineering|Windpowernl|CleanTechnica|gCaptain|Splash247|Canary Media|Heatmap News|Utility Dive|T&D World|Energy-Storage\.News|EnergyTrend|環境資訊中心|天下雜誌|今周刊|數位時代|風傳媒|鏡週刊|財訊|遠見|DIGITIMES|鉅亨網|MoneyDJ|ETtoday|TVBS|民視|Windtech|Reuters|Bloomberg|BloombergNEF|Nikkei Asia|Financial Times|AP News|Wood Mackenzie|Rystad Energy|S&P Global|Carbon Brief|Energy Monitor|EnergyConnects|OE Digital|Offshore Magazine|Offshore Technology|Power Technology|NS Energy|Energy Voice|Current News|Clean Energy Wire|Euractiv|Riviera|Maritime Executive|MarineLink|ShipUniverse|Lloyd's List|TradeWinds|Seatrade Maritime|E&E News|Inside Climate News|POWER Magazine|RTO Insider|Latitude Media|The New York Times|日本経済新聞|日経|日経xTECH|日刊工業新聞|NHK|朝日新聞|読売新聞|毎日新聞|電気新聞|環境ビジネス|Smart Japan|スマートジャパン|Nikkei|The Japan Times|Japan Times|Kyodo|JWPA|Korea Herald|Korea Times|Business Korea|Yonhap|연합뉴스|한국경제|매일경제|서울경제|머니투데이|세계일보|시사저널e|뉴스타파|정책브리핑|전자신문|전기신문|투데이에너지|이투뉴스|에너지신문|에너지경제신문|에너지데일리)/i;
const AGGREGATORS =
  /yahoo|line today|msn|pchome|cmoney|股市爆料|聚財網|中時新聞網|match生活網|yam|ライブドア|livedoor|naver|네이버/i;

function getSourcePriority(source: string): number {
  if (AGGREGATORS.test(source)) return 1;
  if (TIER_1_ORIGINALS.test(source)) return 3;
  return 2;
}

function extractCoreHeadline(title: string): string {
  let t = title.trim();
  // Remove leading stock ticker tags like "2330 台積電 - "
  t = t.replace(/^\d{4}\s+[^\s-]+\s*-\s*/, '');
  const parts = t.split(/\s+-\s+|\s*\|\s*/);
  if (parts.length > 1) {
    t = parts[0].trim();
    t = t.replace(/-[^-]*$/, (m) => (m.length < 15 ? '' : m)).trim();
  }
  return t
    .replace(/^【[^】]+】/, '')
    .replace(/^《[^》]+》/, '')
    .replace(/^\[[^\]]+\]/, '')
    .replace(/^[^》]{1,6}》/, '')
    .trim();
}

function getScriptGroup(text: string): 'zh' | 'ja' | 'ko' | 'en' {
  const koCount = (text.match(/[\uac00-\ud7af]/g) || []).length;
  if (koCount >= 3) return 'ko';
  const jaCount = (text.match(/[\u3040-\u30ff]/g) || []).length;
  if (jaCount >= 2) return 'ja';
  const cjkCount = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  if (cjkCount >= 4) return 'zh';
  return 'en';
}

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
}

function getBigrams(str: string): Set<string> {
  const clean = normalizeText(str);
  const set = new Set<string>();
  for (let i = 0; i < clean.length - 1; i++) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

const EN_STOP_WORDS = new Set([
  'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'or', 'with',
  'by', 'as', 'is', 'are', 'taiwan', 'japan', 'korea', 'south', 'offshore', 'wind', 'farm', 'project',
  'power', 'energy', 'news',
]);

function getEnglishTokens(str: string): Set<string> {
  return new Set(
    str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1 && !EN_STOP_WORDS.has(w))
  );
}

function areSimilarHeadlines(a: string, b: string): boolean {
  const scriptA = getScriptGroup(a);
  const scriptB = getScriptGroup(b);
  if (scriptA !== scriptB) return false;

  if (scriptA !== 'en') {
    const normA = normalizeText(a);
    const normB = normalizeText(b);
    if (!normA || !normB) return false;
    if (normA === normB) return true;
    if (
      normA.length > 8 &&
      normB.length > 8 &&
      (normA.includes(normB) || normB.includes(normA))
    ) {
      return true;
    }
    const setA = getBigrams(a);
    const setB = getBigrams(b);
    if (setA.size === 0 || setB.size === 0) return false;
    let inter = 0;
    for (const bg of setA) {
      if (setB.has(bg)) inter++;
    }
    return (2 * inter) / (setA.size + setB.size) >= 0.58;
  } else {
    const normA = normalizeText(a);
    const normB = normalizeText(b);
    if (normA === normB) return true;
    const tokA = getEnglishTokens(a);
    const tokB = getEnglishTokens(b);
    if (tokA.size < 2 || tokB.size < 2) return false;
    let inter = 0;
    for (const t of tokA) {
      if (tokB.has(t)) inter++;
    }
    const jaccard = inter / (tokA.size + tokB.size - inter);
    return jaccard >= 0.45 && inter >= 2;
  }
}

export const BLOCKED_PRC_SOURCES =
  /大公文匯|香港商報|香港商报|文匯報|大公報|新華|人民網|環球網|央視|澎湃|觀察者|中評社|香港01|東方財富|新浪|搜狐|網易|騰訊|鷹眼觀察|經濟通|etnet|信報|星島|明報|財聯社|證券時報|每日經濟新聞|第一財經|界面新聞|智通財經|格隆匯/i;
export const PRC_ONLY_TERMS =
  /海上風電|中廣核|三峽集團|國家電投|華能|大唐|華電|國家能源集團|龍源電力|明陽智能|金風科技|遠景能源|東方電氣|運達股份|上海電氣|十四五|十五五|深圳|廣東|江蘇|陽江|揭陽|海南|遼寧|廣西|寧波|鹽城|如東|珠海|汕頭|湛江|青島|大連|渤海|東海風電/i;
export const TW_STRONG_ENTITIES =
  /海龍|Hai Long|渢妙|Fengmiao|海洋風電|Formosa|海能|允能|Yunneng|彰芳|西島|大彰化|Greater Changhua|中能|Zhong Neng|台電二期|海盛|又德|北能|海鼎|能源署|產發署|經濟部|航港局|海保署|漁業署|環境部|標檢局|憑證中心|T-REC|台電|Taipower|區塊開發|R3\.1|R3\.2|R3\.3|3-1|3-2|3-3|3-4|國產化|躉購|融保|台中港|台北港|興達港|高雄港|安平港|馬公港|彰化|苗栗|雲林|澎湖|嘉義|大南科|世紀鋼|世紀風電|世紀能源|Century Wind|Century Energy|台船|CSBC|森崴|Shinfox|永冠|Yeong Guan|東方風能|Dong Fang|Orient Wind Power|Orient Adventurer|嘉時航運|MP Wind Archer|上緯|Swancor|興達海基|天力|金豐|東元|中興電|士林電機|華新麗華|北陸能源|Northland|哥本哈根基礎建設|萊茵|台積電|TSMC|華城|亞力|大亞|華新|兆豐|中鋼|星能|歐商|歐洲商會|\bECCT\b|賴建信|POXA|EnergyOMNI|綠電轉供|綠電交易|企業購電/i;
export const TW_GEO = /台灣|臺灣|Taiwan|中華民國/i;
export const TW_PUBLISHER =
  /^(中央社|經濟日報|工商時報|自由時報|自由財經|TechNews|科技新報|Reccessary|報導者|公視新聞網|公視|太報|民報|TNL|The News Lens|關鍵評論網|Taipei Times|Focus Taiwan|Taiwan News|Taiwan Today|TaiwanPlus|Taiwan Business Topics|CommonWealth|上下游|News&Market|EnergyOMNI|POXA|T-REC|經濟部能源署|風力發電單一服務窗口|交通部航港局|優分析|UAnalyze|EnergyTrend|環境資訊中心|天下雜誌|今周刊|數位時代|風傳媒|鏡週刊|鏡新聞|三立|SETN|ETtoday|TVBS|民視|鉅亨網|Anue|財訊|遠見|經理人|Inside|DIGITIMES|中時新聞網|UDN|NOWnews|人間福報|商傳媒|壹蘋|MoneyDJ|中國時報|中時|旺得富|Rti|中央廣播|BigGo|聚財網|CMoney|WindTAIWAN|蕃新聞|yam|Yahoo)/i;
export const FOREIGN_GEO =
  /中國|大陸|廣東|江蘇|浙江|福建|山東|陽江|揭陽|深圳|海南|遼寧|廣西|香港|澳門|美國|紐澤西|川普|新英格蘭|麻州|紐約|英國|蘇格蘭|愛爾蘭|北海|波蘭|波羅的海|德國|荷蘭|丹麥|法國|挪威|比利時|歐洲|歐盟|日本|韓國|南韓|越南|菲律賓|澳洲|印度|紐西蘭|United States|New Jersey|New England|Massachusetts|New York|Trump|Britain|North Sea|Europe|Germany|Denmark|Ireland|Poland|Baltic|Norway|Belgium|Netherlands|France|South Korea|Australia|Philippines|Japan|Korea|Vietnam|China|Guangdong|Scotland/i;

function stripSourceSuffix(title: string): string {
  const parts = title.trim().split(/\s+-\s+|\s*\|\s*/);
  return parts.length > 1 ? parts[0].trim() : title.trim();
}

function scoreTaiwanRelevance(article: {
  title: string;
  source: string;
  summary: string;
}): number {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return -99;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !TW_GEO.test(coreText) &&
    !TW_STRONG_ENTITIES.test(coreText)
  ) {
    return -99;
  }

  let score = 0;
  if (TW_STRONG_ENTITIES.test(coreText)) score += 3;
  if (TW_GEO.test(coreText)) score += 2;
  if (TW_PUBLISHER.test(article.source)) score += 2;

  const hasTwInTitle =
    TW_STRONG_ENTITIES.test(coreTitle) || TW_GEO.test(coreTitle);
  if (FOREIGN_GEO.test(coreTitle) && !hasTwInTitle) {
    score -= 4;
  }

  return score;
}

export const JP_STRONG_ENTITIES =
  /秋田沖|能代|由利本荘|銚子|石狩|五島|村上|胎内|男鹿|潟上|八峰|江島|西海|檜山|松前|遊佐|いすみ|経産省|経済産業省|再エネ海域利用法|促進区域|有望区域|東京電力|東電|関西電力|東北電力|九州電力|電源開発|\bTEPCO\b|\bJERA\b|レノバ|\bRenova\b|三菱商事|丸紅|住友商事|\bENEOS\b|グリーンパワーインベストメント|Akita|Noshiro|Yurihonjo|Choshi|Ishikari|Goto|Murakami|Tainai|Saikai|Oga|Happo|\bMETI\b|J-POWER|JWPA|日本風力発電協会/i;
export const JP_GEO =
  /日本|秋田|北海道|長崎|千葉|新潟|青森|山形|福岡|佐賀|茨城|東京|Japan|Japanese/i;
export const JP_PUBLISHER =
  /^(日本経済新聞|日経|日経xTECH|日経クロステック|日刊工業新聞|Newswitch|NHK|朝日新聞|読売新聞|毎日新聞|産経|時事通信|共同通信|電気新聞|環境ビジネス|Smart Japan|スマートジャパン|SOLAR JOURNAL|MONOist|Nikkei|The Japan Times|Japan Times|Kyodo|Renewable Energy Institute|JWPA|Yahoo!ニュース|秋田朝日放送|エネルギーフォーラム)/i;
const FOREIGN_FOR_JP =
  /台湾|臺灣|Taiwan|中国|大陸|China|韓国|南韓|South Korea|Korea|米国|アメリカ|United States|Trump|英国|イギリス|Britain|スコットランド|ポーランド|ドイツ|デンマーク|ノルウェー|オランダ|フランス|ベルギー|欧州|North Sea|Europe|Germany|Denmark|Norway|Poland|Vietnam|ベトナム|Australia|オーストラリア|Philippines|フィリピン/i;

function scoreJapanRelevance(article: {
  title: string;
  source: string;
  summary: string;
}): number {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return -99;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !JP_GEO.test(coreText) &&
    !JP_STRONG_ENTITIES.test(coreText)
  ) {
    return -99;
  }

  let score = 0;
  if (JP_STRONG_ENTITIES.test(coreText)) score += 3;
  if (JP_GEO.test(coreText)) score += 2;
  if (JP_PUBLISHER.test(article.source)) score += 2;

  const hasJpInTitle =
    JP_STRONG_ENTITIES.test(coreTitle) || JP_GEO.test(coreTitle);
  if (FOREIGN_FOR_JP.test(coreTitle) && !hasJpInTitle) {
    score -= 4;
  }

  return score;
}

export const KR_STRONG_ENTITIES =
  /신안|안마|울산|전남|태안|보령|영광|완도|여수|군산|인천|고창|부안|반딧불이|귀신고래|해울이|두산에너빌리티|한전|한국전력|한화오션|SK에코플랜트|SK이터닉스|씨에스윈드|세아윈드|에퀴노르|산업통상자원부|산업부|해상풍력 특별법|Sinan|Shinan|Anma|Jeonnam|Ulsan|Boryeong|Haeundae|Bandibuli|Firefly|Haewuli|\bKEPCO\b|\bDoosan\b|Hanwha Ocean|CS Wind|SeAH Wind|\bMOTIE\b|Korea Wind/i;
export const KR_GEO =
  /한국|대한민국|국내|Korea|South Korea|Korean/i;
export const KR_PUBLISHER =
  /^(Korea Wind Intelligence|Korea Herald|The Korea Herald|Korea Times|Business Korea|Yonhap|연합뉴스|한국경제|매일경제|서울경제|머니투데이|세계일보|시사저널e|뉴스타파|정책브리핑|조선일보|중앙일보|동아일보|전자신문|전기신문|투데이에너지|이투뉴스|에너지신문|에너지경제신문|에너지데일리|비즈니스포스트|뉴시스|뉴스토마토|쿠키뉴스)/i;
const FOREIGN_FOR_KR =
  /대만|台灣|臺灣|Taiwan|일본|日本|Japan|중국|中國|大陸|China|미국|美國|United States|Trump|영국|英國|Britain|폴란드|독일|덴마크|노르웨이|네덜란드|프랑스|유럽|North Sea|Europe|Germany|Denmark|Norway|Vietnam|베트남|Australia|호주|Philippines/i;

function scoreKoreaRelevance(article: {
  title: string;
  source: string;
  summary: string;
}): number {
  if (BLOCKED_PRC_SOURCES.test(article.source)) return -99;
  if (/Korea Wind Intelligence/i.test(article.source)) return 5;

  const coreTitle = stripSourceSuffix(article.title);
  const escapedSource = article.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cleanSum = article.summary
    .replace(new RegExp(escapedSource + '$'), '')
    .trim();
  const coreText = `${coreTitle} ${cleanSum}`;

  if (
    PRC_ONLY_TERMS.test(coreText) &&
    !KR_GEO.test(coreText) &&
    !KR_STRONG_ENTITIES.test(coreText)
  ) {
    return -99;
  }

  let score = 0;
  if (KR_STRONG_ENTITIES.test(coreText)) score += 3;
  if (KR_GEO.test(coreText)) score += 2;
  if (KR_PUBLISHER.test(article.source)) score += 2;

  const hasKrInTitle =
    KR_STRONG_ENTITIES.test(coreTitle) || KR_GEO.test(coreTitle);
  if (FOREIGN_FOR_KR.test(coreTitle) && !hasKrInTitle) {
    score -= 4;
  }

  return score;
}

const WIND_TAIWAN_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7',
};

const windTaiwanTeaserCache = new Map<
  string,
  { snippet: string; section?: string; cachedAt: number }
>();
const WIND_TAIWAN_TEASER_TTL_MS = 30 * 60 * 1000;

async function fetchWindTaiwanArticleTeaser(
  articleUrl: string
): Promise<{ snippet: string; section?: string }> {
  const cached = windTaiwanTeaserCache.get(articleUrl);
  if (cached && Date.now() - cached.cachedAt < WIND_TAIWAN_TEASER_TTL_MS) {
    return { snippet: cached.snippet, section: cached.section };
  }
  try {
    const res = await fetch(articleUrl, {
      headers: WIND_TAIWAN_HEADERS,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { snippet: '' };
    const html = await res.text();
    const secMatch = html.match(/20\d{2}\.\d{2}\.\d{2}\s*-\s*([^\s<]+)/);
    const section = secMatch?.[1]?.trim();

    const editMatch = html.match(/<div class="edit">([\s\S]*?)<\/div>/i);
    const editHtml = editMatch ? editMatch[1] : '';
    const paras = [...editHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => ({
        isEm: /^\s*<(em|i)\b/i.test(m[1]),
        text: decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ' '))
          .replace(/\s+/g, ' ')
          .trim(),
      }))
      .filter((p) => p.text.length > 20 && !p.isEm && !/^圖片來源/.test(p.text));

    const isMemberGated = /trigger-login="1"/i.test(html);
    let snippet = paras[0]?.text || '';
    if (snippet && isMemberGated) {
      snippet = `${snippet}（WindTAIWAN 會員全文）`;
    }

    if (windTaiwanTeaserCache.size >= 300) {
      const oldest = windTaiwanTeaserCache.keys().next().value;
      if (oldest) windTaiwanTeaserCache.delete(oldest);
    }
    windTaiwanTeaserCache.set(articleUrl, {
      snippet,
      section,
      cachedAt: Date.now(),
    });
    return { snippet, section };
  } catch {
    return { snippet: '' };
  }
}

async function parseWindTaiwanFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from WindTAIWAN`);
  }
  const html = await res.text();
  const cardMatches = [
    ...html.matchAll(
      /<a href="(ArticleView\.aspx\?ID=(ART\d+))">[\s\S]*?<div class="date">(\d{8})<\/div>[\s\S]*?<div class="title">([\s\S]*?)<\/div>/g
    ),
  ];

  const now = Date.now();
  const parsedCards = cardMatches.map((m) => {
    const relPath = m[1];
    const artId = m[2];
    const yyyymmdd = m[3];
    const rawTitle = decodeHtmlEntities(m[4].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();

    const yyyy = yyyymmdd.slice(0, 4);
    const mm = yyyymmdd.slice(4, 6);
    const dd = yyyymmdd.slice(6, 8);
    const twMs = Date.parse(`${yyyy}-${mm}-${dd}T09:00:00+08:00`);
    const safeMs = isNaN(twMs) ? now : Math.min(now, twMs);

    return {
      id: `windtaiwan-${artId}`,
      title: rawTitle,
      link: `https://windtaiwan.com/${relPath}`,
      pubDate: new Date(safeMs).toUTCString(),
      publishedMs: safeMs,
      isRecent: !isNaN(twMs) && now - safeMs <= FOURTEEN_DAYS_MS,
    };
  });

  // Enrich recent (<=14d) articles with their public lead summary & section tag
  const recentCards = parsedCards.filter((c) => c.isRecent);
  const teaserMap = new Map<string, { snippet: string; section?: string }>();
  await Promise.all(
    recentCards.map(async (c) => {
      const teaser = await fetchWindTaiwanArticleTeaser(c.link);
      teaserMap.set(c.link, teaser);
    })
  );

  return {
    title: 'WindTAIWAN',
    items: parsedCards.map((c) => {
      const teaser = teaserMap.get(c.link);
      return {
        guid: c.id,
        title: c.title,
        link: c.link,
        pubDate: c.pubDate,
        contentSnippet: teaser?.snippet || '',
        categories: teaser?.section ? [teaser.section] : [],
      };
    }),
  };
}

async function parseEa01WindNewsFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from EA01 Wind Portal`);
  const html = await res.text();
  const now = Date.now();
  const matches = [
    ...html.matchAll(
      /<a\s+href="(\/d0107\/NewsDetail\/[^"]+)"[^>]*title="([^"]*)"[^>]*>\s*<span>(\d{4}-\d{2}-\d{2})<\/span>/gi
    ),
  ];
  const items = matches.map((m) => {
    const link = `https://ea01.moeaea.gov.tw${m[1]}`;
    const title = decodeHtmlEntities(m[2]).replace(/\s+/g, ' ').trim();
    const ms = Date.parse(`${m[3]}T09:00:00+08:00`);
    const safeMs = isNaN(ms) ? now : Math.min(now, ms);
    return {
      guid: `ea01-${m[1]}`,
      title,
      link,
      pubDate: new Date(safeMs).toUTCString(),
      contentSnippet: '經濟部能源署「風力發電單一服務窗口」最新公告與政策資訊。',
      categories: ['Policies'],
    };
  });
  return { title: '風力發電單一服務窗口', items };
}

async function parseMoeaeaNewsHtmlFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from MOEA EA`);
  const html = await res.text();
  const now = Date.now();
  const matches = [
    ...html.matchAll(
      /<a[^>]+href="(?:\.\.\/\.\.\/populace\/news\/)?(News\.aspx\?kind=1&(?:amp;)?menu_id=41&(?:amp;)?news_id=\d+)"[^>]*>([\s\S]*?)<\/a>\s*<span[^>]*>\((\d{2,3})-(\d{2})-(\d{2})\)<\/span>/gi
    ),
  ];
  const items = matches.map((m) => {
    const rel = m[1].replace(/&amp;/g, '&');
    const title = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    const yyyy = Number(m[3]) + 1911;
    const ms = Date.parse(`${yyyy}-${m[4]}-${m[5]}T09:00:00+08:00`);
    const safeMs = isNaN(ms) ? now : Math.min(now, ms);
    return {
      guid: `moeaea-${rel}`,
      title,
      link: `https://www.moeaea.gov.tw/ECW/populace/news/${rel}`,
      pubDate: new Date(safeMs).toUTCString(),
      contentSnippet: '經濟部能源署新聞稿與再生能源政策動態。',
      categories: ['Policies'],
    };
  });
  return { title: '經濟部能源署', items };
}

async function parseStormKeywordFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from Storm Media`);
  const html = await res.text();
  const items: any[] = [];
  const seen = new Set<string>();
  const scripts = [
    ...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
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
            const cleanUrl = String(art.url).replace('storm.mg//article/', 'storm.mg/article/');
            if (seen.has(cleanUrl)) continue;
            seen.add(cleanUrl);
            items.push({
              guid: cleanUrl,
              title: decodeHtmlEntities(String(art.headline)).trim(),
              link: cleanUrl,
              pubDate: art.datePublished || undefined,
              contentSnippet: '風傳媒離岸風電專區報導。',
              categories: ['Wind Farm Update'],
            });
          }
        }
      }
    } catch {
      // Skip non-JSON or unrelated schema blocks
    }
  }
  return { title: '風傳媒', items };
}

async function parseEnergyOmniFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from EnergyOMNI`);
  const html = await res.text();
  const now = Date.now();
  const anchors = [
    ...html.matchAll(
      /<a\s+href="(https:\/\/www\.energy-omni\.com\/(?:en\/)?news\/article\/[^"]+)">([\s\S]*?)<\/a>/gi
    ),
  ];
  const items: any[] = [];
  const seen = new Set<string>();
  for (const m of anchors) {
    const link = m[1];
    if (seen.has(link)) continue;
    const body = m[2];
    const dateMatch = body.match(/<span class="date[^"]*">([^<]+)<\/span>/i);
    const titleMatch = body.match(/<span class="itemTitle[^"]*">([\s\S]*?)<\/span>/i);
    if (!dateMatch || !titleMatch) continue;
    seen.add(link);
    const contentMatch = body.match(/<span class="content[^"]*">([\s\S]*?)<\/span>/i);
    const parsedMs = Date.parse(dateMatch[1].replace(/\./g, '').trim());
    if (isNaN(parsedMs)) continue;
    const safeMs = Math.min(now, parsedMs + 9 * 3600 * 1000);
    items.push({
      guid: link,
      title: decodeHtmlEntities(titleMatch[1].replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim(),
      link,
      pubDate: new Date(safeMs).toUTCString(),
      contentSnippet: contentMatch
        ? decodeHtmlEntities(contentMatch[1].replace(/<[^>]+>/g, ' '))
            .replace(/\s+/g, ' ')
            .trim()
        : '',
      categories: [],
    });
  }
  return { title: 'EnergyOMNI 全能源', items };
}

async function parsePoxaFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from POXA Energy`);
  const html = await res.text();
  const now = Date.now();
  const matches = [...html.matchAll(/<a\s+href="(\/report\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
  const items: any[] = [];
  const seen = new Set<string>();
  for (const m of matches.slice(0, 25)) {
    const link = `https://info.poxa.io${m[1]}`;
    if (seen.has(link)) continue;
    const h2 = m[2].match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    if (!h2) continue;
    const rawTitle = decodeHtmlEntities(h2[1].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    const dateMatch = rawTitle.match(/^(\d{4})\/(\d{2})\/(\d{2})\s*/);
    if (!dateMatch) continue;
    seen.add(link);
    const title = rawTitle.slice(dateMatch[0].length).trim() || rawTitle;
    const pMatch = m[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const ms = Date.parse(`${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}T09:00:00+08:00`);
    const safeMs = isNaN(ms) ? now : Math.min(now, ms);
    items.push({
      guid: link,
      title,
      link,
      pubDate: new Date(safeMs).toUTCString(),
      contentSnippet: pMatch
        ? decodeHtmlEntities(pMatch[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
        : '',
      categories: ['CPPA'],
    });
  }
  return { title: 'POXA Energy', items };
}

async function parseReccessaryFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from Reccessary`);
  const html = await res.text();
  const now = Date.now();
  const matches = [
    ...html.matchAll(/<a\s+href="(\/zh-tw\/news\/[^"]+)"\s+class="item"[^>]*>([\s\S]*?)<\/a>/gi),
  ];
  const items: any[] = [];
  for (const m of matches) {
    const link = `https://www.reccessary.com${m[1]}`;
    const body = m[2];
    const dateMatch = body.match(/<i\s+class="date">(\d{4}-\d{2}-\d{2})<\/i>/i);
    const nameMatch = body.match(/<h3\s+class="name">([\s\S]*?)<\/h3>/i);
    if (!dateMatch || !nameMatch) continue;
    const sumMatch = body.match(/<div\s+class="summary">([\s\S]*?)<\/div>/i);
    const ms = Date.parse(`${dateMatch[1]}T09:00:00+08:00`);
    const safeMs = isNaN(ms) ? now : Math.min(now, ms);
    items.push({
      guid: link,
      title: decodeHtmlEntities(nameMatch[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(),
      link,
      pubDate: new Date(safeMs).toUTCString(),
      contentSnippet: sumMatch
        ? decodeHtmlEntities(sumMatch[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
        : '',
      categories: ['CPPA'],
    });
  }
  return { title: 'Reccessary', items };
}

async function parseTrecFeed(url: string) {
  const res = await fetch(url, {
    headers: WIND_TAIWAN_HEADERS,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from T-REC`);
  const html = await res.text();
  const now = Date.now();
  const matches = [
    ...html.matchAll(
      /<a\s+href="(https?:\/\/www\.trec\.org\.tw\/(?:hot-news|activity)\/(\d{4}-\d{2}-\d{2})[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi
    ),
  ];
  const items: any[] = [];
  const seen = new Set<string>();
  for (const m of matches) {
    const link = m[1];
    if (seen.has(link)) continue;
    seen.add(link);
    const title = decodeHtmlEntities(m[3].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!title) continue;
    const ms = Date.parse(`${m[2]}T09:00:00+08:00`);
    const safeMs = isNaN(ms) ? now : Math.min(now, ms);
    items.push({
      guid: link,
      title,
      link,
      pubDate: new Date(safeMs).toUTCString(),
      contentSnippet: '國家再生能源憑證中心（T-REC）最新消息與綠電憑證動態。',
      categories: ['CPPA'],
    });
  }
  return { title: 'T-REC 憑證中心', items };
}

const feedCache = new Map<string, { data: any; timestamp: number }>();
const inFlightFeeds = new Map<string, Promise<any>>();
const FEED_CACHE_TTL_MS = 2 * 60 * 1000;

async function parseWithRetry(parser: Parser, url: string) {
  const cached = feedCache.get(url);
  if (cached && Date.now() - cached.timestamp < FEED_CACHE_TTL_MS) {
    return cached.data;
  }
  const existing = inFlightFeeds.get(url);
  if (existing) {
    return await existing;
  }

  const promise = (async () => {
    try {
      let data: any;
      if (/^https:\/\/(?:www\.)?windtaiwan\.com\/Article\.aspx/i.test(url)) {
        data = await parseWindTaiwanFeed(url);
      } else if (/^https:\/\/ea01\.moeaea\.gov\.tw\/d0107\/News/i.test(url)) {
        data = await parseEa01WindNewsFeed(url);
      } else if (/^https:\/\/(?:www\.)?moeaea\.gov\.tw\/ECW\/populace\/news\/News\.aspx/i.test(url)) {
        data = await parseMoeaeaNewsHtmlFeed(url);
      } else if (/^https:\/\/(?:www\.)?storm\.mg\/keyword\//i.test(url)) {
        data = await parseStormKeywordFeed(url);
      } else if (/^https:\/\/(?:www\.)?energy-omni\.com\/(?:en\/)?news\/categories/i.test(url)) {
        data = await parseEnergyOmniFeed(url);
      } else if (/^https:\/\/info\.poxa\.io\/?$/i.test(url)) {
        data = await parsePoxaFeed(url);
      } else if (/^https:\/\/(?:www\.)?reccessary\.com\/zh-tw\/news\/list\//i.test(url)) {
        data = await parseReccessaryFeed(url);
      } else if (/^https:\/\/(?:www\.)?trec\.org\.tw\/hot-news/i.test(url)) {
        data = await parseTrecFeed(url);
      } else {
        try {
          data = await parser.parseURL(url);
        } catch (err: any) {
          if (String(err?.message || '').includes('429')) {
            await new Promise((r) => setTimeout(r, 1200));
            data = await parser.parseURL(url);
          } else {
            throw err;
          }
        }
      }
      feedCache.set(url, { data, timestamp: Date.now() });
      return data;
    } finally {
      inFlightFeeds.delete(url);
    }
  })();

  inFlightFeeds.set(url, promise);
  return await promise;
}

function expandFeedUrlsForDays(feedUrls: string[], days: 7 | 14): string[] {
  if (days !== 14) return feedUrls;
  return feedUrls.map((rawUrl) => {
    if (!rawUrl.startsWith('https://news.google.com/rss/search?')) {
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
  });
}

async function fetchArticles(
  feedUrls: string[],
  options: { regionFilter?: 'taiwan' | 'japan' | 'korea'; maxAgeDays?: 7 | 14 } = {}
) {
  const maxAgeDays: 7 | 14 = options.maxAgeDays === 14 ? 14 : 7;
  const maxAgeMs = maxAgeDays === 14 ? FOURTEEN_DAYS_MS : SEVEN_DAYS_MS;
  const resolvedFeedUrls = expandFeedUrlsForDays(feedUrls, maxAgeDays);

  const parser = new Parser({
    timeout: 10000,
    customFields: {
      item: [['a10:updated', 'a10Updated']],
    },
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    },
  });

  // Fetch in gentle batches to avoid Google News rate-limiting (HTTP 429)
  const results: PromiseSettledResult<any>[] = [];
  const batchSize = 6;
  for (let i = 0; i < resolvedFeedUrls.length; i += batchSize) {
    const batch = resolvedFeedUrls.slice(i, i + batchSize);
    const batchResults = await Promise.allSettled(
      batch.map((url) => parseWithRetry(parser, url))
    );
    results.push(...batchResults);
    if (i + batchSize < resolvedFeedUrls.length) {
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  const feeds: { feedUrl: string; data: any }[] = [];
  let failedFeedCount = 0;

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    if (result.status === 'fulfilled') {
      feeds.push({ feedUrl: resolvedFeedUrls[i], data: result.value });
    } else {
      failedFeedCount++;
      console.warn(`[news-agent] Feed failed: ${resolvedFeedUrls[i]}`);
    }
  }

  const allArticles = feeds.flatMap(({ feedUrl, data: feed }) => {
    const isDedicatedWindFeed = DEDICATED_WIND_FEED_URL.test(feedUrl);
    const isKwiFeed = /koreawindintel\.com/i.test(feedUrl);

    return (feed.items || []).map((item: any, index: number) => {
      const title = item.title ?? 'Untitled';
      const source = cleanSource(feed.title, title, feedUrl);
      const rawCategories: string[] = Array.isArray(item.categories)
        ? item.categories.map((c: any) =>
            typeof c === 'string' ? c : String(c?._ || c?.$?.term || '')
          ).filter(Boolean)
        : [];
      const isKwiWeekly =
        isKwiFeed &&
        (rawCategories.some((c) => /weekly/i.test(c)) || /^KWI Weekly:/i.test(title));
      const summary = cleanSummary(
        item.contentSnippet || item.content,
        isKwiWeekly
      );
      const language = detectLanguage(title + ' ' + summary);
      const topics = classifyArticleTopics(title, summary, rawCategories);

      const resolvedPubDate = item.pubDate || item.isoDate || item.a10Updated;
      return {
        id: item.guid ?? `${feed.title || 'source'}-${item.link || index}`,
        title,
        source,
        summary,
        link: item.link ?? '#',
        pubDate: resolvedPubDate,
        language,
        topics,
        isDedicatedWindFeed,
      };
    });
  });

  // Deduplicate exact URLs first (strip tracking query params, preserve article ID params like ?ID=ART02618)
  const TRACKING_PARAMS = new Set([
    'fbclid',
    'gclid',
    'oc',
    'ref',
    'mc_cid',
    'mc_eid',
  ]);
  const normalizeArticleUrl = (rawUrl: string): string => {
    try {
      const u = new URL(rawUrl);
      for (const key of Array.from(u.searchParams.keys())) {
        if (TRACKING_PARAMS.has(key.toLowerCase()) || /^utm_/i.test(key)) {
          u.searchParams.delete(key);
        }
      }
      u.hash = '';
      return u.toString().replace(/\/+$/, '');
    } catch {
      return rawUrl.split('#')[0].replace(/\/+$/, '');
    }
  };

  const uniqueArticlesMap = new Map<string, (typeof allArticles)[0]>();
  for (const article of allArticles) {
    if (article.link && article.link !== '#') {
      const cleanLink = normalizeArticleUrl(article.link);
      if (!uniqueArticlesMap.has(cleanLink)) {
        uniqueArticlesMap.set(cleanLink, article);
      }
    } else {
      uniqueArticlesMap.set(article.id, article);
    }
  }

  const uniqueArticles = Array.from(uniqueArticlesMap.values());
  const now = Date.now();

  // Filter within target age window (7 or 14 days) + drop junk/sidebar noise + optional regional relevance filter
  const recentArticles = uniqueArticles.filter((article) => {
    if (!article.pubDate) return false;
    const published = new Date(article.pubDate).getTime();
    if (isNaN(published)) return false;
    if (now - published > maxAgeMs) return false;

    const core = extractCoreHeadline(article.title);
    if (JUNK_TITLES.test(core)) return false;

    const fullText = `${article.title} ${article.summary}`;
    const hasWindCore = WIND_CORE_KEYWORDS.test(fullText);
    const hasNonWindEnergy = NON_WIND_ENERGY_KEYWORDS.test(fullText);
    if (
      !article.isDedicatedWindFeed &&
      !hasWindCore &&
      (!options.regionFilter || !hasNonWindEnergy)
    ) {
      return false;
    }

    // Keep mixed wind feeds (e.g. Windpower Monthly) focused on offshore/floating/OEM coverage rather than pure onshore
    if (/\bonshore\b/i.test(fullText) && !/offshore|floating/i.test(fullText)) {
      return false;
    }

    if (options.regionFilter === 'taiwan') {
      return scoreTaiwanRelevance(article) >= 2;
    }
    if (options.regionFilter === 'japan') {
      return scoreJapanRelevance(article) >= 2;
    }
    if (options.regionFilter === 'korea') {
      return scoreKoreaRelevance(article) >= 2;
    }
    return true;
  });

  // Sort descending by publication date first
  recentArticles.sort((a, b) => {
    if (!a.pubDate || !b.pubDate) return 0;
    return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
  });

  // Cluster overlapping stories from different sources (within 72h window)
  const clusters: {
    coreTitle: string;
    primaryTime: number;
    items: (typeof recentArticles)[0][];
  }[] = [];

  for (const art of recentArticles) {
    const core = extractCoreHeadline(art.title);
    const artTime = art.pubDate ? new Date(art.pubDate).getTime() : 0;
    let matchedCluster: (typeof clusters)[0] | null = null;

    for (const c of clusters) {
      if (Math.abs(artTime - c.primaryTime) > 72 * 3600 * 1000) continue;
      if (areSimilarHeadlines(core, c.coreTitle)) {
        matchedCluster = c;
        break;
      }
    }

    if (!matchedCluster) {
      clusters.push({ coreTitle: core, primaryTime: artTime, items: [art] });
    } else {
      matchedCluster.items.push(art);
    }
  }

  // Pick the highest-priority primary source per cluster and attach overlapping sources
  const deduplicatedArticles = clusters.map((cluster) => {
    const sorted = [...cluster.items].sort((a, b) => {
      const pDiff = getSourcePriority(b.source) - getSourcePriority(a.source);
      if (pDiff !== 0) return pDiff;
      const tA = a.pubDate ? new Date(a.pubDate).getTime() : 0;
      const tB = b.pubDate ? new Date(b.pubDate).getTime() : 0;
      return tB - tA;
    });

    const { isDedicatedWindFeed: _ignored, ...primary } = sorted[0];
    const mergedTopics = Array.from(
      new Set(sorted.flatMap((item) => item.topics))
    ).slice(0, 3);

    const relatedSources = sorted.slice(1).map((item) => ({
      id: item.id,
      title: item.title,
      source: item.source,
      link: item.link,
      pubDate: item.pubDate,
    }));

    const features = extractArticleFeatures(
      primary.title,
      primary.summary,
      primary.source,
      mergedTopics
    );
    const sourcePriority = getSourcePriority(primary.source);

    return relatedSources.length > 0
      ? { ...primary, topics: mergedTopics, features, sourcePriority, relatedSources }
      : { ...primary, topics: mergedTopics, features, sourcePriority };
  });

  // Re-sort final deduplicated list by publication date descending
  deduplicatedArticles.sort((a, b) => {
    if (!a.pubDate || !b.pubDate) return 0;
    return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
  });

  return {
    articles: deduplicatedArticles,
    failedFeedCount,
    totalFeeds: resolvedFeedUrls.length,
  };
}

// API Routes
app.get('/api/sources', (_req, res) => {
  const sources = buildMasterSourcesCatalog(googleNewsRss);
  const totalFeeds = sources.filter((s) => s.kind === 'feed').length;
  const totalPortals = sources.filter((s) => s.kind === 'indexed_portal').length;
  res.json({
    sources,
    totalFeeds,
    totalPortals,
  });
});

app.get('/api/articles', async (req, res) => {
  try {
    const category = (req.query.category as string) || 'taiwan';
    const forceRefresh = req.query.refresh === 'true';
    const days: 7 | 14 = req.query.days === '14' ? 14 : 7;

    let feedUrls: string[] = TAIWAN_FEEDS;
    let categoryName = 'Taiwan Offshore Wind';
    let regionFilter: 'taiwan' | 'japan' | 'korea' | undefined = 'taiwan';

    if (category === 'japan') {
      feedUrls = JAPAN_FEEDS;
      categoryName = 'Japan Offshore Wind';
      regionFilter = 'japan';
    } else if (category === 'korea') {
      feedUrls = KOREA_FEEDS;
      categoryName = 'Korea Offshore Wind';
      regionFilter = 'korea';
    } else if (category === 'global') {
      feedUrls = GLOBAL_FEEDS;
      categoryName = 'Global Offshore Wind News';
      regionFilter = undefined;
    } else if (category === 'all') {
      feedUrls = ALL_FEEDS;
      categoryName = 'All Offshore Wind Digest';
      regionFilter = undefined;
    }

    const cacheKey = `${category}:${days}d`;
    const cached = cache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return res.json(cached.data);
    }

    const { articles, failedFeedCount, totalFeeds } = await fetchArticles(
      feedUrls,
      { regionFilter, maxAgeDays: days }
    );

    const responseData = {
      category,
      categoryName,
      days,
      articles,
      failedFeedCount,
      totalFeeds,
      lastUpdated: new Date().toISOString(),
    };

    cache.set(cacheKey, {
      data: responseData,
      timestamp: Date.now(),
    });

    res.json(responseData);
  } catch (error: any) {
    console.error('Error fetching articles:', error);
    res.status(500).json({
      error: 'Failed to fetch news articles',
      message: error.message || 'Unknown error',
    });
  }
});

app.post('/api/translate-headlines', async (req, res) => {
  try {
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
      const cached = translationCache.get(item.title);
      if (cached) {
        translations[item.id] = cached;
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
          model: 'gemini-4-hydrogen',
          contents: `Translate each offshore wind & energy news headline (Traditional Chinese, Japanese, or Korean) into concise, natural English suitable for an industry news wire. Preserve company/project names accurately (e.g., 海龍 -> Hai Long, 渢妙 -> Fengmiao, 大彰化 -> Greater Changhua, 沃旭 -> Ørsted, 風睿 -> Synera, 世紀鋼/世紀風電 -> Century Iron & Steel / Century Wind Power, 森崴 -> Shinfox, 永冠 -> Yeong Guan, 東方風能 -> Dong Fang Offshore, 台船環海 -> CDWE, 台電 -> Taipower, 能源署 -> Energy Administration, 經濟部 -> MOEA, 區塊開發 -> Zonal Development, 國產化 -> localization, 洋上風力 -> offshore wind, 浮体式 -> floating, 経産省 -> METI, 東京電力 -> TEPCO, レノバ -> Renova, 三菱商事 -> Mitsubishi Corp., 丸紅 -> Marubeni, 해상풍력 -> offshore wind, 부유식 -> floating, 산업부 -> MOTIE, 한전 -> KEPCO, 두산에너빌리티 -> Doosan Enerbility, 한화오션 -> Hanwha Ocean, 씨에스윈드 -> CS Wind, 세아윈드 -> SeAH Wind, 신안 -> Sinan, 반딧불이 -> Bandibuli). Keep or strip the trailing media outlet tag cleanly, and return every item matching its exact index.\n\nInput:\n${prompt}`,
          config: {
            systemInstruction:
              'You are a specialized Taiwan, Japan, Korea & APAC offshore wind news translator. Return accurate, concise English headlines matching the input item index.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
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
            if (translationCache.size >= MAX_TRANSLATION_CACHE) {
              const firstKey = translationCache.keys().next().value;
              if (firstKey) translationCache.delete(firstKey);
            }
            translationCache.set(item.title, cleaned);
          }
        }
      }

      if (Object.keys(translations).length === 0) {
        throw new Error('Translation service returned no translated headlines.');
      }
    }

    res.json({ translations });
  } catch (error: any) {
    console.error('Error translating headlines:', error);
    const status = typeof error?.status === 'number' ? error.status : 500;
    res.status(status).json({
      error: error?.message || 'Failed to translate headlines.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd) {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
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
  });
}

startServer();
