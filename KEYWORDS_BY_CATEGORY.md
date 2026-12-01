# Category-Based Keywords & Sources Reference

This document organizes all active RSS feeds, monitored portals, Google News search queries, and multilingual classification keywords **by industry category instead of region**, complementing the region-first reference in [KEYWORDS.md](./KEYWORDS.md).

---

## Summary of Categories

| Category | UI Topic Tag(s) | Core Focus |
|----------|-----------------|------------|
| [1. Policies](#1-policies) | `Government & Policy` | Energy ministries, Zonal Development rules, FIT, localization, EIA frameworks, net-zero targets |
| [2. Windfarms](#2-windfarms) | `Wind Farm Update` · `Floating Wind` | Project milestones, construction, grid connection, O&M, floating wind demonstrations, developers |
| [3. Supply chain](#3-supply-chain) | `Supply Chain & Contracts` | Foundations, subsea cables, turbines, blades, substations, OEMs, listed supplier filings (MOPS / MTIC) |
| [4. Tender](#4-tender) | `Tenders & Permitting` | Auctions, Round 3.1–3.4, CfD, BOEM / Crown Estate leases, METI/MOTIE rounds, e-procurement, EIA permits |
| [5. Vessel](#5-vessel) | `Vessel & Maritime` | WTIVs, CSOVs, SOVs, CTVs, cable-lay vessels, navigation warnings, fishery advisories, wind ports |
| [6. CPPA / PPA / Green Power](#6-cppa--ppa--green-power) | `Finance & CPPA` | Corporate PPAs, green power wheeling, T-REC, RE100, AI/data-center demand, project finance & loans |
| [7. Grid & Storage](#7-grid--storage) | `Grid & Storage` | Offshore substations, HVDC transmission, grid reinforcement, BESS, E-dReg, curtailment |
| [8. Relevance Gate & Exclusion Filters](#8-relevance-gate--exclusion-filters) | `Non-Wind` *(and exclusions)* | Core wind gate, pure-onshore exclusion, mainland PRC source blocking, and non-wind isolation |

---

## 1. Policies

**UI Topic Tag:** `Government & Policy`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct Gov RSS | MOEA Energy Administration News (經濟部能源署 — 新聞) | `https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1` |
| Direct Gov RSS | MOEA Energy Administration Bulletins (經濟部能源署 — 公布欄) | `https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3` |
| Direct Portal HTML | MOEA Energy Administration News Archive | `https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41` |
| Direct Portal HTML | Wind Power Single Service Window (風力發電單一服務窗口) | `https://ea01.moeaea.gov.tw/d0107/News` |
| Direct News Atom | Public Television Service PNN (公視新聞網) | `https://news.pts.org.tw/xml/newsfeed.xml` |
| Direct News RSS | UDN 聯合新聞網 / 經濟日報 – 產經 | `https://udn.com/rssfeed/news/2/6644` |
| Direct Industry HTML | Reccessary 綠色政策 | `https://www.reccessary.com/zh-tw/news/list/green-policy` |
| Direct Trade HTML | WindTAIWAN — Policy Analysis (政策解析) | `https://windtaiwan.com/Article.aspx?cate=ARC00004` |
| Direct Trade RSS | WindEurope *(policy & auctions)* | `https://windeurope.org/feed/` |
| Direct Energy RSS | Carbon Brief / Clean Energy Wire *(wind-filtered)* | `https://www.carbonbrief.org/feed/`, `https://www.cleanenergywire.org/rss.xml` |
| Direct Energy RSS | Canary Media / Heatmap News *(wind-filtered)* | `https://www.canarymedia.com/rss/`, `https://heatmap.news/feeds/feed.rss` |
| Direct US Policy RSS | Inside Climate News (Offshore Wind) / NYT Climate | `https://insideclimatenews.org/tags/offshore-wind/feed/`, `https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml` |
| Direct English RSS | Taiwan Business Topics (AmCham) / Korea Herald / NHK News | `https://topics.amcham.com.tw/feed/`, `https://www.koreaherald.com/rss/newsAll`, `https://www3.nhk.or.jp/rss/news/cat0.xml` |
| `site:` Indexed Portals | MOENV EIA (`eiadoc.moenv.gov.tw/eiaweb/`), NOWnews (`nownews.com`), Taiwan Today (`taiwantoday.tw`), TaiwanPlus (`taiwanplus.com`), RenewableUK (`renewableuk.com`), Euractiv (`euractiv.com`), E&E News (`eenews.net`), korea.kr (`korea.kr`), Carbon Trust (`carbontrust.com`), Pinsent Masons (`pinsentmasons.com`) | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus (`zh-TW` / `en`):**
  - `(區塊開發 OR 風電國產化 OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署 OR 環境部環評) (離岸風電 OR 風力發電 OR 綠電) when:7d`
- **RSS `<category>` Matches:** `authorit*`, `government`, `policy`, `regulat*`, `ministry`, `政策解析`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `經濟部`, `能源署`, `產發署`, `行政院`, `環境部`, `交通部`, `海委會`, `海保署`, `標準局`, `標檢局`, `國發會`, `立法院`, `單一服務窗口`, `政策`, `法規`, `條例`, `電業法`, `國產化`, `在地化`, `行政契約`, `躉購`, `保底`, `併網展延`, `能源轉型`, `二次能源轉型`, `淨零`
  - **Japanese / Korean:** `経産省`, `経済産業省`, `再エネ海域利用法`, `促進区域`, `有望区域`, `산업통상자원부`, `산업부`, `해상풍력 특별법`
  - **English:** `government`, `ministry`, `moea`, `motie`, `meti`, `boem`, `crown estate`, `policy`, `regulation`, `local content`, `localization`, `subsidy`, `feed-in tariff`, `zonal development`, `renewableuk`

---

## 2. Windfarms

**UI Topic Tags:** `Wind Farm Update`, `Floating Wind`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct Trade RSS | OffshoreWIND.biz | `https://www.offshorewind.biz/feed/` |
| Direct Trade RSS | Recharge News | `https://services.rechargenews.com/api/feed/rss` |
| Direct Trade RSS | Windpower Monthly | `https://www.windpowermonthly.com/rss/news` |
| Direct Trade RSS | CleanTechnica (Wind Energy) | `https://cleantechnica.com/category/clean-power/wind-energy/feed/` |
| Direct Trade RSS | GWEC (Global Wind Energy Council) | `https://www.gwec.net/gwec-news/rss.xml` |
| Direct Trade RSS | REVE (Wind Energy & EV Review) | `https://www.evwind.es/feed` |
| Direct Trade RSS | Windpowernl | `https://windpowernl.com/feed/` |
| Direct Trade RSS | Korea Wind Intelligence | `https://www.koreawindintel.com/rss/` |
| Direct Trade RSS | EnergyConnects / Offshore Technology / Power Technology / NS Energy | `https://www.energyconnects.com/rss.xml`, `https://www.offshore-technology.com/feed/`, `https://www.power-technology.com/feed/`, `https://www.nsenergybusiness.com/feed/` |
| Direct Industry HTML | EnergyOMNI 全能源 (繁中 & EN) | `https://www.energy-omni.com/news/categories`, `https://www.energy-omni.com/en/news/categories` |
| Direct Topic HTML | Storm Media 風傳媒 (離岸風電專區) | `https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB` |
| Direct News RSS | Taipei Times / Yonhap / Segye Ilbo / The Japan Times | `https://www.taipeitimes.com/xml/index.rss`, `https://www.yna.co.kr/rss/news.xml`, `https://www.segye.com/Articles/RSSList/segye_recent.xml`, `https://www.japantimes.co.jp/feed/` |
| Direct Trade HTML | WindTAIWAN (`最新消息`, `焦點話題`, `國際趨勢`) | `https://windtaiwan.com/Article.aspx?cate={ARC00000,ARC00001,ARC00005}` |
| `site:` Indexed Portals | Ørsted TW (`orsted.tw/en`), CIP (`cip.dk`), SRE 風睿 (`sreglobal.com` + LinkedIn), Yunlin (`yunlin-offshore.com/en`), Skyborn (LinkedIn), Hai Long (`hailongoffshorewind.com/en` + LinkedIn), TPC Phase 2 (`tpc-offshorewind-p2.tw`), Windtech, SETN, Taiwan News, Mirror Media (`mirrormedia.mg`), TVBS, FTV, 上下游 (`newsmarket.com.tw`), Reuters, Bloomberg, AP News, Energy Global, Energy Voice, Current News, reNEWS, 4C Offshore, Offshore Energy | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `("offshore wind" OR "floating wind") -onshore when:7d`
  - `(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d`
  - `(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d`
  - `("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d`
- **RSS `<category>` Matches:** `wind farm`, `project update`, `floating`
- **Multilingual Classifier Keywords (`Wind Farm Update`):**
  - **Chinese:** `商轉`, `完工`, `併聯`, `全數併網`, `併網目標`, `安裝`, `吊裝`, `運維`, `維運`, `開工`, `動工`, `風場`, `離岸風場`, `海龍`, `渢妙`, `大彰化`, `彰芳`, `西島`, `中能`, `允能`, `海洋風電`, `台電二期`, `海盛`, `又德`, `海鼎`, `EnergyOMNI`, `全能源`
  - **Japanese / Korean:** `秋田沖`, `能代`, `由利本荘`, `銚子`, `石狩`, `五島`, `村上`, `胎内`, `신안`, `안마`, `울산`, `태안`, `보령`, `반딧불이`, `귀신고래`, `해울이`
  - **English:** `wind farm`, `commissioned`, `operation`, `o&m`, `construction`, `milestone`, `first power`, `commercial operation`, `dogger bank`, `hornsea`, `hai long`, `fengmiao`, `yunlin`, `greater changhua`, `anma`, `sinan`
- **Multilingual Classifier Keywords (`Floating Wind`):**
  - **Chinese / Japanese / Korean:** `浮動式`, `浮式風`, `浮動平台`, `浮式風機`, `示範風場`, `半潛式`, `張力腿`, `動態海纜`, `深水區`, `浮体式`, `부유식`
  - **English:** `floating wind`, `floating offshore`, `semi-submersible`, `spar`, `tlp`, `dynamic cable`, `mooring`, `2+1`

---

## 3. Supply chain

**UI Topic Tag:** `Supply Chain & Contracts`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct News RSS | TechNews 科技新報 / 財經新報 | `https://cdn.technews.tw/feed/` |
| Direct News RSS | TechNews 科技新報 – 能源科技 | `https://technews.tw/category/%e8%83%bd%e6%ba%90%e7%a7%91%e6%8a%80/feed/` |
| Direct News RSS | The Reporter 報導者 | `https://www.twreporter.org/a/rss2.xml` |
| Direct News RSS | Economic Daily News UDN 經濟日報 | `https://money.udn.com/rssfeed/news/1001/5591` |
| Direct News RSS | Liberty Times Business 自由時報自由財經 | `https://news.ltn.com.tw/rss/business.xml` |
| Direct News RSS | CNA Technology 中央社科技 / ETtoday 財經 | `https://feeds.feedburner.com/rsscna/technology`, `https://feeds.feedburner.com/ettoday/finance` |
| Direct Trade RSS | Windpower Engineering / Windfair / OE Digital / Offshore Magazine | `https://feeds.feedburner.com/WindpowerEngineering`, `https://w3.windfair.net/wind-energy/news.rss`, `https://www.oedigital.com/news/latest?format=feed`, `https://www.offshore-mag.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22renewable-energy%22%7D` |
| Direct Regional RSS | Nikkei Asia / 日経xTECH / ETNews 전자신문 / Hankyung / Business Korea | `asia.nikkei.com/rss/feed/nar`, `xtech.nikkei.com/rss/xtech-ene.rdf`, `rss.etnews.com/Section901.xml`, `hankyung.com/feed/all-news`, `businesskorea.co.kr/rss/gns_allArticle.xml` |
| Direct Trade HTML | WindTAIWAN — Industry Dynamics (產業動態) | `https://windtaiwan.com/Article.aspx?cate=ARC00002` |
| `site:` Indexed Portals | TWSE MOPS (`mops.twse.com.tw`), MTIC (`mtic.org.tw`), Focus Taiwan, Commercial Times, China Times/Wantrich (`wantrich.chinatimes.com`), MoneyDJ, 鉅亨網 Anue (`cnyes.com`), DIGITIMES, Inside (`inside.com.tw`), Newswitch (`newswitch.jp`), Nikkei (`nikkei.com`), JWPA (`jwpa.jp`), Wood Mackenzie, Rystad Energy | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐 OR NKT) (風電 OR 風場 OR 離岸 OR 海底電纜) when:7d`
  - `("offshore wind" OR "wind turbine") ("Siemens Gamesa" OR Vestas OR "GE Vernova" OR Mingyang OR Goldwind OR Orsted OR Equinor OR RWE OR Iberdrola OR Vattenfall) when:7d`
- **RSS `<category>` Matches:** `foundation`, `turbine`, `cable`, `supply chain`, `installation`, `epc`, `contract`, `產業動態`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `公開資訊觀測站`, `海洋科技產業創新專區`, `MTIC`, `重訊`, `在手訂單`, `世紀鋼`, `世紀風電`, `世紀能源`, `永冠`, `森崴`, `台船`, `興達海基`, `上緯`, `華新`, `華新麗華`, `大亞`, `天力`, `金豐`, `東元`, `中興電`, `華城`, `亞力`, `台朔重工`, `銘榮元`, `水下基礎`, `套筒`, `單樁`, `管架式`, `塔架`, `鋼構`, `葉片`, `風機`, `變壓器`, `海纜`, `海底電纜`, `採購`, `合約`, `得標`, `訂單`, `供應鏈`
  - **Korean / Japanese:** `두산에너빌리티`, `씨에스윈드`, `세아윈드`, `한화오션`, `三菱商事`, `丸紅`
  - **English:** `foundation`, `turbine`, `blade`, `nacelle`, `cable`, `epc`, `contract`, `supplier`, `supply chain`, `monopile`, `jacket`, `walsin`, `nkt`, `siemens gamesa`, `vestas`, `ge vernova`, `mingyang`, `goldwind`, `doosan`, `cs wind`, `csbc`, `deme`

---

## 4. Tender

**UI Topic Tag:** `Tenders & Permitting`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct Gov RSS | MOEA Energy Administration (`Kind=1` & `Kind=3`) | `https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1` |
| Direct Portal HTML | Wind Power Single Service Window | `https://ea01.moeaea.gov.tw/d0107/News` |
| Direct News RSS | UDN 經濟日報 / 聯合新聞網產經 RSS | `https://money.udn.com/rssfeed/news/1001/5591`, `https://udn.com/rssfeed/news/2/6644` |
| Direct News RSS | Liberty Times Business 自由財經 | `https://news.ltn.com.tw/rss/business.xml` |
| Direct Energy RSS | Utility Dive / Electric Times / Energy News / E2 News / Energy Daily (KR) | `utilitydive.com`, `electimes.com`, `energy-news.co.kr`, `e2news.com`, `cdn.energydaily.co.kr` |
| Direct Analyst RSS | BloombergNEF / Energy Monitor | `https://about.bnef.com/feed/`, `https://www.energymonitor.ai/feed/` |
| `site:` Indexed Portals | Government e-Procurement (`web.pcc.gov.tw`), UAnalyze (`uanalyze.com.tw`), MOENV EIA (`eiadoc.moenv.gov.tw/eiaweb/`), 에너지경제신문 (`ekn.kr`), 시사저널e (`sidae.com`), 뉴스타파 (`newstapa.org`), Enerdata, S&P Global, Montel News | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `("offshore wind" OR "floating wind") (auction OR tender OR CfD OR BOEM OR "Crown Estate" OR lease OR permitting) when:7d`
  - `(洋上風力 OR 浮体式洋上風力) (経産省 OR 公募 OR ...) when:7d`
  - `(해상풍력 OR 부유식) (... OR 산업부 OR 입찰) when:7d`
- **RSS `<category>` Matches:** `planning`, `permitting`, `tender`, `auction`, `cfd`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `區塊開發`, `R3.1`, `R3.2`, `R3.3`, `R3.4`, `3-1`, `3-2`, `3-3`, `3-4`, `2+1`, `選商`, `選商規則`, `競標`, `招標`, `決標`, `開標`, `流標`, `截標`, `標案`, `投標`, `得標金額`, `政府電子採購網`, `開發權`, `籌設許可`, `電業執照`, `容許使用`, `環評`, `環差`, `環評書件`, `海纜上岸`, `許可`, `行政契約`, `代墊工程款`, `優分析`
  - **Japanese / Korean:** `公募`, `入札`, `입찰`, `경쟁입찰`
  - **English:** `auction`, `tender`, `bid`, `cfd`, `contracts for difference`, `lease`, `permitting`, `permit`, `eia`, `environmental impact`, `consent`, `allocation`

---

## 5. Vessel

**UI Topic Tag:** `Vessel & Maritime`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct Gov RSS | Maritime & Port Bureau — Navigation Warnings (航港局 礙航公告) | `https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483` |
| Direct Gov RSS | Maritime & Port Bureau — Wind Farm Channel Safety (離岸風場航行安全) | `https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094` |
| Direct News RSS | CNA Finance 中央社產經 | `https://feeds.feedburner.com/rsscna/finance` |
| Direct Maritime RSS | gCaptain / Splash247 *(wind-filtered)* | `https://gcaptain.com/feed/`, `https://splash247.com/feed/` |
| Direct Maritime RSS | Maritime Executive / MarineLink / ShipUniverse / Seatrade Maritime *(wind-filtered)* | `https://maritime-executive.com/articles.rss`, `https://www.marinelink.com/news/rss`, `https://www.shipuniverse.com/feed/`, `https://www.seatrade-maritime.com/rss.xml` |
| `site:` Indexed Portals | Fisheries Agency (`fa.gov.tw`), Commercial Times (`ctee.com.tw`), Yam News (`n.yam.com`), Offshore Energy (`offshore-energy.biz`), Riviera Maritime (`rivieramm.com`), Lloyd's List (`lloydslist.com`), TradeWinds (`tradewindsnews.com`) | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 礙航公告 OR 航行安全 OR 嘉時航運 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場 OR 風電) when:7d`
- **RSS `<category>` Matches:** `vessel`, `maritime`, `shipping`, `cable-lay`, `installation vessel`, `port`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `航港局`, `漁業署`, `礙航公告`, `航船布告`, `航行安全`, `航行空間`, `航道`, `海事工程`, `風電維運船`, `安裝船`, `佈纜船`, `布纜船`, `敷設船`, `工作船`, `維運船`, `工程船`, `風電船`, `運輸船`, `船舶`, `造船`, `船廠`, `海上模擬`, `動態定位`, `動態補償棧橋`, `東方風能`, `嘉時航運`, `台船環海`, `金屬中心`, `翡翠輪`, `台中港`, `台北港`, `興達港`, `高雄港`, `安平港`
  - **English:** `wtiv`, `sov`, `csov`, `ctv`, `vessel`, `cable-lay`, `cable laying`, `installation vessel`, `support vessel`, `shipyard`, `maritime`, `marine`, `navigation warning`, `gangway`, `orient wind power`, `orient adventurer`, `mp wind archer`, `pkr`, `cdwe`, `seaonics`, `green jade`, `wind port`

---

## 6. CPPA / PPA / Green Power

**UI Topic Tag:** `Finance & CPPA`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct Market HTML | POXA Energy 璞克斯能源 (電力週報) | `https://info.poxa.io/` |
| Direct Gov HTML | T-REC 國家再生能源憑證中心 | `https://www.trec.org.tw/hot-news` |
| Direct Industry HTML | Reccessary 綠電採購專區 | `https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1` |
| Direct Industry HTML | Reccessary 再生能源 | `https://www.reccessary.com/zh-tw/news/list/re-energy` |
| Direct News & Biz RSS | CNA Finance / Economic Daily / Liberty Times / Yahoo 奇摩股市 / FT Energy / Money Today (KR) | `rsscna/finance`, `money.udn.com`, `news.ltn.com.tw/rss/business.xml`, `tw.stock.yahoo.com/rss`, `ft.com/energy?format=rss`, `rss.mt.co.kr/mt_news.xml` |
| `site:` Indexed Portals | POXA Main (`poxa.io`), T-REC Main (`trec.org.tw`), BusinessNext (`bnext.com.tw`), CommonWealth ZH/EN (`cw.com.tw` / `english.cw.com.tw`), Business Today, Wealth (`wealth.com.tw`), GVM (`gvm.com.tw`), EnergyTrend, Argus Media (`argusmedia.com`) | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 綠電轉供 OR 再生能源憑證 OR T-REC OR RE100 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電 OR 綠電) when:7d`
- **RSS `<category>` Matches:** `business`, `finance`, `investment`, `ppa`, `cppa`, `offtake`, `綠電`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `聯貸`, `融資`, `融保`, `專案融資`, `綠色金融`, `貸款`, `綠電交易`, `企業購電`, `買綠電`, `購售電`, `綠電轉供`, `綠電分售`, `綠電採購`, `綠市集`, `餘電`, `電力交易市場`, `輔助服務`, `電力週報`, `T-REC`, `再生能源憑證`, `憑證中心`, `POXA`, `璞克斯`, `RE100`, `AIDC`, `資料中心`, `半導體`, `台積電`
  - **English:** `cppa`, `ppa`, `offtake`, `green power`, `wheeling`, `t-rec`, `re100`, `tsmc`, `finance`, `financing`, `investment`, `syndicated loan`, `revenue`, `earnings`

---

## 7. Grid & Storage

**UI Topic Tag:** `Grid & Storage`

### Direct Feeds & Tracked Portals
| Type | Source | URL |
|------|--------|-----|
| Direct Energy RSS | T&D World *(wind-filtered)* | `https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D` |
| Direct Energy RSS | Energy-Storage.News *(wind-filtered)* | `https://www.energy-storage.news/feed/` |
| Direct Energy RSS | Utility Dive / POWER Magazine / RTO Insider / Latitude Media *(wind-filtered)* | `https://www.utilitydive.com/feeds/news/`, `https://www.powermag.com/feed/`, `https://www.rtoinsider.com/feed/`, `https://www.latitudemedia.com/feed/` |
| Direct Energy RSS | Smart Japan (スマートジャパン) / 日経xTECH エネルギー | `https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml`, `https://xtech.nikkei.com/rss/xtech-ene.rdf` |
| Direct Market HTML | POXA Energy 璞克斯能源 (E-dReg / 電力市場) | `https://info.poxa.io/` |
| `site:` Indexed Portals | Denki Shimbun (`denkishimbun.com`), 環境ビジネス online (`kankyo-business.jp`), Renewable Energy Institute (`renewable-ei.org`) | Indexed via Google News `site:` queries |

### Category Keywords
- **RSS `<category>` Matches:** `substation`, `grid`, `storage`, `bess`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `併網`, `併聯點`, `電網`, `電網強韌`, `變電站`, `升降壓站`, `輸電`, `配電`, `饋線`, `儲能`, `E-dReg`
  - **English:** `substation`, `grid`, `transmission`, `hvdc`, `interconnect`, `storage`, `bess`, `curtailment`

---

## 8. Relevance Gate & Exclusion Filters

Applied across categories to keep the offshore wind feed clean and high-signal:

1. **Pure-Onshore Exclusion:** Articles mentioning `onshore` without `offshore` or `floating` are dropped.
2. **Non-Wind Isolation (`Non-Wind` Tag):** General renewable stories focused on solar/PV (`太陽能`, `光電`, `浮式光電`, `漁電共生`, `太陽光発電`, `태양광`), nuclear (`核電`, `原発`, `원전`), hydro (`水力`, `抽蓄`), geothermal, biomass, or hydrogen are filtered out on Global/All and isolated under `Non-Wind` on regional tabs.
3. **Cross-Category Multi-Tagging:** Articles can hold up to 3 tags (e.g., an announcement about a cable-lay vessel contract for a Round 3 wind farm receives `Vessel & Maritime`, `Supply Chain & Contracts`, and `Tenders & Permitting`).
4. **Mainland China / Off-Topic Exclusion (`scoreTaiwanRelevance` / `Japan` / `Korea`):** Blocks mainland wire outlets (`BLOCKED_PRC_SOURCES`) and mainland-only wind farm provinces/SOEs (`PRC_ONLY_TERMS`) on regional tabs unless a local project/entity is also involved.
