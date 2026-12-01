import type { FeedSourceRow } from './src/types.js';

export type GoogleNewsLocale = 'en' | 'en-GB' | 'zh-TW' | 'ja' | 'ko';

export function buildMasterSourcesCatalog(
  googleNewsRss: (query: string, locale: GoogleNewsLocale) => string
): FeedSourceRow[] {
  return [
    // =========================================================================
    // 1. TAIWAN — DIRECT FEEDS & GOOGLE NEWS QUERIES
    // =========================================================================
    {
      category: 'Taiwan - Policies',
      website: 'MOEA Energy Administration News RSS (經濟部能源署 — 新聞)',
      links: 'https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1',
      description: 'Official MOEA Energy Administration news RSS covering Zonal Development (Round 3.1-3.3), FIT rates, and offshore wind policy updates.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'MOEA Energy Administration Bulletins RSS (經濟部能源署 — 公布欄)',
      links: 'https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3',
      description: 'Official Energy Administration public announcements, administrative notices, and regulatory filings.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'MOEA Energy Administration News Archive (經濟部能源署 — 新聞稿列表)',
      links: 'https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41',
      description: 'Full server-rendered press release archive with Minguo publication dates for offshore wind and renewable energy policy.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'Wind Power Single Service Window (風力發電單一服務窗口)',
      links: 'https://ea01.moeaea.gov.tw/d0107/News',
      description: 'Centralized portal for Taiwan offshore wind permits, announcements, selection rules, and developer briefings.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'Public Television Service PNN (公視新聞網)',
      links: 'https://news.pts.org.tw/xml/newsfeed.xml',
      description: 'Direct Atom feed covering national energy policy, Round 3 selection rules, local-content changes, and public-interest reporting.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'WindTAIWAN - Policy Analysis (政策解析)',
      links: 'https://windtaiwan.com/Article.aspx?cate=ARC00004',
      description: 'Bilingual trade coverage of Zonal Development rules, MOEA policies, grid allocation, and regulatory shifts (also in Korea).',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'Reccessary 綠色政策',
      links: 'https://www.reccessary.com/zh-tw/news/list/green-policy',
      description: 'Running Taiwan/Asia green policy, RE regulatory updates, and energy transition news feed.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Windfarms',
      website: 'EnergyOMNI 全能源 (繁體中文)',
      links: 'https://www.energy-omni.com/news/categories',
      description: 'Taiwan-focused clean energy news covering offshore wind farm construction milestones, grid connection, and developer updates.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Windfarms',
      website: 'EnergyOMNI (English Edition)',
      links: 'https://www.energy-omni.com/en/news/categories',
      description: 'English-language news stream covering Taiwan offshore wind farms, energy transition, and APAC developer updates.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Windfarms',
      website: 'Storm Media 風傳媒 (離岸風電專區)',
      links: 'https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB',
      description: 'Running topic feed (parsed via JSON-LD) covering Fengmiao, Hai Long, Greater Changhua, Round 3 projects, and energy politics.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Windfarms',
      website: 'Taipei Times',
      links: 'https://www.taipeitimes.com/xml/index.rss',
      description: 'English-language Taiwan daily covering offshore wind farm construction, policy, and international developer milestones.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Windfarms',
      website: 'WindTAIWAN - Focus Stories (焦點話題)',
      links: 'https://windtaiwan.com/Article.aspx?cate=ARC00001',
      description: 'Dedicated offshore wind feature reports on Taiwan and regional wind farm construction and O&M (also in Japan).',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Windfarms',
      website: 'WindTAIWAN - Latest News (最新消息)',
      links: 'https://windtaiwan.com/Article.aspx?cate=ARC00000',
      description: 'Breaking Taiwan offshore wind industry news across developers, farms, and supply chain.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'The Reporter 報導者',
      links: 'https://www.twreporter.org/a/rss2.xml',
      description: 'In-depth investigative journalism on Taiwan offshore wind localization, local suppliers, and industrial policy.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'TechNews 科技新報 / 財經新報',
      links: 'https://cdn.technews.tw/feed/',
      description: 'Direct RSS covering Century Wind Power, subsea cables, steel foundations, and renewable supply chain financials.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'TechNews 科技新報 – 能源科技 RSS',
      links: 'https://technews.tw/category/%e8%83%bd%e6%ba%90%e7%a7%91%e6%8a%80/feed/',
      description: 'Dedicated TechNews Energy Tech category RSS covering offshore wind, renewables, grid, and green power.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'Economic Daily News UDN 經濟日報',
      links: 'https://money.udn.com/rssfeed/news/1001/5591',
      description: 'Major Taiwanese financial RSS covering MOEA policy, wind farm updates, subsea cable plants (Walsin/NKT), and tenders.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Policies',
      website: 'UDN 聯合新聞網 / 經濟日報 – 產經 RSS',
      links: 'https://udn.com/rssfeed/news/2/6644',
      description: 'Direct UDN Business & Industry RSS covering MOEA energy policy, industrial tenders, and developer updates.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'Liberty Times Business 自由時報自由財經',
      links: 'https://news.ltn.com.tw/rss/business.xml',
      description: 'Direct business RSS covering Taiwan supply chain contracts, floating wind tenders, Taipower Phase 2, and green power deals.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'CNA Technology 中央社科技',
      links: 'https://feeds.feedburner.com/rsscna/technology',
      description: 'Central News Agency science, energy technology, and offshore engineering dispatches.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Supply chain',
      website: 'WindTAIWAN - Industry Dynamics (產業動態)',
      links: 'https://windtaiwan.com/Article.aspx?cate=ARC00002',
      description: 'Dedicated trade coverage of Taiwanese offshore wind suppliers, foundations, cables, and engineering firms.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Vessel',
      website: 'Maritime & Port Bureau - Navigation Warnings (交通部航港局 — 礙航公告)',
      links: 'https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483',
      description: 'Official notices to mariners detailing offshore wind vessel operations, subsea cable laying, and exclusion zones.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Vessel',
      website: 'Maritime & Port Bureau - Wind Farm Channel Safety (離岸風場航行安全)',
      links: 'https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094',
      description: 'Official Changhua wind farm channel vessel traffic service (VTS) guidelines and offshore maritime safety notices.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Vessel',
      website: 'CNA Finance 中央社產經',
      links: 'https://feeds.feedburner.com/rsscna/finance',
      description: 'Central News Agency business and maritime wire (Orient Wind Power vessels, wind farm financing, and corporate CPPAs).',
      kind: 'feed',
    },
    {
      category: 'Taiwan - CPPA / PPA / Green Power',
      website: 'POXA Energy 璞克斯能源',
      links: 'https://info.poxa.io/',
      description: 'Taiwan power trading market weekly briefings, ancillary service prices (E-dReg), AIDC power demand, and CPPA insights.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - CPPA / PPA / Green Power',
      website: 'Reccessary 綠電採購專區',
      links: 'https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1',
      description: 'Running Taiwan/Asia corporate green power procurement, RE100, and CPPA transaction news feed.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - CPPA / PPA / Green Power',
      website: 'Reccessary 再生能源',
      links: 'https://www.reccessary.com/zh-tw/news/list/re-energy',
      description: 'Running Taiwan/Asia renewable energy generation, offshore wind, and green electricity market feed.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - CPPA / PPA / Green Power',
      website: 'T-REC 國家再生能源憑證中心',
      links: 'https://www.trec.org.tw/hot-news',
      description: 'Official Taiwan Renewable Energy Certification Center updates on T-REC issuance, green markets, and CPPA rules.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Multi-Topic',
      website: 'WindTAIWAN - Expert Columns (專欄文章)',
      links: 'https://windtaiwan.com/Article.aspx?cate=FreeLancerArticl',
      description: 'Industry op-eds and policy/market commentary from Taiwan offshore wind practitioners.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (EN Broad)',
      website: 'Google News (EN-US) - Broad Taiwan Wind',
      links: googleNewsRss(
        'Taiwan ("offshore wind" OR "wind farm" OR "wind power" OR "wind energy") when:7d',
        'en'
      ),
      description: 'English coverage of Taiwan offshore wind projects, policies, and market news (last 7 days).',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (EN Projects)',
      website: 'Google News (EN-US) - Taiwan Developers & Farms',
      links: googleNewsRss(
        '("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d',
        'en'
      ),
      description: 'Tracks Hai Long, Fengmiao, Formosa 1-4, Yunneng, Zhong Neng, Ørsted, Synera, CIP, Northland, RWE, EDF, Iberdrola, Skyborn, Corio, and JERA in Taiwan.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (EN Portals)',
      website: 'Google News (EN-US) - TW & Trade EN site: Index',
      links: googleNewsRss(
        'Taiwan ("floating wind" OR "wind turbine" OR "wind energy" OR "offshore wind" OR "wind farm") ("Focus Taiwan" OR "Taipei Times" OR Taipower OR MOEA OR Orsted OR Synera OR CIP OR Northland OR Yunneng OR Fengmiao OR site:taiwannews.com.tw OR site:focustaiwan.tw OR site:windtech-international.com OR site:energy-omni.com OR site:orsted.tw OR site:cip.dk OR site:sreglobal.com OR site:yunlin-offshore.com OR site:hailongoffshorewind.com OR site:tpc-offshorewind-p2.tw OR site:linkedin.com/company/synerarenewableenergy OR site:linkedin.com/company/skyborn-renewables OR site:linkedin.com/company/hai-long-offshore-wind-project) when:7d',
        'en'
      ),
      description: 'Indexes Taiwan News, Focus Taiwan, Windtech International, EnergyOMNI, Ørsted Taiwan, CIP, SRE, Yunlin, Hai Long, Skyborn, and TPC Phase 2 portals.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (ZH Core)',
      website: 'Google News (ZH-TW) - Core 離岸風電',
      links: googleNewsRss('離岸風電 when:7d', 'zh-TW'),
      description: 'Primary Traditional Chinese offshore wind news feed across all Taiwanese media.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (Windfarms)',
      website: 'Google News (ZH-TW) - Windfarms & Floating Wind',
      links: googleNewsRss(
        '(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d',
        'zh-TW'
      ),
      description: 'Captures Taiwan wind farm updates, floating wind demonstrations, and wind generation news.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (Policies & Tender)',
      website: 'Google News (ZH-TW) - Policy, Zonal Dev & EIA',
      links: googleNewsRss(
        '(區塊開發 OR 風電國產化 OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署 OR 環境部環評) (離岸風電 OR 風力發電 OR 綠電) when:7d',
        'zh-TW'
      ),
      description: 'Tracks Round 3 Zonal Development, localization, MOEA, IDA, MOTCMPB, OCA, Fisheries Agency, and MOENV EIA reviews.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (CPPA / Finance)',
      website: 'Google News (ZH-TW) - CPPA, T-REC & Project Finance',
      links: googleNewsRss(
        '(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 綠電轉供 OR 再生能源憑證 OR T-REC OR RE100 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電 OR 綠電) when:7d',
        'zh-TW'
      ),
      description: 'Tracks green power wheeling, corporate PPAs, RE100, T-REC, syndicated loans, credit guarantees, and TSMC offtake.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (Windfarms)',
      website: 'Google News (ZH-TW) - TW Developers & Farms',
      links: googleNewsRss(
        '(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d',
        'zh-TW'
      ),
      description: 'Tracks major Taiwan developers & projects in Traditional Chinese (Ørsted, Synera, Hai Long, Fengmiao, Yunneng, Zhong Neng, CIP, RWE, EDF, etc.).',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (Supply chain)',
      website: 'Google News (ZH-TW) - Local Supply Chain & OEMs',
      links: googleNewsRss(
        '(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐 OR NKT) (風電 OR 風場 OR 離岸 OR 海底電纜) when:7d',
        'zh-TW'
      ),
      description: 'Tracks Century Wind, Hsinda Marine, Shinfox, Yeong Guan, Dong Fang, CDWE, Tien Li, Swancor, Walsin/NKT, Taya, TECO, CHEM, Fortune, Allis, Chin Fong.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (Vessel)',
      website: 'Google News (ZH-TW) - Vessels, Ports & Maritime',
      links: googleNewsRss(
        '(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 礙航公告 OR 航行安全 OR 嘉時航運 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場 OR 風電) when:7d',
        'zh-TW'
      ),
      description: 'Tracks marine engineering, WTIV/CSOV/CTV/cable-lay vessels, navigation warnings, PKR Offshore, and Taiwan wind ports.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (TW Media site:)',
      website: 'Google News (ZH-TW) - Major Financial & News Outlets',
      links: googleNewsRss(
        '(離岸風電 OR 離岸風場 OR 綠電交易) (site:ctee.com.tw OR site:udn.com OR site:money.udn.com OR site:ltn.com.tw OR site:technews.tw OR site:nownews.com OR site:storm.mg OR site:setn.com OR site:n.yam.com OR site:uanalyze.com.tw) when:7d',
        'zh-TW'
      ),
      description: 'Indexes Commercial Times (CTEE), UDN, Money UDN, LTN, TechNews, NOWnews, Storm Media, SETN, n.yam, and UAnalyze.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (TW Trade site:)',
      website: 'Google News (ZH-TW) - CNA, PTS, Reporter & Energy Press',
      links: googleNewsRss(
        '(離岸風電 OR 離岸風場 OR 綠電轉供) (site:cna.com.tw OR site:news.pts.org.tw OR site:twreporter.org OR site:reccessary.com OR site:energy-omni.com OR site:poxa.io OR site:energytrend.com.tw OR site:e-info.org.tw OR site:cw.com.tw OR site:bnext.com.tw OR site:businesstoday.com.tw) when:7d',
        'zh-TW'
      ),
      description: 'Indexes CNA, PTS, The Reporter, Reccessary, EnergyOMNI, POXA, EnergyTrend, TEIA, CommonWealth, BusinessNext, and Business Today.',
      kind: 'feed',
    },
    {
      category: 'Taiwan - Search Query (Gov/Portals site:)',
      website: 'Google News (ZH-TW) - Regulatory, EIA, MOPS & Procurement',
      links: googleNewsRss(
        '(離岸風電 OR 離岸風場 OR 綠電 OR 海底電纜 OR 礙航公告) (site:moeaea.gov.tw OR site:moenv.gov.tw OR site:motcmpb.gov.tw OR site:fa.gov.tw OR site:trec.org.tw OR site:pcc.gov.tw OR site:mops.twse.com.tw OR site:mtic.org.tw OR "政府電子採購網" OR "公開資訊觀測站" OR "國家再生能源憑證中心") when:7d',
        'zh-TW'
      ),
      description: 'Indexes MOEA EA, MOENV EIA, MOTCMPB, Fisheries Agency, T-REC, PCC e-Procurement, TWSE MOPS, and MTIC.',
      kind: 'feed',
    },

    // =========================================================================
    // 2. GLOBAL — DEDICATED WIND, MARITIME, GRID & GOOGLE NEWS QUERIES
    // =========================================================================
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'OffshoreWIND.biz (also in TW/JP/KR)',
      links: 'https://www.offshorewind.biz/feed/',
      description: 'Dedicated global offshore wind news wire (up to 50 recent items with native RSS categories).',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'Recharge News',
      links: 'https://services.rechargenews.com/api/feed/rss',
      description: 'Global offshore wind, renewable policy, and clean energy corporate news wire.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'Windpower Monthly',
      links: 'https://www.windpowermonthly.com/rss/news',
      description: 'Windpower Monthly news wire (pure onshore-only stories filtered out).',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'Windpower Engineering & Development',
      links: 'https://feeds.feedburner.com/WindpowerEngineering',
      description: 'Wind turbine engineering, blades, foundations, and offshore technology.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'CleanTechnica (Wind Energy)',
      links: 'https://cleantechnica.com/category/clean-power/wind-energy/feed/',
      description: 'Dedicated wind energy news and deployment analysis feed.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'GWEC (Global Wind Energy Council)',
      links: 'https://www.gwec.net/gwec-news/rss.xml',
      description: 'Global Wind Energy Council reports, market outlooks, and international offshore wind policy news.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'REVE (Wind Energy & EV Review)',
      links: 'https://www.evwind.es/feed',
      description: 'Global offshore wind installations, OEM announcements, and country statistics.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'Windfair',
      links: 'https://w3.windfair.net/wind-energy/news.rss',
      description: 'International wind power equipment, offshore wind projects, and supply chain wire.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'Windpowernl',
      links: 'https://windpowernl.com/feed/',
      description: 'Dutch and North Sea offshore wind farms, tenders, ports, and grid updates.',
      kind: 'feed',
    },
    {
      category: 'Global - Dedicated Wind RSS',
      website: 'WindTAIWAN - International Trends (also in TW/JP/KR)',
      links: 'https://windtaiwan.com/Article.aspx?cate=ARC00005',
      description: 'Global offshore wind trends and APAC cross-market analysis from WindTAIWAN.',
      kind: 'feed',
    },
    {
      category: 'Global - Maritime & Storage RSS',
      website: 'gCaptain',
      links: 'https://gcaptain.com/feed/',
      description: 'Maritime shipping, offshore construction vessels, WTIVs, and port news (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Maritime & Storage RSS',
      website: 'Splash247',
      links: 'https://splash247.com/feed/',
      description: 'Offshore support vessels (SOV/CSOV), shipyards, and marine contracting news (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Maritime & Storage RSS',
      website: 'Energy-Storage.News',
      links: 'https://www.energy-storage.news/feed/',
      description: 'Grid-scale BESS and offshore wind grid integration news (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Clean Energy & Grid RSS',
      website: 'Canary Media',
      links: 'https://www.canarymedia.com/rss/',
      description: 'Clean energy policy, US offshore wind supply chain, and grid transmission (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Clean Energy & Grid RSS',
      website: 'Heatmap News',
      links: 'https://heatmap.news/feeds/feed.rss',
      description: 'Climate policy, permitting, and offshore wind project economics (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Clean Energy & Grid RSS',
      website: 'Utility Dive',
      links: 'https://www.utilitydive.com/feeds/news/',
      description: 'US power markets, offshore grid interconnection, and BOEM lease coverage (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Clean Energy & Grid RSS',
      website: 'T&D World',
      links: 'https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D',
      description: 'Electric transmission, HVDC cables, and offshore substations (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Clean Energy & Grid RSS',
      website: 'Electrek',
      links: 'https://electrek.co/feed/',
      description: 'Clean energy deployment and US/European offshore wind project updates (wind-filtered).',
      kind: 'feed',
    },
    {
      category: 'Global - Search Query',
      website: 'Google News (EN-US) - Global Offshore/Floating',
      links: googleNewsRss(
        '("offshore wind" OR "floating wind") -onshore when:7d',
        'en'
      ),
      description: 'Broad global offshore and floating wind coverage (last 7 days, excluding onshore-only).',
      kind: 'feed',
    },
    {
      category: 'Global - Search Query',
      website: 'Google News (EN-GB) - Europe & UK Offshore',
      links: googleNewsRss('"offshore wind" Europe', 'en-GB'),
      description: 'UK-edition search covering North Sea, Baltic, and European offshore wind.',
      kind: 'feed',
    },
    {
      category: 'Global - Search Query',
      website: 'Google News (EN-US) - Auctions, Leases & BOEM',
      links: googleNewsRss(
        '("offshore wind" OR "floating wind") (auction OR tender OR CfD OR BOEM OR "Crown Estate" OR lease OR permitting) when:7d',
        'en'
      ),
      description: 'Tracks global offshore auctions, CfD rounds, BOEM, and Crown Estate leases.',
      kind: 'feed',
    },
    {
      category: 'Global - Search Query',
      website: 'Google News (EN-US) - Global OEMs & Developers',
      links: googleNewsRss(
        '("offshore wind" OR "wind turbine") ("Siemens Gamesa" OR Vestas OR "GE Vernova" OR Mingyang OR Goldwind OR Orsted OR Equinor OR RWE OR Iberdrola OR Vattenfall) when:7d',
        'en'
      ),
      description: 'Tracks Siemens Gamesa, Vestas, GE Vernova, Mingyang, Goldwind, Ørsted, Equinor, RWE, Iberdrola, and Vattenfall.',
      kind: 'feed',
    },
    {
      category: 'Global - Search Query (site: Index)',
      website: 'Google News (EN-US) - Cloudflare/403 Trade Press',
      links: googleNewsRss(
        '("offshore wind" OR "floating wind") (site:renews.biz OR site:windpowermonthly.com OR site:rechargenews.com OR site:4coffshore.com OR site:offshore-energy.biz OR site:theguardian.com OR site:renewableuk.com) when:7d',
        'en'
      ),
      description: 'Indexes reNEWS, Windpower Monthly, Recharge, 4C Offshore, Offshore Energy, The Guardian, and RenewableUK.',
      kind: 'feed',
    },

    // =========================================================================
    // 3. JAPAN
    // =========================================================================
    {
      category: 'Japan - Direct Energy RSS',
      website: 'Smart Japan (スマートジャパン)',
      links: 'https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml',
      description: 'ITmedia Japanese clean energy and offshore wind market/grid coverage (Japan-scored).',
      kind: 'feed',
    },
    {
      category: 'Japan - Search Query (EN Broad)',
      website: 'Google News (EN-US) - Japan Offshore Wind',
      links: googleNewsRss(
        'Japan ("offshore wind" OR "floating wind" OR "wind farm" OR "wind power") when:7d',
        'en'
      ),
      description: 'English-language news on Japanese offshore and floating wind markets.',
      kind: 'feed',
    },
    {
      category: 'Japan - Search Query (EN Consortia)',
      website: 'Google News (EN-US) - METI, Rounds & Utilities',
      links: googleNewsRss(
        '(Akita OR Noshiro OR Yurihonjo OR Choshi OR Ishikari OR Goto OR Murakami OR Saikai OR Oga OR Happo OR Enoshima OR METI OR JERA OR TEPCO OR Renova OR Marubeni OR Mitsubishi) "offshore wind" when:7d',
        'en'
      ),
      description: 'Tracks Akita, Noshiro, Choshi, Ishikari, Goto, METI, JERA, TEPCO, Renova, Marubeni, and Mitsubishi.',
      kind: 'feed',
    },
    {
      category: 'Japan - Search Query (JA Core)',
      website: 'Google News (JA) - Core 洋上風力',
      links: googleNewsRss('洋上風力', 'ja'),
      description: 'Core Japanese-language offshore wind feed across Nikkei, NHK, Denki Shimbun, and regional press.',
      kind: 'feed',
    },
    {
      category: 'Japan - Search Query (JA Deep)',
      website: 'Google News (JA) - METI Public Tenders & Consortia',
      links: googleNewsRss(
        '(洋上風力 OR 浮体式洋上風力) (経産省 OR 公募 OR 秋田 OR 長崎 OR 北海道 OR 千葉 OR 新潟 OR 青森 OR JERA OR 東京電力 OR 三菱商事 OR 丸紅 OR 住友商事 OR レノバ OR ENEOS) when:7d',
        'ja'
      ),
      description: 'Tracks Japanese floating wind, METI promotion zones, prefectural projects, and utilities/trading houses.',
      kind: 'feed',
    },

    // =========================================================================
    // 4. KOREA
    // =========================================================================
    {
      category: 'Korea - Dedicated Wind RSS',
      website: 'Korea Wind Intelligence',
      links: 'https://www.koreawindintel.com/rss/',
      description: 'Dedicated South Korean offshore wind intelligence briefings, tenders, and project trackers.',
      kind: 'feed',
    },
    {
      category: 'Korea - Direct Energy RSS',
      website: 'Electric Times (전기신문)',
      links: 'https://www.electimes.com/rss/allArticle.xml',
      description: 'South Korean power grid, renewable energy, and offshore wind industry daily (Korea-scored).',
      kind: 'feed',
    },
    {
      category: 'Korea - Direct Energy RSS',
      website: 'Energy News (에너지신문)',
      links: 'https://www.energy-news.co.kr/rss/allArticle.xml',
      description: 'Korean energy policy, KEPCO/MOTIE tenders, and offshore wind trade wire (Korea-scored).',
      kind: 'feed',
    },
    {
      category: 'Korea - Direct Energy RSS',
      website: 'Today Energy (투데이에너지)',
      links: 'https://www.todayenergy.kr/rss/allArticle.xml',
      description: 'Korean renewable energy, wind manufacturing, and policy coverage (Korea-scored).',
      kind: 'feed',
    },
    {
      category: 'Korea - Direct Energy RSS',
      website: 'E2 News (이투뉴스)',
      links: 'https://www.e2news.com/rss/allArticle.xml',
      description: 'Korean energy transition, offshore wind auctions, and developer news (Korea-scored).',
      kind: 'feed',
    },
    {
      category: 'Korea - Search Query (EN Broad)',
      website: 'Google News (EN-US) - Korea Offshore Wind',
      links: googleNewsRss(
        '("South Korea" OR Korea) ("offshore wind" OR "floating wind" OR "wind farm" OR "wind power") when:7d',
        'en'
      ),
      description: 'English-language coverage of South Korean fixed-bottom and floating offshore wind.',
      kind: 'feed',
    },
    {
      category: 'Korea - Search Query (EN OEMs)',
      website: 'Google News (EN-US) - Sinan, Ulsan, MOTIE & OEMs',
      links: googleNewsRss(
        '(Sinan OR Shinan OR Anma OR Jeonnam OR Ulsan OR Boryeong OR Haeundae OR Bandibuli OR Firefly OR KEPCO OR Doosan OR Hanwha OR Equinor OR "CS Wind" OR MOTIE) ("offshore wind" OR wind) when:7d',
        'en'
      ),
      description: 'Tracks Sinan, Anma, Jeonnam, Ulsan Firefly/Bandibuli, KEPCO, Doosan, Hanwha, Equinor, CS Wind, and MOTIE.',
      kind: 'feed',
    },
    {
      category: 'Korea - Search Query (KO Core)',
      website: 'Google News (KO) - Core 해상풍력',
      links: googleNewsRss('해상풍력 when:7d', 'ko'),
      description: 'Core Korean-language offshore wind news across national and industry press.',
      kind: 'feed',
    },
    {
      category: 'Korea - Search Query (KO Deep)',
      website: 'Google News (KO) - Floating, OEMs & Tenders',
      links: googleNewsRss(
        '(해상풍력 OR 부유식) (신안 OR 안마 OR 울산 OR 전남 OR 태안 OR 보령 OR 영광 OR 한전 OR 두산에너빌리티 OR 한화오션 OR SK에코플랜트 OR SK이터닉스 OR 씨에스윈드 OR 산업부 OR 입찰) when:7d',
        'ko'
      ),
      description: 'Tracks Korean floating wind, regional hubs, Doosan Enerbility, Hanwha Ocean, SK, CS Wind, and MOTIE auctions.',
      kind: 'feed',
    },

    // =========================================================================
    // 5. PORTALS & OUTLETS INDEXED VIA GOOGLE NEWS (site:)
    // =========================================================================
    {
      category: 'Taiwan - Policies (Indexed site:)',
      website: 'Ministry of Environment - EIA System (環境部環評書件查詢系統)',
      links: 'https://eiadoc.moenv.gov.tw/eiaweb/',
      description: 'Environmental Impact Assessment (EIA) filings, site coordinates, and review conclusions (indexed via site:moenv.gov.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Policies (Indexed site:)',
      website: 'NOWnews 今日新聞 – 財經-產業動態',
      links: 'https://www.nownews.com/cat/finance/industry/',
      description: 'Taiwanese digital daily covering Round 3 tenders, MOEA policy announcements, and EPC contractor disputes (indexed via site:nownews.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Policies (Indexed site:)',
      website: 'UDN 聯合新聞網 / 經濟日報 – 產經',
      links: 'https://udn.com/news/cate/2/6644',
      description: 'Main UDN business/industry portal covering MOEA Zonal Development roadmaps, developer exits, and Round 3.3/3.4 policies (indexed via site:udn.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Ørsted Taiwan (沃旭能源)',
      links: 'https://orsted.tw/en',
      description: 'Developer portal for Greater Changhua 1, 2a, 2b & 4 project updates, local procurement, and construction progress (indexed via site:orsted.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Copenhagen Infrastructure Partners (CIP Taiwan)',
      links: 'https://www.cip.dk/',
      description: 'Updates on Changfang & Xidao, Zhong Neng, and Fengmiao (Round 3.1/3.2) wind farms (indexed via site:cip.dk).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'SRE 風睿能源 (Synera Renewable Energy)',
      links: 'https://www.sreglobal.com/',
      description: 'Developer portal for Formosa 1, Formosa 2, Formosa 4, and Taiwan offshore wind project announcements (indexed via site:sreglobal.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'SRE 風睿 (LinkedIn)',
      links: 'https://www.linkedin.com/company/synerarenewableenergy/',
      description: 'Synera Renewable Energy official LinkedIn updates (indexed via site:linkedin.com/company/synerarenewableenergy).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Yunlin Offshore Wind (允能離岸風場)',
      links: 'https://www.yunlin-offshore.com/en',
      description: 'Official Yunneng / Yunlin offshore wind farm operations and safety updates (indexed via site:yunlin-offshore.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Skyborn Renewables (LinkedIn)',
      links: 'https://www.linkedin.com/company/skyborn-renewables/',
      description: 'Skyborn Renewables official LinkedIn updates on Yunlin and APAC offshore wind (indexed via site:linkedin.com/company/skyborn-renewables).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Hai Long Offshore Wind (海龍離岸風電)',
      links: 'https://hailongoffshorewind.com/en',
      description: 'Official Hai Long 2 & 3 offshore wind project updates, construction milestones, and CPPA announcements (indexed via site:hailongoffshorewind.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Hai Long Offshore Wind (LinkedIn)',
      links: 'https://www.linkedin.com/company/hai-long-offshore-wind-project/',
      description: 'Hai Long Offshore Wind Project official LinkedIn updates (indexed via site:linkedin.com/company/hai-long-offshore-wind-project).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Taipower Offshore Wind Phase 2 (台電離岸二期)',
      links: 'https://tpc-offshorewind-p2.tw/',
      description: 'Official Taipower Phase 2 offshore wind project portal and turbine installation updates (indexed via site:tpc-offshorewind-p2.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Windtech International',
      links: 'https://windtech-international.com/',
      description: 'International wind engineering trade press covering Taiwan Round 3.3 auctions and turbine technology (indexed via site:windtech-international.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: '三立新聞網 SETN (離岸風電專區)',
      links: 'https://www.setn.com/klist/243912',
      description: 'Running topic coverage of Taiwan offshore wind and energy transition news (indexed via site:setn.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Windfarms (Indexed site:)',
      website: 'Taiwan News (Wind farm topic)',
      links: 'https://www.taiwannews.com.tw/topic/wind%20farm',
      description: 'English-language news on Taiwan wind farms including Fengmiao and Greater Changhua (indexed via site:taiwannews.com.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Supply chain (Indexed site:)',
      website: 'TWSE Market Observation Post System (公開資訊觀測站)',
      links: 'https://mops.twse.com.tw/',
      description: 'Financial statements and material filings for listed Taiwanese wind suppliers (indexed via site:mops.twse.com.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Supply chain (Indexed site:)',
      website: 'Marine Technology Industry Innovation Zone (MTIC)',
      links: 'https://www.mtic.org.tw/',
      description: 'Taiwan offshore wind supply chain directory, GWO/certification, and R&D initiatives (indexed via site:mtic.org.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Supply chain (Indexed site:)',
      website: 'Focus Taiwan (CNA English)',
      links: 'https://focustaiwan.tw/',
      description: 'Central News Agency English service covering Taiwanese offshore wind developers and manufacturing capacity (indexed via site:focustaiwan.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Tender (Indexed site:)',
      website: 'Government e-Procurement System (政府電子採購網)',
      links: 'https://web.pcc.gov.tw/',
      description: 'Taipower offshore wind EPC, O&M, and vessel chartering tender and award notices (indexed via site:pcc.gov.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Tender (Indexed site:)',
      website: 'UAnalyze 優分析',
      links: 'https://www.uanalyze.com.tw/',
      description: 'Taiwanese equity & industry research covering subsea cable awards and supplier order backlogs (indexed via site:uanalyze.com.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Vessel (Indexed site:)',
      website: 'Fisheries Agency (農業部漁業署)',
      links: 'https://www.fa.gov.tw/',
      description: 'Marine traffic advisories, offshore wind construction schedules, and fishery notices (indexed via site:fa.gov.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Vessel (Indexed site:)',
      website: 'Commercial Times 工商時報',
      links: 'https://www.ctee.com.tw/industrynews',
      description: 'Financial and industrial daily covering offshore wind vessels (PKR, Orient Wind Power), OEMs, and developers (indexed via site:ctee.com.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Vessel (Indexed site:)',
      website: '蕃新聞 Yam News',
      links: 'https://n.yam.com/',
      description: 'Taiwanese news aggregator syndicating Taiwan News and maritime/wind industry reports (indexed via site:n.yam.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - CPPA / PPA / Green Power (Indexed site:)',
      website: 'BusinessNext 數位時代',
      links: 'https://www.bnext.com.tw/',
      description: 'Tech & business coverage of AI/data-center green power demand, RE100, and corporate CPPAs (indexed via site:bnext.com.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Taiwan - Trade & Business (Indexed site:)',
      website: 'EnergyTrend / TEIA / CommonWealth / Business Today',
      links: 'https://www.energytrend.com.tw/',
      description: 'Taiwanese clean energy market trackers and business magazines (indexed via site:energytrend.com.tw, e-info.org.tw, cw.com.tw, businesstoday.com.tw).',
      kind: 'indexed_portal',
    },
    {
      category: 'Global - Trade Press (Indexed site:)',
      website: 'RenewableUK',
      links: 'https://www.renewableuk.com/',
      description: 'UK offshore wind association policy briefs, CfD allocation updates, and Project Intelligence news (indexed via site:renewableuk.com).',
      kind: 'indexed_portal',
    },
    {
      category: 'Global - Trade Press (Indexed site:)',
      website: 'reNEWS / 4C Offshore / Offshore Energy / The Guardian',
      links: 'https://renews.biz/',
      description: 'Top international offshore wind trade outlets & UK press indexed via Global site: query (renews.biz, 4coffshore.com, offshore-energy.biz, theguardian.com).',
      kind: 'indexed_portal',
    },
  ];
}
