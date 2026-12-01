# Verifiable Search Feeds, Keywords & Filtering Rules

This document mirrors the exact RSS feeds, search queries, relevance scoring lists, exclusion filters, and topic classification keywords active in `server.ts`.

> **Prefer organizing by industry vertical instead of region?** See **[KEYWORDS_BY_CATEGORY.md](./KEYWORDS_BY_CATEGORY.md)** (`Policies`, `Windfarms`, `Supply chain`, `Tender`, `Vessel`, `CPPA / PPA / Green Power`, `Grid & Storage`).

---

## 1. RSS Feed Inputs

### Global Offshore Wind (`GLOBAL_FEEDS` — 47 feeds)
| # | Type | Feed / Decoded Query | Notes |
|---|------|----------------------|-------|
| G1 | Direct Trade RSS | `https://www.offshorewind.biz/feed/` | Up to 50 recent offshore wind items with native `<category>` tags |
| G2 | Direct Trade RSS | `https://services.rechargenews.com/api/feed/rss` | Recharge global wind & clean energy news wire |
| G3 | Direct Trade RSS | `https://www.windpowermonthly.com/rss/news` | Windpower Monthly news wire (pure onshore-only items filtered out) |
| G4 | Direct Trade RSS | `https://feeds.feedburner.com/WindpowerEngineering` | Windpower Engineering & Development |
| G5 | Direct Trade RSS | `https://cleantechnica.com/category/clean-power/wind-energy/feed/` | CleanTechnica Wind Energy section |
| G6 | Direct Trade RSS | `https://www.gwec.net/gwec-news/rss.xml` | Global Wind Energy Council (GWEC) news wire |
| G7 | Direct Trade RSS | `https://www.evwind.es/feed` | REVE (Wind Energy & Electric Vehicle Review) |
| G8 | Direct Trade RSS | `https://w3.windfair.net/wind-energy/news.rss` | Windfair wind energy news wire |
| G9 | Direct Trade RSS | `https://www.energy-storage.news/feed/` | Energy-Storage.News main feed *(filtered by `WIND_CORE_KEYWORDS`)* |
| G10 | Direct Maritime RSS | `https://gcaptain.com/feed/` | gCaptain maritime & offshore vessel news *(filtered by `WIND_CORE_KEYWORDS`)* |
| G11 | Direct Maritime RSS | `https://splash247.com/feed/` | Splash247 maritime & offshore shipping news *(filtered by `WIND_CORE_KEYWORDS`)* |
| G12 | Direct Trade RSS | `https://windeurope.org/feed/` | WindEurope newsroom RSS |
| G13 | Direct Trade RSS | `https://www.energyconnects.com/rss.xml` | EnergyConnects (Offshore Energy) RSS *(filtered by `WIND_CORE_KEYWORDS`)* |
| G14 | Direct Trade RSS | `https://www.oedigital.com/news/latest?format=feed` | Offshore Engineer / OE Digital *(filtered by `WIND_CORE_KEYWORDS`)* |
| G15 | Direct Trade RSS | `https://www.offshore-mag.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22renewable-energy%22%7D` | Offshore Magazine (Renewable Energy) *(filtered by `WIND_CORE_KEYWORDS`)* |
| G16 | Direct Trade RSS | `https://www.offshore-technology.com/feed/` | Offshore Technology *(filtered by `WIND_CORE_KEYWORDS`)* |
| G17 | Direct Trade RSS | `https://www.power-technology.com/feed/` | Power Technology *(filtered by `WIND_CORE_KEYWORDS`)* |
| G18 | Direct Trade RSS | `https://www.nsenergybusiness.com/feed/` | NS Energy *(filtered by `WIND_CORE_KEYWORDS`)* |
| G19 | Direct Trade RSS | `https://www.cleanenergywire.org/rss.xml` | Clean Energy Wire *(filtered by `WIND_CORE_KEYWORDS`)* |
| G20 | Direct Maritime RSS | `https://maritime-executive.com/articles.rss` | Maritime Executive *(filtered by `WIND_CORE_KEYWORDS`)* |
| G21 | Direct Maritime RSS | `https://www.marinelink.com/news/rss` | MarineLink *(filtered by `WIND_CORE_KEYWORDS`)* |
| G22 | Direct Maritime RSS | `https://www.shipuniverse.com/feed/` | ShipUniverse *(filtered by `WIND_CORE_KEYWORDS`)* |
| G23 | Direct Maritime RSS | `https://www.seatrade-maritime.com/rss.xml` | Seatrade Maritime *(filtered by `WIND_CORE_KEYWORDS`)* |
| G24 | Direct Wires RSS | `https://asia.nikkei.com/rss/feed/nar` | Nikkei Asia (Energy) *(filtered by `WIND_CORE_KEYWORDS`)* |
| G25 | Direct Wires RSS | `https://www.ft.com/energy?format=rss` | Financial Times (Energy) *(filtered by `WIND_CORE_KEYWORDS`)* |
| G26 | Direct Analysts RSS | `https://about.bnef.com/feed/` | BloombergNEF *(filtered by `WIND_CORE_KEYWORDS`)* |
| G27 | Direct Analysts RSS | `https://www.carbonbrief.org/feed/` | Carbon Brief *(filtered by `WIND_CORE_KEYWORDS`)* |
| G28 | Direct Analysts RSS | `https://www.energymonitor.ai/feed/` | Energy Monitor *(filtered by `WIND_CORE_KEYWORDS`)* |
| G29 | Direct Energy RSS | `https://www.canarymedia.com/rss/` | Canary Media US clean energy & grid coverage *(filtered by `WIND_CORE_KEYWORDS`)* |
| G30 | Direct Energy RSS | `https://heatmap.news/feeds/feed.rss` | Heatmap News *(filtered by `WIND_CORE_KEYWORDS`)* |
| G31 | Direct Energy RSS | `https://www.utilitydive.com/feeds/news/` | Utility Dive US power & offshore grid coverage *(filtered by `WIND_CORE_KEYWORDS`)* |
| G32 | Direct Energy RSS | `https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D` | T&D World grid & transmission wire *(filtered by `WIND_CORE_KEYWORDS`)* |
| G33 | Direct Energy RSS | `https://electrek.co/feed/` | Electrek *(filtered by `WIND_CORE_KEYWORDS`)* |
| G34 | Direct Trade RSS | `https://windpowernl.com/feed/` | Windpowernl (European & Dutch wind power coverage) |
| G35 | Direct Trade HTML | `https://windtaiwan.com/Article.aspx?cate=ARC00005` | WindTAIWAN International Trends (`國際趨勢`, public lead teaser extracted) |
| G36 | Direct US Wind RSS | `https://insideclimatenews.org/tags/offshore-wind/feed/` | Inside Climate News (Offshore Wind tag) |
| G37 | Direct US Power RSS | `https://www.powermag.com/feed/` | POWER Magazine *(filtered by `WIND_CORE_KEYWORDS`)* |
| G38 | Direct US Grid RSS | `https://www.rtoinsider.com/feed/` | RTO Insider *(filtered by `WIND_CORE_KEYWORDS`)* |
| G39 | Direct US Energy RSS | `https://www.latitudemedia.com/feed/` | Latitude Media *(filtered by `WIND_CORE_KEYWORDS`)* |
| G40 | Direct US Climate RSS | `https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml` | The New York Times (Climate) *(filtered by `WIND_CORE_KEYWORDS`)* |
| G41 | Google News RSS (EN-US) | `("offshore wind" OR "floating wind") -onshore when:7d` | Broad US & global offshore/floating wind coverage (`hl=en-US&gl=US`) |
| G42 | Google News RSS (EN-GB) | `"offshore wind" Europe` | UK & European offshore wind coverage (`hl=en-GB&gl=GB`) |
| G43 | Google News RSS (EN-US) | `("offshore wind" OR "floating wind") (auction OR tender OR CfD OR BOEM OR "Crown Estate" OR lease OR permitting) when:7d` | Global auctions, tenders, leases & permitting |
| G44 | Google News RSS (EN-US) | `("offshore wind" OR "wind turbine") ("Siemens Gamesa" OR Vestas OR "GE Vernova" OR Mingyang OR Goldwind OR Orsted OR Equinor OR RWE OR Iberdrola OR Vattenfall) when:7d` | Global turbine OEMs & tier-1 offshore developers |
| G45 | Google News RSS (EN-US) | `("offshore wind" OR "floating wind") (site:renews.biz OR site:windpowermonthly.com OR site:rechargenews.com OR site:4coffshore.com OR site:offshore-energy.biz OR site:theguardian.com OR site:renewableuk.com) when:7d` | Trade & UK press (`reNEWS`, `Windpower Monthly`, `Recharge`, `4C Offshore`, `Offshore Energy`, `The Guardian`, `RenewableUK`) |
| G46 | Google News RSS (EN-US) | `("offshore wind" OR "floating wind" OR "wind farm") (site:reuters.com OR site:bloomberg.com OR site:apnews.com OR site:intellinews.com OR site:enerdata.net OR site:woodmac.com OR site:rystadenergy.com OR site:spglobal.com OR site:argusmedia.com OR site:montelnews.com OR site:carbontrust.com OR site:pinsentmasons.com) when:7d` | Global wires & analysts (`Reuters`, `Bloomberg`, `AP News`, `Intellinews`, `Enerdata`, `WoodMac`, `Rystad`, `S&P Global`, `Argus`, `Montel`, `Carbon Trust`, `Pinsent Masons`) |
| G47 | Google News RSS (EN-US) | `("offshore wind" OR "floating wind" OR "wind vessel") (site:energyglobal.com OR site:energyvoice.com OR site:current-news.co.uk OR site:euractiv.com OR site:rivieramm.com OR site:lloydslist.com OR site:tradewindsnews.com OR site:eenews.net) when:7d` | Offshore trade, maritime & US policy (`Energy Global`, `Energy Voice`, `Current News`, `Euractiv`, `Riviera Maritime`, `Lloyd's List`, `TradeWinds`, `E&E News`) |

### Taiwan Offshore Wind (`TAIWAN_FEEDS` — 49 feeds)
| # | Locale | Scope | Exact Feed / Search Query |
|---|--------|-------|----------------------------|
| T0 | Direct Trade RSS | International coverage of Taiwan | `https://www.offshorewind.biz/feed/` *(filtered via Taiwan Relevance Scorer)* |
| TW1–6 | Direct Trade HTML | WindTAIWAN (`最新消息`, `焦點話題`, `產業動態`, `政策解析`, `國際趨勢`, `專欄`) | `https://windtaiwan.com/Article.aspx?cate={ARC00000,ARC00001,ARC00002,ARC00004,ARC00005,FreeLancerArticl}` *(extracts public opening summary even on member-gated articles)* |
| TW7 | Direct News RSS | TechNews 科技新報 / 財經新報 | `https://cdn.technews.tw/feed/` & `https://technews.tw/category/%e8%83%bd%e6%ba%90%e7%a7%91%e6%8a%80/feed/` *(Supply chain / Energy Tech)* |
| TW8 | Direct News RSS | CNA Finance 中央社產經 | `https://feeds.feedburner.com/rsscna/finance` *(filtered by wind/energy & Taiwan relevance)* |
| TW9 | Direct News RSS | CNA Technology 中央社科技 | `https://feeds.feedburner.com/rsscna/technology` *(filtered by wind/energy & Taiwan relevance)* |
| TW10 | Direct News RSS | ETtoday 財經 / Yahoo 奇摩股市 / AmCham Topics | `https://feeds.feedburner.com/ettoday/finance`, `https://tw.stock.yahoo.com/rss`, `https://topics.amcham.com.tw/feed/` *(filtered by wind/energy & Taiwan relevance)* |
| TW11 | Direct News RSS | Taipei Times | `https://www.taipeitimes.com/xml/index.rss` *(filtered by wind/energy & Taiwan relevance)* |
| TW12 | Direct News Atom | PTS Public Television 公視新聞網 | `https://news.pts.org.tw/xml/newsfeed.xml` *(Policies)* |
| TW13 | Direct News RSS | The Reporter 報導者 | `https://www.twreporter.org/a/rss2.xml` *(Supply chain)* |
| TW14 | Direct News RSS | Economic Daily / UDN 經濟日報・聯合報產經 | `https://money.udn.com/rssfeed/news/1001/5591` & `https://udn.com/rssfeed/news/2/6644` *(Policies / Windfarms / Supply chain / Tender)* |
| TW15 | Direct News RSS | Liberty Times Business 自由時報財經 | `https://news.ltn.com.tw/rss/business.xml` *(Supply chain / Tender / CPPA)* |
| TW16–17 | Direct Gov RSS | MOEA Energy Administration 經濟部能源署 (`新聞` / `公布欄`) | `https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind={1,3}` *(Policies)* |
| TW18–19 | Direct Gov RSS | Maritime & Port Bureau 交通部航港局 (`礙航公告` / `離岸風場航行安全`) | `https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId={483,10094}` *(Vessel, parses `<a10:updated>`)* |
| TW20 | Direct Portal HTML | Wind Power Single Service Window 風力發電單一服務窗口 | `https://ea01.moeaea.gov.tw/d0107/News` *(Policies, dedicated wind portal)* |
| TW21 | Direct Portal HTML | MOEA Energy Administration News Archive 經濟部能源署新聞稿 | `https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41` *(Policies)* |
| TW22 | Direct Topic HTML | Storm Media 風傳媒 (`離岸風電` topic JSON-LD) | `https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB` *(Windfarms)* |
| TW23–24 | Direct Industry HTML | EnergyOMNI 全能源 (ZH & EN Latest News) | `https://www.energy-omni.com/news/categories`, `https://www.energy-omni.com/en/news/categories` *(Windfarms)* |
| TW25 | Direct Market HTML | POXA Energy 璞克斯能源 (`電力週報`) | `https://info.poxa.io/` *(CPPA / PPA / Green Power)* |
| TW26a–c | Direct Industry HTML | Reccessary (`綠電採購`, `再生能源`, `綠色政策`) | `https://www.reccessary.com/zh-tw/news/list/{re-procurement?page=1,re-energy,green-policy}` *(CPPA / Policies)* |
| TW27 | Direct Gov HTML | T-REC 國家再生能源憑證中心 | `https://www.trec.org.tw/hot-news` *(CPPA / PPA / Green Power)* |
| T1 | EN (`en-US`) | Broad Taiwan wind | `Taiwan ("offshore wind" OR "wind farm" OR "wind power" OR "wind energy") when:7d` |
| T2 | EN (`en-US`) | Major projects & developers | `("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d` |
| T3a | EN (`en-US`) | Taiwanese outlets & 403/JS-gated EN portals | `Taiwan ("floating wind" OR "wind turbine" OR "wind energy" OR "offshore wind" OR "wind farm") ("Focus Taiwan" OR "Taipei Times" OR Taipower OR MOEA OR Orsted OR Synera OR CIP OR Northland OR Yunneng OR Fengmiao OR site:taiwannews.com.tw OR site:focustaiwan.tw OR site:windtech-international.com OR site:energy-omni.com OR site:orsted.tw OR site:cip.dk OR site:sreglobal.com OR site:yunlin-offshore.com OR site:hailongoffshorewind.com OR site:tpc-offshorewind-p2.tw OR site:linkedin.com/company/synerarenewableenergy OR site:linkedin.com/company/skyborn-renewables OR site:linkedin.com/company/hai-long-offshore-wind-project) when:7d` |
| T3b | EN (`en-US`) | Taiwan English business & policy journals (`site:` indexed) | `Taiwan ("offshore wind" OR "wind farm" OR "green power" OR "renewable energy") (site:digitimes.com OR site:taiwanplus.com OR site:taiwantoday.tw OR site:english.cw.com.tw OR site:topics.amcham.com.tw) when:7d` |
| T4 | ZH-TW (`zh-TW`) | Core offshore wind | `離岸風電 when:7d` |
| T5 | ZH-TW (`zh-TW`) | Windfarms & floating wind | `(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d` |
| T6 | ZH-TW (`zh-TW`) | Policies, Zonal Dev, EIA & Ministries | `(區塊開發 OR 風電國產化 OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署 OR 環境部環評) (離岸風電 OR 風力發電 OR 綠電) when:7d` |
| T7 | ZH-TW (`zh-TW`) | CPPA / PPA / Green Power, RE100, T-REC & Finance | `(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 綠電轉供 OR 再生能源憑證 OR T-REC OR RE100 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電 OR 綠電) when:7d` |
| T8a | ZH-TW (`zh-TW`) | Taiwan projects & developers | `(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d` |
| T8b | ZH-TW (`zh-TW`) | Local supply chain & OEMs | `(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐 OR NKT) (風電 OR 風場 OR 離岸 OR 海底電纜) when:7d` |
| T9 | ZH-TW (`zh-TW`) | Vessels, maritime, navigation warnings & ports | `(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 礙航公告 OR 航行安全 OR 嘉時航運 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場 OR 風電) when:7d` |
| T10a | ZH-TW (`zh-TW`) | Major TW financial, tech & news outlets (`site:` indexed) | `(離岸風電 OR 離岸風場 OR 綠電交易) (site:ctee.com.tw OR site:udn.com OR site:money.udn.com OR site:ltn.com.tw OR site:technews.tw OR site:nownews.com OR site:storm.mg OR site:setn.com OR site:n.yam.com OR site:uanalyze.com.tw) when:7d` |
| T10b | ZH-TW (`zh-TW`) | Broadcast, weekly, finance & env press (`site:` indexed) | `(離岸風電 OR 離岸風場 OR 綠電交易 OR 風電) (site:chinatimes.com OR site:wantrich.chinatimes.com OR site:mirrormedia.mg OR site:ettoday.net OR site:tvbs.com.tw OR site:ftvnews.com.tw OR site:cnyes.com OR site:moneydj.com OR site:tw.stock.yahoo.com OR site:wealth.com.tw OR site:gvm.com.tw OR site:managertoday.com.tw OR site:inside.com.tw OR site:newsmarket.com.tw) when:7d` |
| T11 | ZH-TW (`zh-TW`) | CNA, PTS, The Reporter & energy/business press | `(離岸風電 OR 離岸風場 OR 綠電轉供) (site:cna.com.tw OR site:news.pts.org.tw OR site:twreporter.org OR site:reccessary.com OR site:energy-omni.com OR site:poxa.io OR site:energytrend.com.tw OR site:e-info.org.tw OR site:cw.com.tw OR site:bnext.com.tw OR site:businesstoday.com.tw) when:7d` |
| T12 | ZH-TW (`zh-TW`) | Regulatory, EIA, Procurement, TWSE & Maritime/Cert Portals | `(離岸風電 OR 離岸風場 OR 綠電 OR 海底電纜 OR 礙航公告) (site:moeaea.gov.tw OR site:moenv.gov.tw OR site:motcmpb.gov.tw OR site:fa.gov.tw OR site:trec.org.tw OR site:pcc.gov.tw OR site:mops.twse.com.tw OR site:mtic.org.tw OR "政府電子採購網" OR "公開資訊觀測站" OR "國家再生能源憑證中心") when:7d` |

### Japan Offshore Wind (`JAPAN_FEEDS` — 13 feeds)
| # | Locale | Scope | Exact Feed / Search Query |
|---|--------|-------|----------------------------|
| J0 | Direct Trade RSS | International coverage of Japan | `https://www.offshorewind.biz/feed/` *(filtered via Japan Relevance Scorer)* |
| J1-SJ | Direct Energy RSS | Smart Japan (スマートジャパン) | `https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml` *(filtered via Japan Relevance Scorer)* |
| J1-XT | Direct Energy RDF | Nikkei xTECH Energy (日経クロステック) | `https://xtech.nikkei.com/rss/xtech-ene.rdf` *(filtered via Japan Relevance Scorer)* |
| J1-JT | Direct News RSS | The Japan Times | `https://www.japantimes.co.jp/feed/` *(filtered via Japan Relevance Scorer)* |
| J1-NHK | Direct News RSS | NHK News | `https://www3.nhk.or.jp/rss/news/cat0.xml` *(filtered via Japan Relevance Scorer)* |
| J-WT | Direct Trade HTML | WindTAIWAN Japan/APAC coverage | `https://windtaiwan.com/Article.aspx?cate={ARC00001,ARC00005}` *(filtered via Japan Relevance Scorer)* |
| J1 | EN (`en-US`) | Broad Japan wind | `Japan ("offshore wind" OR "floating wind" OR "wind farm" OR "wind power") when:7d` |
| J2 | EN (`en-US`) | Sites, METI & developers | `(Akita OR Noshiro OR Yurihonjo OR Choshi OR Ishikari OR Goto OR Murakami OR Saikai OR Oga OR Happo OR Enoshima OR METI OR JERA OR TEPCO OR Renova OR Marubeni OR Mitsubishi) "offshore wind" when:7d` |
| J3 | EN (`en-US`) | Japan press & research (`site:` indexed) | `("offshore wind" OR "floating wind") (site:renewable-ei.org OR site:japantimes.co.jp OR site:asia.nikkei.com) when:7d` |
| J4 | JA (`ja`) | Core Japan offshore wind | `洋上風力` *(also enforces 7-day published window server-side)* |
| J5 | JA (`ja`) | Floating, auctions, regions & majors | `(洋上風力 OR 浮体式洋上風力) (経産省 OR 公募 OR 秋田 OR 長崎 OR 北海道 OR 千葉 OR 新潟 OR 青森 OR JERA OR 東京電力 OR 三菱商事 OR 丸紅 OR 住友商事 OR レノバ OR ENEOS) when:7d` |
| J6 | JA (`ja`) | Major JP industry dailies & JWPA (`site:` indexed) | `(洋上風力 OR 浮体式洋上風力) (site:newswitch.jp OR site:nikkei.com OR site:denkishimbun.com OR site:kankyo-business.jp OR site:xtech.nikkei.com OR site:jwpa.jp OR site:nhk.or.jp) when:7d` |

### Korea Offshore Wind (`KOREA_FEEDS` — 23 feeds)
| # | Locale | Scope | Exact Feed / Search Query |
|---|--------|-------|----------------------------|
| K0 | Direct Trade RSS | Dedicated Korea wire | `https://www.koreawindintel.com/rss/` |
| K1 | Direct Trade RSS | International coverage of Korea | `https://www.offshorewind.biz/feed/` *(filtered via Korea Relevance Scorer)* |
| K-ET | Direct Energy RSS | Electric Times 전기신문 | `https://www.electimes.com/rss/allArticle.xml` *(filtered via Korea Relevance Scorer)* |
| K-EN | Direct Energy RSS | Energy News 에너지신문 | `https://www.energy-news.co.kr/rss/allArticle.xml` *(filtered via Korea Relevance Scorer)* |
| K-TE | Direct Energy RSS | Today Energy 투데이에너지 | `https://www.todayenergy.kr/rss/allArticle.xml` *(filtered via Korea Relevance Scorer)* |
| K-E2 | Direct Energy RSS | E2 News 이투뉴스 | `https://www.e2news.com/rss/allArticle.xml` *(filtered via Korea Relevance Scorer)* |
| K-MT | Direct News RSS | Money Today 머니투데이 | `https://rss.mt.co.kr/mt_news.xml` *(filtered via Korea Relevance Scorer)* |
| K-SG | Direct News RSS | Segye Ilbo 세계일보 | `https://www.segye.com/Articles/RSSList/segye_recent.xml` *(filtered via Korea Relevance Scorer)* |
| K-NT | Direct News RSS | Newstapa 뉴스타파 | `https://newstapa.org/rss` *(filtered via Korea Relevance Scorer)* |
| K-YN | Direct News RSS | Yonhap 연합뉴스 | `https://www.yna.co.kr/rss/news.xml` *(filtered via Korea Relevance Scorer)* |
| K-ETN | Direct News RSS | ETNews 전자신문 | `https://rss.etnews.com/Section901.xml` *(filtered via Korea Relevance Scorer)* |
| K-HK | Direct News RSS | Hankyung 한국경제 | `https://www.hankyung.com/feed/all-news` *(filtered via Korea Relevance Scorer)* |
| K-ED | Direct Energy RSS | Energy Daily 에너지데일리 | `https://cdn.energydaily.co.kr/rss/gn_rss_allArticle.xml` *(filtered via Korea Relevance Scorer)* |
| K-BK | Direct English RSS | Business Korea | `https://www.businesskorea.co.kr/rss/gns_allArticle.xml` *(filtered via Korea Relevance Scorer)* |
| K-KH | Direct English RSS | The Korea Herald | `https://www.koreaherald.com/rss/newsAll` *(filtered via Korea Relevance Scorer)* |
| K-WT | Direct Trade HTML | WindTAIWAN Korea/APAC coverage | `https://windtaiwan.com/Article.aspx?cate={ARC00004,ARC00005}` *(filtered via Korea Relevance Scorer)* |
| K2 | EN (`en-US`) | Broad Korea wind | `("South Korea" OR Korea) ("offshore wind" OR "floating wind" OR "wind farm" OR "wind power") when:7d` |
| K3 | EN (`en-US`) | Projects, OEMs & MOTIE | `(Sinan OR Shinan OR Anma OR Jeonnam OR Ulsan OR Boryeong OR Haeundae OR Bandibuli OR Firefly OR KEPCO OR Doosan OR Hanwha OR Equinor OR "CS Wind" OR MOTIE) ("offshore wind" OR wind) when:7d` |
| K4 | EN (`en-US`) | Korea English business press (`site:` indexed) | `("offshore wind" OR "floating wind") (site:businesskorea.co.kr OR site:koreaherald.com) when:7d` |
| K5 | KO (`ko`) | Core Korea offshore wind | `해상풍력 when:7d` |
| K6 | KO (`ko`) | Floating, sites, OEMs & tenders | `(해상풍력 OR 부유식) (신안 OR 안마 OR 울산 OR 전남 OR 태안 OR 보령 OR 영광 OR 한전 OR 두산에너빌리티 OR 한화오션 OR SK에코플랜트 OR SK이터닉스 OR 씨에스윈드 OR 산업부 OR 입찰) when:7d` |
| K7 | KO (`ko`) | Major KR dailies, gov & energy press (`site:` indexed) | `(해상풍력 OR 부유식) (site:mt.co.kr OR site:segye.com OR site:sidae.com OR site:sisajournal-e.com OR site:newstapa.org OR site:korea.kr OR site:yna.co.kr OR site:etnews.com OR site:hankyung.com OR site:mk.co.kr OR site:sedaily.com OR site:ekn.kr OR site:energydaily.co.kr) when:7d` |

> **All Digest (`ALL_FEEDS`):** Deduplicated union of `GLOBAL_FEEDS` + `TAIWAN_FEEDS` + `JAPAN_FEEDS` + `KOREA_FEEDS` (**124 unique active feeds** + **70 `site:`-indexed portals** = **194 total tracked sources**).

---

## 2. Energy & Wind Relevance Gate

- **Dedicated Wind Feeds (`DEDICATED_WIND_FEED_URL`):** `offshorewind.biz`, `koreawindintel.com`, `windtaiwan.com`, `ea01.moeaea.gov.tw`, `windpowermonthly.com`, `WindpowerEngineering`, `cleantechnica.com/category/clean-power/wind-energy`, `gwec.net`, `evwind.es`, `windfair.net`, `windpowernl.com`, `windeurope.org`, `insideclimatenews.org/tags/offshore-wind` pass directly (with pure-onshore exclusion still applied).
- **Non-Dedicated Feeds (Google News & General Energy/Maritime Wires):**
  - On **Global** and **All**, non-dedicated feeds (e.g., `Electrek`, `Canary Media`, `gCaptain`, `Energy-Storage.News`, `Utility Dive`, `Heatmap News`, `T&D World`) **must match `WIND_CORE_KEYWORDS`** so general solar/EV/grid articles do not dilute offshore wind coverage.
  - On **Regional tabs** (`Taiwan`, `Japan`, `Korea`), non-dedicated feeds must match either `WIND_CORE_KEYWORDS` or `NON_WIND_ENERGY_KEYWORDS` (tagged under `Non-Wind`) before regional relevance scoring.
- **Pure-Onshore Exclusion:** Articles matching `\bonshore\b` without `offshore` or `floating` are excluded across all feeds.

- **`WIND_CORE_KEYWORDS`:**
  - **Chinese:** `離岸風`, `離岸風場`, `風電場`, `風電`, `風場`, `風機`, `風力發電`, `風力`, `風能`, `浮動式`, `浮式風`, `水下基礎`, `海事工程`, `風機葉片`, `區塊開發`, `綠電交易`, `企業購電`, `購售電`, `綠電轉供`, `綠電分售`, `綠電採購`, `再生能源憑證`, `T-REC`, `海纜`, `海底電纜`, `佈纜`, `布纜`, `海龍`, `沃旭`, `風睿`, `渢妙`, `允能`, `中能`, `海盛`, `又德`, `海鼎`, `北陸能源`, `世紀鋼`, `世紀風電`, `世紀能源`, `永冠`, `森崴`, `東方風能`, `台船環海`, `興達海基`, `天力`, `金豐`
  - **Japanese:** `洋上風力`, `洋上風車`, `浮体式`, `着床式`, `風力発電`, `秋田沖`, `能代`, `由利本荘`, `銚子`, `石狩`, `五島`, `村上`, `胎内`, `レノバ`
  - **Korean:** `해상풍력`, `부유식`, `풍력발전`, `풍력단지`, `풍력터빈`, `신안`, `안마`, `반딧불이`, `귀신고래`, `해울이`, `두산에너빌리티`, `씨에스윈드`, `세아윈드`
  - **English:** `offshore wind`, `wind farm`, `wind power`, `wind energy`, `wind turbine`, `floating wind`, `hai long`, `fengmiao`, `yunneng`, `zhong neng`, `formosa 1–4`, `orsted`, `ørsted`, `synera`, `northland`, `rwe`, `iberdrola`, `corio`, `skyborn`, `jera`, `tepco`, `renova`, `marubeni`, `doosan`, `equinor`, `cs wind`, `siemens gamesa`, `vestas`, `ge vernova`, `mingyang`, `goldwind`, `vattenfall`, `boem`, `crown estate`, `monopile`, `jacket`, `wtiv`, `sov`, `csov`, `ctv`, `cppa`, `substation`

- **`NON_WIND_ENERGY_KEYWORDS` (isolated into the `Non-Wind` category on regional tabs):**
  - **Chinese:** `太陽能`, `太陽光電`, `光電`, `浮式光電`, `海上光電`, `漁電共生`, `農電`, `水力發電`, `小水力`, `抽蓄`, `地熱`, `生質能`, `氫能`, `氨能`, `核電`, `核能`, `核四`, `核三`, `核二`
  - **Japanese:** `太陽光発電`, `メガソーラー`, `ペロブスカイト`, `バイオマス`, `原発`, `原子力`
  - **Korean:** `태양광`, `수력`, `양수`, `지열`, `바이오매스`, `수소`, `원전`, `원자력`
  - **English:** `solar`, `photovoltaic`, `pv`, `hydropower`, `hydroelectric`, `pumped hydro`, `geothermal`, `biomass`, `biogas`, `nuclear`, `green hydrogen`

---

## 3. Per-Feed Regional Relevance Filtering

Regional scoring is **isolated per tab** so each regional feed suppresses unrelated foreign news while **Global** and **All** apply **no regional penalty or Taiwan boost**:

| Tab / View | Scorer Applied | Threshold | Foreign Headline Penalty (`-4`) |
|------------|----------------|-----------|---------------------------------|
| **Taiwan** | `scoreTaiwanRelevance` | `>= 2` | Non-Taiwan regions (China, US, UK, Europe, Japan, Korea, etc.) |
| **Japan** | `scoreJapanRelevance` | `>= 2` | Non-Japan regions (Taiwan, China, Korea, US, Europe, etc.) |
| **Korea** | `scoreKoreaRelevance` | `>= 2` | Non-Korea regions (Taiwan, Japan, China, US, Europe, etc.) |
| **Global** / **All** | *None* (`regionFilter = undefined`) | *All offshore/wind-core items pass* | **None (0)** — no region is penalized or boosted |

### 3a. Taiwan Relevance & PRC Filtering (`scoreTaiwanRelevance >= 2`)

Applied **only** on the **Taiwan Offshore Wind** tab after stripping the publisher suffix (`" - Source Name"`):

- **Hard Block (`-99`):**
  - **`BLOCKED_PRC_SOURCES`:** `大公文匯`, `香港商報`, `香港商报`, `文匯報`, `大公報`, `新華`, `人民網`, `環球網`, `央視`, `澎湃`, `觀察者`, `中評社`, `香港01`, `東方財富`, `新浪`, `搜狐`, `網易`, `騰訊`, `鷹眼觀察`, `經濟通`, `etnet`, `信報`, `星島`, `明報`, `財聯社`, `證券時報`, `每日經濟新聞`, `第一財經`, `界面新聞`, `智通財經`, `格隆匯`
  - **`PRC_ONLY_TERMS`** *(blocked if no Taiwan geo or Taiwan entity is present)*: `海上風電`, `中廣核`, `三峽集團`, `國家電投`, `華能`, `大唐`, `華電`, `國家能源集團`, `龍源電力`, `明陽智能`, `金風科技`, `遠景能源`, `東方電氣`, `運達股份`, `上海電氣`, `十四五`, `十五五`, `深圳`, `廣東`, `江蘇`, `陽江`, `揭陽`, `海南`, `遼寧`, `廣西`, `寧波`, `鹽城`, `如東`, `珠海`, `汕頭`, `湛江`, `青島`, `大連`, `渤海`, `東海風電`
- **Positive Signals:**
  - **`TW_STRONG_ENTITIES` (`+3`):** `海龍` / `Hai Long`, `渢妙` / `Fengmiao`, `海洋風電` / `Formosa`, `海能`, `允能` / `Yunneng`, `彰芳`, `西島`, `大彰化` / `Greater Changhua`, `中能` / `Zhong Neng`, `台電二期`, `海盛`, `又德`, `北能`, `海鼎`, `能源署`, `產發署`, `經濟部`, `航港局`, `海保署`, `漁業署`, `環境部`, `標檢局`, `憑證中心` / `T-REC`, `台電` / `Taipower`, `區塊開發`, `R3.1`–`R3.3`, `3-1`–`3-4`, `國產化`, `躉購`, `融保`, `台中港`, `台北港`, `興達港`, `高雄港`, `安平港`, `馬公港`, `彰化`, `苗栗`, `雲林`, `澎湖`, `嘉義`, `大南科`, `世紀鋼`, `世紀風電` / `Century Wind`, `世紀能源` / `Century Energy`, `台船` / `CSBC`, `森崴` / `Shinfox`, `永冠` / `Yeong Guan`, `東方風能` / `Dong Fang` / `Orient Wind Power` / `Orient Adventurer`, `嘉時航運` / `MP Wind Archer`, `上緯` / `Swancor`, `興達海基`, `天力`, `金豐`, `東元`, `中興電`, `士林電機`, `華新麗華`, `北陸能源` / `Northland`, `哥本哈根基礎建設`, `萊茵`, `台積電` / `TSMC`, `華城`, `亞力`, `大亞`, `華新`, `兆豐`, `中鋼`, `星能`, `歐商`, `歐洲商會` / `ECCT`, `賴建信`, `POXA`, `EnergyOMNI`, `綠電轉供`, `綠電交易`, `企業購電`
  - **`TW_GEO` (`+2`):** `台灣`, `臺灣`, `Taiwan`, `中華民國`
  - **`TW_PUBLISHER` (`+2`):** `中央社`, `經濟日報`, `工商時報`, `自由時報`, `自由財經`, `TechNews`, `科技新報`, `Reccessary`, `報導者`, `公視新聞網`, `公視`, `太報`, `民報`, `TNL` / `The News Lens` / `關鍵評論網`, `Taipei Times`, `Focus Taiwan`, `Taiwan News`, `Taiwan Today`, `TaiwanPlus`, `Taiwan Business Topics`, `CommonWealth`, `上下游` / `News&Market`, `EnergyOMNI`, `POXA`, `T-REC`, `經濟部能源署`, `風力發電單一服務窗口`, `交通部航港局`, `優分析`, `UAnalyze`, `EnergyTrend`, `環境資訊中心`, `天下雜誌`, `今周刊`, `數位時代`, `風傳媒`, `鏡週刊`, `鏡新聞`, `三立`, `SETN`, `ETtoday`, `TVBS`, `民視`, `鉅亨網`, `Anue`, `財訊`, `遠見`, `經理人`, `Inside`, `DIGITIMES`, `Yahoo`, `LINE TODAY`, `中時新聞網`, `UDN`, `NOWnews`, `人間福報`, `商傳媒`, `壹蘋`, `MoneyDJ`, `中國時報`, `中時`, `旺得富`, `Rti` / `中央廣播`, `BigGo`, `聚財網`, `CMoney`, `WindTAIWAN`, `蕃新聞`, `yam`
- **Foreign Headline Penalty (`-4` if `FOREIGN_GEO` appears in core headline without a Taiwan geo/entity in headline):**
  - `中國`, `大陸`, `廣東`, `江蘇`, `浙江`, `福建`, `山東`, `陽江`, `揭陽`, `深圳`, `海南`, `遼寧`, `廣西`, `香港`, `澳門`, `美國`, `紐澤西`, `川普`, `新英格蘭`, `麻州`, `紐約`, `英國`, `蘇格蘭`, `愛爾蘭`, `北海`, `波蘭`, `波羅的海`, `德國`, `荷蘭`, `丹麥`, `法國`, `挪威`, `比利時`, `歐洲`, `歐盟`, `日本`, `韓國`, `南韓`, `越南`, `菲律賓`, `澳洲`, `印度`, `紐西蘭` + English equivalents (`United States`, `New Jersey`, `New England`, `Massachusetts`, `New York`, `Trump`, `Britain`, `North Sea`, `Europe`, `Germany`, `Denmark`, `Ireland`, `Poland`, `Baltic`, `Norway`, `Belgium`, `Netherlands`, `France`, `South Korea`, `Australia`, `Philippines`, `Japan`, `Korea`, `Vietnam`, `China`, `Guangdong`, `Scotland`).

### 3b. Japan Relevance Filtering (`scoreJapanRelevance >= 2`)

Applied **only** on the **Japan Offshore Wind** tab:

- **Hard Block (`-99`):** `BLOCKED_PRC_SOURCES`, and `PRC_ONLY_TERMS` when no Japan geo or entity is present.
- **Positive Signals:**
  - **`JP_STRONG_ENTITIES` (`+3`):** `秋田沖`, `能代`, `由利本荘`, `銚子`, `石狩`, `五島`, `村上`, `胎内`, `男鹿`, `潟上`, `八峰`, `江島`, `西海`, `檜山`, `松前`, `遊佐`, `いすみ`, `経産省`, `経済産業省`, `再エネ海域利用法`, `促進区域`, `有望区域`, `東京電力`, `東電`, `関西電力`, `東北電力`, `九州電力`, `電源開発`, `TEPCO`, `JERA`, `レノバ` / `Renova`, `三菱商事`, `丸紅`, `住友商事`, `ENEOS`, `グリーンパワーインベストメント`, `Akita`, `Noshiro`, `Yurihonjo`, `Choshi`, `Ishikari`, `Goto`, `Murakami`, `Tainai`, `Saikai`, `Oga`, `Happo`, `METI`, `J-POWER`, `JWPA`, `日本風力発電協会`
  - **`JP_GEO` (`+2`):** `日本`, `秋田`, `北海道`, `長崎`, `千葉`, `新潟`, `青森`, `山形`, `福岡`, `佐賀`, `茨城`, `東京`, `Japan`, `Japanese`
  - **`JP_PUBLISHER` (`+2`):** `日本経済新聞`, `日経`, `日経xTECH`, `日経クロステック`, `日刊工業新聞`, `Newswitch`, `NHK`, `朝日新聞`, `読売新聞`, `毎日新聞`, `産経`, `時事通信`, `共同通信`, `電気新聞`, `環境ビジネス`, `Smart Japan`, `スマートジャパン`, `SOLAR JOURNAL`, `MONOist`, `Nikkei`, `The Japan Times`, `Japan Times`, `Kyodo`, `Renewable Energy Institute`, `JWPA`, `Yahoo!ニュース`, `秋田朝日放送`, `エネルギーフォーラム`
- **Foreign Headline Penalty (`-4` if `FOREIGN_FOR_JP` appears in core headline without a Japan geo/entity in headline):**
  - Penalizes headlines focused on Taiwan (`台湾`, `臺灣`, `Taiwan`), China, Korea, US, UK, Europe, Vietnam, Australia, Philippines.

### 3c. Korea Relevance Filtering (`scoreKoreaRelevance >= 2`)

Applied **only** on the **Korea Offshore Wind** tab:

- **Hard Block (`-99`):** `BLOCKED_PRC_SOURCES`, and `PRC_ONLY_TERMS` when no Korea geo or entity is present.
- **Direct Wire Override (`+5`):** `Korea Wind Intelligence`
- **Positive Signals:**
  - **`KR_STRONG_ENTITIES` (`+3`):** `신안`, `안마`, `울산`, `전남`, `태안`, `보령`, `영광`, `완도`, `여수`, `군산`, `인천`, `고창`, `부안`, `반딧불이`, `귀신고래`, `해울이`, `두산에너빌리티`, `한전`, `한국전력`, `한화오션`, `SK에코플랜트`, `SK이터닉스`, `씨에스윈드`, `세아윈드`, `에퀴노르`, `산업통상자원부`, `산업부`, `해상풍력 특별법`, `Sinan`, `Shinan`, `Anma`, `Jeonnam`, `Ulsan`, `Boryeong`, `Haeundae`, `Bandibuli`, `Firefly`, `Haewuli`, `KEPCO`, `Doosan`, `Hanwha Ocean`, `CS Wind`, `SeAH Wind`, `MOTIE`, `Korea Wind`
  - **`KR_GEO` (`+2`):** `한국`, `대한민국`, `국내`, `Korea`, `South Korea`, `Korean`
  - **`KR_PUBLISHER` (`+2`):** `Korea Wind Intelligence`, `Korea Herald`, `The Korea Herald`, `Korea Times`, `Business Korea`, `Yonhap`, `연합뉴스`, `한국경제`, `매일경제`, `서울경제`, `머니투데이`, `세계일보`, `시사저널e`, `뉴스타파`, `정책브리핑`, `조선일보`, `중앙일보`, `동아일보`, `전자신문`, `전기신문`, `투데이에너지`, `이투뉴스`, `에너지신문`, `에너지경제신문`, `에너지데일리`, `비즈니스포스트`, `뉴시스`, `뉴스토마토`, `쿠키뉴스`
- **Foreign Headline Penalty (`-4` if `FOREIGN_FOR_KR` appears in core headline without a Korea geo/entity in headline):**
  - Penalizes headlines focused on Taiwan (`대만`, `台灣`, `臺灣`, `Taiwan`), Japan, China, US, UK, Europe, Vietnam, Australia, Philippines.

---

## 4. Taiwan Category-Based Keyword Taxonomy (6 Core Verticals)

In addition to regional relevance scoring, Taiwan offshore wind sources and classification rules are organized into six primary industry verticals:

| Taiwan Category | Mapped UI Topic Tag | Tracked Portals & Sources | Core Taiwan Keywords |
|-----------------|---------------------|---------------------------|----------------------|
| **Policies** | `Government & Policy` | MOEA Energy Administration (`moeaea.gov.tw`), Wind Power Single Service Window (`ea01.moeaea.gov.tw`), MOENV EIA (`eiadoc.moenv.gov.tw`), PTS (`news.pts.org.tw`), UDN, NOWnews | `經濟部`, `能源署`, `產發署`, `環境部環評`, `環評書件`, `單一服務窗口`, `電業法`, `國產化`, `在地化`, `區塊開發`, `保底`, `躉購`, `行政契約`, `併網展延`, `二次能源轉型`, `淨零` |
| **Windfarms** | `Wind Farm Update` | EnergyOMNI (`energy-omni.com`), Ørsted TW (`orsted.tw`), CIP (`cip.dk`), Windtech, Storm Media (`storm.mg`), SETN (`setn.com`), Taiwan News, UDN, CNA | `商轉`, `完工`, `全數併網`, `併網目標`, `吊裝`, `運維`, `深水區`, `海龍`, `渢妙`, `大彰化`, `彰芳`, `西島`, `中能`, `允能`, `海洋風電`, `台電二期`, `海盛`, `又德`, `海鼎` |
| **Supply chain** | `Supply Chain & Contracts` | TWSE MOPS (`mops.twse.com.tw`), MTIC (`mtic.org.tw`), Focus Taiwan, TechNews, UDN, LTN Business (`ec.ltn.com.tw`), The Reporter (`twreporter.org`) | `公開資訊觀測站`, `海洋科技產業創新專區`, `MTIC`, `重訊`, `在手訂單`, `水下基礎`, `套筒`, `單樁`, `海纜廠`, `海底電纜`, `世紀鋼`, `世紀風電`, `永冠`, `森崴`, `華新麗華`, `Walsin`, `NKT`, `大亞`, `天力`, `上緯`, `興達海基`, `金豐`, `台船` |
| **Tender** | `Tenders & Permitting` | Government e-Procurement (`web.pcc.gov.tw`), UAnalyze (`uanalyze.com.tw`), UDN, NOWnews, LTN Business | `區塊開發`, `R3.1`–`R3.4`, `3-1`–`3-4`, `2+1`, `選商規則`, `競標`, `招標`, `決標`, `開標`, `流標`, `截標`, `標案`, `投標`, `得標金額`, `政府電子採購網`, `開發權`, `籌設許可`, `電業執照`, `環評`, `優分析` |
| **Vessel** | `Vessel & Maritime` | Maritime & Port Bureau (`motcmpb.gov.tw` RSS `483` & `10094`), Fisheries Agency (`fa.gov.tw`), CNA, CTEE,蕃新聞 (`n.yam.com`) | `航港局`, `漁業署`, `礙航公告`, `航船布告`, `航行安全`, `航行空間`, `海事工程`, `安裝船`, `佈纜船`, `維運船`, `工程船`, `東方風能`, `Orient Adventurer`, `嘉時航運`, `MP Wind Archer`, `PKR`, `台船環海`, `SEAONICS`, `金屬中心`, `動態補償棧橋`, `WTIV`, `SOV`, `CSOV`, `CTV` |
| **CPPA / PPA / Green Power** | `Finance & CPPA` | POXA Energy (`info.poxa.io`), T-REC (`trec.org.tw`), Reccessary (`reccessary.com`), LTN Business, CNA, TechNews, BusinessNext (`bnext.com.tw`) | `綠電交易`, `企業購電`, `購售電`, `綠電轉供`, `綠電分售`, `綠電採購`, `綠市集`, `餘電`, `電力交易市場`, `T-REC`, `再生能源憑證`, `憑證中心`, `POXA`, `RE100`, `AIDC`, `資料中心`, `台積電`, `CPPA`, `PPA`, `聯貸`, `融資`, `融保` |

---

## 5. Topic Tag Classification Rules (`classifyArticleTopics`, max 3 tags/article)

| Topic Tag | Native RSS `<category>` Matches | Multilingual Keyword Rules |
|-----------|-------------------------------|----------------------------|
| **Non-Wind** *(priority 8 when primary)* | — | Non-wind energy terms (`NON_WIND_ENERGY_KEYWORDS`, incl. `浮式光電` / `海上光電`) in headline without `WIND_HEADLINE_STRONG`, or anywhere in text without `WIND_CORE_KEYWORDS`. Suppresses `Wind Farm Update`. |
| **Floating Wind** | `floating` | `浮動式`, `浮式風`, `浮動平台`, `浮式風機`, `示範風場`, `半潛式`, `張力腿`, `動態海纜`, `深水區`, `浮体式`, `부유식`, `floating wind`, `semi-submersible`, `spar`, `tlp`, `dynamic cable`, `mooring` |
| **Government & Policy** | `authorit*`, `government`, `policy`, `regulat*`, `ministry`, `政策解析` | `經濟部`, `能源署`, `產發署`, `行政院`, `環境部`, `交通部`, `海委會`, `海保署`, `標準局`, `標檢局`, `國發會`, `立法院`, `單一服務窗口`, `政策`, `法規`, `條例`, `電業法`, `國產化`, `在地化`, `躉購`, `保底`, `併網展延`, `能源轉型`, `二次能源轉型`, `淨零`, `government`, `ministry`, `moea`, `motie`, `meti`, `boem`, `crown estate`, `policy`, `localization` |
| **Tenders & Permitting** | `planning`, `permitting`, `tender`, `auction`, `cfd` | `區塊開發`, `R3.1`–`R3.4`, `3-1`–`3-4`, `2+1`, `選商`, `選商規則`, `競標`, `招標`, `決標`, `開標`, `流標`, `截標`, `標案`, `投標`, `得標金額`, `政府電子採購網`, `開發權`, `籌設許可`, `電業執照`, `容許使用`, `環評`, `環差`, `環評書件`, `海纜上岸`, `許可`, `行政契約`, `代墊工程款`, `優分析`, `auction`, `tender`, `bid`, `cfd`, `permitting`, `eia` |
| **Vessel & Maritime** | `vessel`, `maritime`, `shipping`, `cable-lay`, `installation vessel`, `port` | `航港局`, `漁業署`, `礙航公告`, `航船布告`, `航行安全`, `航行空間`, `航道`, `海事工程`, `風電維運船`, `安裝船`, `佈纜船`, `布纜船`, `敷設船`, `工作船`, `維運船`, `工程船`, `風電船`, `運輸船`, `船舶`, `造船`, `船廠`, `海上模擬`, `動態定位`, `動態補償棧橋`, `東方風能`, `Orient Wind Power`, `Orient Adventurer`, `嘉時航運`, `MP Wind Archer`, `PKR`, `台船環海`, `CDWE`, `SEAONICS`, `翡翠輪`, `Green Jade`, `台中港`–`安平港`, `wtiv`, `sov`, `csov`, `ctv`, `vessel`, `cable-lay`, `shipyard`, `maritime`, `navigation warning`, `gangway` |
| **Finance & CPPA** | `business`, `finance`, `investment`, `ppa`, `cppa`, `offtake`, `綠電` | `聯貸`, `融資`, `融保`, `專案融資`, `綠色金融`, `貸款`, `綠電交易`, `企業購電`, `買綠電`, `購售電`, `綠電轉供`, `綠電分售`, `綠電採購`, `綠市集`, `餘電`, `電力交易市場`, `輔助服務`, `電力週報`, `T-REC`, `再生能源憑證`, `憑證中心`, `POXA`, `璞克斯`, `RE100`, `AIDC`, `資料中心`, `半導體`, `台積電`, `TSMC`, `CPPA`, `PPA`, `offtake`, `green power`, `wheeling`, `revenue`, `earnings` |
| **Supply Chain & Contracts** | `foundation`, `turbine`, `cable`, `supply chain`, `installation`, `epc`, `contract`, `產業動態` | `公開資訊觀測站`, `海洋科技產業創新專區`, `MTIC`, `重訊`, `在手訂單`, `世紀鋼`, `世紀風電`, `世紀能源`, `永冠`, `森崴`, `台船`, `CSBC`, `DEME`, `興達海基`, `上緯`, `華新`, `華新麗華`, `Walsin`, `NKT`, `大亞`, `天力`, `金豐`, `東元`, `中興電`, `華城`, `亞力`, `台朔重工`, `銘榮元`, `水下基礎`, `套筒`, `單樁`, `管架式`, `塔架`, `鋼構`, `葉片`, `風機`, `變壓器`, `海纜`, `海底電纜`, `採購`, `合約`, `得標`, `訂單`, `供應鏈`, `foundation`, `turbine`, `cable`, `epc`, `monopile`, `jacket`, `siemens gamesa`, `vestas`, `doosan`, `cs wind` |
| **Grid & Storage** | `substation`, `grid`, `storage`, `bess` | `併網`, `併聯點`, `電網`, `電網強韌`, `變電站`, `升降壓站`, `輸電`, `配電`, `饋線`, `儲能`, `E-dReg`, `substation`, `grid`, `transmission`, `interconnect`, `storage`, `bess`, `curtailment` |
| **Wind Farm Update** | `wind farm`, `project update` *(unless `Non-Wind`)* | `商轉`, `完工`, `併聯`, `全數併網`, `併網目標`, `安裝`, `吊裝`, `運維`, `維運`, `開工`, `動工`, `風場`, `離岸風場`, `海龍`, `渢妙`, `大彰化`, `彰芳`, `西島`, `中能`, `允能`, `海洋風電`, `台電二期`, `海盛`, `又德`, `海鼎`, `EnergyOMNI`, `全能源`, `wind farm`, `commissioned`, `operation`, `o&m`, `construction`, `milestone`, `anma`, `sinan`, `dogger bank` |
