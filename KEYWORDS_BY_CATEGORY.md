# Category-Based Keywords & Sources Reference

This document organizes all active RSS feeds, monitored portals, Google News search queries, and multilingual classification keywords **by industry category instead of region**, complementing **[SOURCES.md](./SOURCES.md)** *(complete numbered bilingual directory by workbook sheet category)* and [KEYWORDS.md](./KEYWORDS.md) *(by region)*.

---

## Summary of Categories

| Category | UI Topic Tag(s) | Core Focus |
|----------|-----------------|------------|
| [1. Policies](#1-policies) | `Government & Policy` | Energy ministries, Zonal Development rules, FIT, localization, EIA frameworks, net-zero targets |
| [2. Windfarms](#2-windfarms) | `Wind Farm Update` · `Floating Wind` | Project milestones, construction, grid connection, O&M, floating wind demonstrations, developers |
| [3. Supply chain](#3-supply-chain) | `Supply Chain & Contracts` | Foundations, subsea cables, turbines, blades, substations, OEMs, listed supplier filings (MOPS / MTIC) |
| [4. Tender](#4-tender) | `Tenders & Permitting` | Auctions, Round 3.1–3.4, CfD, BOEM / Crown Estate leases, METI/MOTIE rounds, e-procurement, EIA permits |
| [5. Vessel](#5-vessel) | `Vessel & Maritime` | WTIVs, CSOVs, SOVs, CTVs, cable-lay vessels, navigation warnings, fisheries disputes, subsea cable resilience, wind ports |
| [6. CPPA / PPA / Green Power](#6-cppa--ppa--green-power) | `Finance & CPPA` | Corporate PPAs, green power wheeling, T-REC, RE100, project finance & loans, stake divestments |
| [7. Grid & Storage](#7-grid--storage) | `Grid & Storage` | Offshore substations, HVDC transmission, grid reinforcement, BESS, E-dReg, microgrids, curtailment |
| [8. Project Risk, Energy System & Exclusions](#8-project-risk-energy-system--exclusions) | `Project Risk & Exits` · `Power Market & Grid` · `Energy Mix & Policy` | Contract terminations, exits, delistings, delays, Taiwan & Other APAC energy-system lanes (`energy_system` / `other_renewable`), solar/geothermal guards, wind gate & PRC filtering |
| [9. Safety & Incidents](#9-safety--incidents) | `Safety & Incidents` | Blade failures, fires, workplace accidents, root cause investigations, exclusion zones, robotics/digital twin |
| [10. Security, Legal & Trade](#10-security-legal--trade) | `Security, Legal & Trade` | Cybersecurity Act, Chinese OEM software reviews, NZIA, WTO local-content disputes, injunctions, arbitration, subsea cable sabotage |
| [11. Decommissioning & Circularity](#11-decommissioning--circularity) | `Decommissioning & Circularity` | Blade recycling (`EzCiclo`, `RecyclableBlade`), pyrolysis, carbon fiber recovery, wind farm decommissioning & repowering |
| [12. Environment & Ecology](#12-environment--ecology) | `Environment & Ecology` | Chinese white dolphin (`白海豚`), Ocean Conservation Administration (`海保署`), pile-driving underwater noise, cumulative impact, marine spatial planning |
| [13. Social Media & Custom RSS Bridges](#13-social-media--custom-rss-bridges) | All relevant tags (`Social` badge) | LinkedIn (`posts`/`pulse`/`company`) & Facebook public feeds across Global/TW/JP/KR/APAC + optional `CUSTOM_SOCIAL_FEEDS` bridges |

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
| Direct News RSS | China Daily News 中華日報 | `https://www.cdns.com.tw/rss` |
| Direct English RSS | Taiwan Business Topics (AmCham) / Korea Herald / NHK News | `https://topics.amcham.com.tw/feed/`, `https://www.koreaherald.com/rss/newsAll`, `https://www3.nhk.or.jp/rss/news/cat0.xml` |
| `site:` Indexed Portals | MOEA & GEIPC (`moea.gov.tw`, `service.moea.gov.tw`), NDC (`ndc.gov.tw`), OAC (`oac.gov.tw`), MOA (`moa.gov.tw`), NSTC (`nstc.gov.tw`), MOTC (`motc.gov.tw`), WRA (`wra.gov.tw`), MOI (`moi.gov.tw`), FSC Banking Bureau (`banking.gov.tw`), FTC (`ftc.gov.tw`), Open Data (`data.gov.tw`), MOENV (`moenv.gov.tw` / `eiadoc.moenv.gov.tw/eiaweb/`), Changhua County (`changhua.gov.tw`), OCA (`oca.gov.tw`), BSMI (`bsmi.gov.tw`), NAMR (`namr.gov.tw`), CWA (`cwa.gov.tw`), Wind Geology Cloud (`windpower.geologycloud.tw`), TW Research & Think Tanks (`ctci.org.tw`, `tier.org.tw`, `itri.org.tw`, `iek.itri.org.tw`, `cier.edu.tw`, `rsprc.ntu.edu.tw`, `tri.org.tw`, `taise.org.tw`, `rcec.sinica.edu.tw`, `biodiv.sinica.edu.tw`, `portal.taibif.tw`, `teff.org.tw`, `energypark.org.tw`, `energymagazine.tw`, `narlabs.org.tw`, `taiwaninsight.org`, `learnenergy.tw`), TW Associations & Forums (`towia.org`, `twnwea.org.tw`, `tpvia.org.tw`, `gesa.org.tw`, `twindma.com`, `bcctaipei.com`, `semi.org`, `taiwanwindenergy.com`), Global/Regional Associations & Research (`wwindea.org`, `asiawind.org`, `globalwindsafety.org`, `jwea.or.jp`, `kweia.or.kr`, `wind-energie.de`, `irena.org`, `ren21.net`, `ember-energy.org`, `auroraer.com`, `carbontracker.org`, `globaldata.com`, `ise.fraunhofer.de`, `globalrenewablesalliance.org`, `wfo-global.org`, `gh2.org`, `oceanenergypathway.org`, `globaloffshorewindalliance.org`, `gowa-energy.org`, `ocean-energy-systems.org`, `gplusoffshorewind.com`, `smartenergy.org.au`, `seanz.org.nz`, `cleanenergycouncil.org.au`, `offshorewindus.org`, `renewablesassociation.ca`, `cleanpower.org`, `acore.org`, `nationaloffshorewind.org`, `boem.gov`, `seia.org`, `amdee.org`, `solarpowereurope.org`, `globalsolarcouncil.org`, `kowpa.or.kr`, `jpea.gr.jp`, `inwea.org`, `indianwindpower.com`, `creia.net`, `abeeolica.org.br`, `acera.cl`, `owic.org.uk`, `supergen-ore.net`, `oeuk.org.uk`, `thecrownestate.co.uk`, `psew.pl`, `norwep.com`, `nedzero.nl`, `france-renouvelables.fr`, `fornybarnorge.no`, `associazioneaero.it`, `windenergyireland.com`, `pimew.pl`, `greenpowerdenmark.dk`, `bwo-offshorewind.de`, `oceanenergy-europe.eu`, `offshore-stiftung.de`, `vdma.org`, `wab.net`, `anev.org`, `elettricitafutura.it`, `suisse-eole.ch`, `igwindkraft.at`, `eletaen.gr`, `eurelectric.org`, `hydrogeneurope.eu`, `energy.ec.europa.eu`, `wavec.org`, `geothermal-energy.org`), TW Legal/Media/NGOs (`eiger.law`, `law.asia`, `leeandli.com`, `cetaceans.org.tw`, `bird.org.tw`, `wbst.org.tw`, `nexttv.com.tw`, `news.cts.com.tw`, `cnews.com.tw`, `mnews.tw`, `newtalk.tw`, `thenewslens.com`, `wuo-wuo.com`, `greenpeace.org`, `esg.gvm.com.tw`, `nownews.com`, `taiwantoday.tw`, `taiwanplus.com`), Int'l Press (`bbc.com`, `cnbc.com`, `wsj.com`, `nikkan.co.jp`, `koreajoongangdaily.joins.com`, `kedglobal.com`, `businesstimes.com.sg`, `straitstimes.com`, `businessnewsaustralia.com`, `vir.com.vn`, `businessgreen.com`, `energylivenews.com`, `renewableenergymagazine.com`, `theenergymix.com`, `grist.org`, `climatechangenews.com`, `edie.net`, `hydrogeninsight.com`, `bnamericas.com`, `windkraft-journal.de`), RenewableUK, Euractiv, E&E News, korea.kr, Carbon Trust, Pinsent Masons | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus (`zh-TW` / `en`):**
  - `(區塊開發 OR 3-3 OR 風電國產化 OR TOWIA OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署 OR 環境部環評) (離岸風電 OR 風力發電 OR 綠電) when:7d`
- **RSS `<category>` Matches:** `authorit*`, `government`, `policy`, `regulat*`, `ministry`, `政策解析`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `經濟部`, `能源署`, `產發署`, `行政院`, `環境部`, `交通部`, `海委會`, `海保署`, `標準局`, `標檢局`, `國發會`, `立法院`, `單一服務窗口`, `TOWIA`, `台灣離岸風電產業協會`, `中長期離岸風電`, `鬆綁國產化`, `彈性國產化`, `ESG評分`, `遠景` *(wind-guarded)*, `路徑圖`, `浮動式示範.*躉購`, `skills hub`, `離岸風電人才`, `海事訓練`, `GWO`, `Global Wind Organisation`, `TIWTC`, `台灣風能訓練`, `風訓中心`, `高科大`, `NKUST`, `OPITO`, `IMCA`, `人才培育`, `技術移轉`, `在地供應鏈`, `政策`, `法規`, `條例`, `電業法`, `國產化`, `在地化`, `行政契約`, `躉購`, `保底`, `併網展延`, `能源轉型`, `二次能源轉型`, `淨零`
  - **Japanese / Korean:** `経産省`, `経済産業省`, `再エネ海域利用法`, `海域利用法改正`, `促進区域`, `有望区域`, `EEZ`, `GI基金`, `NEDO`, `人材育成`, `産業通商資源部`, `산업부`, `기후에너지환경부`, `MCEE`, `해상풍력 특별법`, `해상풍력발전추진단`, `전문인력`, `현지화`
  - **English:** `government`, `ministry`, `moea`, `motie`, `meti`, `desnz`, `neso`, `nzia`, `industrial relevance program`, `boem`, `crown estate`, `special act`, `roadmap`, `policy`, `regulation`, `local content`, `localization`, `local content requirement`, `LCR` *(wind-bounded)*, `subsidy`, `feed-in tariff`, `zonal development`, `renewableuk`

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
| Direct Trade RSS | EnergyConnects / Offshore Technology / Power Technology / NS Energy / Ocean Energy Resources / Renewable Energy World | `https://www.energyconnects.com/rss.xml`, `https://www.offshore-technology.com/feed/`, `https://www.power-technology.com/feed/`, `https://www.nsenergybusiness.com/feed/`, `https://ocean-energyresources.com/feed/`, `https://www.renewableenergyworld.com/feed/` |
| Direct Industry HTML | EnergyOMNI 全能源 (繁中 & EN) | `https://www.energy-omni.com/news/categories`, `https://www.energy-omni.com/en/news/categories` |
| Direct Topic HTML | Storm Media 風傳媒 (離岸風電專區) | `https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB` |
| Direct News RSS | Taipei Times / Yonhap / Segye Ilbo / The Japan Times | `https://www.taipeitimes.com/xml/index.rss`, `https://www.yna.co.kr/rss/news.xml`, `https://www.segye.com/Articles/RSSList/segye_recent.xml`, `https://www.japantimes.co.jp/feed/` |
| Direct Trade HTML | WindTAIWAN (`最新消息`, `焦點話題`, `國際趨勢`) | `https://windtaiwan.com/Article.aspx?cate={ARC00000,ARC00001,ARC00005}` |
| `site:` Indexed Portals | Ørsted TW (`orsted.tw`), Ørsted US (`us.orsted.com`), Avangrid (`avangrid.com`), CIP (`cip.dk` / `cip.com.tw` / `cip.com`), SRE (`sreglobal.com` / `sre.com.tw`), Yunlin (`yunlin-offshore.com`), Hai Long (`hailongoffshorewind.com`), TPC Phase 2 (`tpc-offshorewind-p2.tw`), Youde (`ydwp.com.tw`), Zhong Neng (`znwp.com.tw`), Formosa 1 (`formosa1windpower.com`), JERA TW (`jera.com.tw`), Changfang/Xidao (`cfxd.com.tw`), Vena Group (`venagroup.com`), Vena Energy (`venaenergy.com`), BlueFloat (`bluefloat.com`), Macquarie (`macquarie.com`), wpd (`wpd.de`), Taiya (`taiya.com.tw`), Corio (`corio.com`), Shinfox (`shinfox.com.tw`), **亞洲維運廠商 Developers & Asset Operators** (`pacificoenergy.co.kr`, `skinnovation.com`, `ciner.com.tr`, `eneos-re.com`, `tohoku-epco.co.jp`, `marubeni.com`, `clypg.com.cn`, `ctg.com.cn`, `sembcorp.com`), Global Developers (`cop.dk`, `edf-re.com`, `flotationenergy.com`, `iberdrola.com`, `jera-nexbp.com`, `northlandpower.com`, `rwe.com`, `skybornrenewables.com`, `totalenergies.com`), Windtech, SETN, Taiwan News, Mirror Media, TVBS, FTV, 上下游, Reuters, Bloomberg, AP News, Energy Global, Energy Voice, Current News, reNEWS, 4C Offshore / 4C Map (`map.tgs4c.com`), Upstream (`upstreamonline.com`), Wind Systems (`windsystemsmag.com`), Offshore Energy, A Word About Wind, Subsea World News, PEI, Windpower International, NA Windpower, PV Magazine (`pv-magazine.com`), PV Tech (`pv-tech.org`), TaiyangNews (`taiyangnews.info`), Solar Power Portal (`solarpowerportal.co.uk`), Solar Power World (`solarpowerworldonline.com`) | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `("offshore wind" OR "floating wind") -onshore when:7d`
  - `(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d`
  - `(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 海廣 OR 海碩 OR 環洋 OR 台亞 OR 韋能 OR 富崴 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d`
  - `("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d`
- **RSS `<category>` Matches:** `wind farm`, `project update`, `floating`
- **Multilingual Classifier Keywords (`Wind Farm Update`):**
  - **Chinese:** `商轉`, `完工`, `併聯`, `全數併網`, `併網目標`, `安裝`, `吊裝`, `運維`, `維運`, `開工`, `動工`, `風場`, `離岸風場`, `海龍`, `渢妙`, `大彰化`, `彰芳`, `西島`, `中能`, `允能`, `雲林離岸`, `海洋風電`, `台電二期`, `海盛`, `又德`, `海鼎`, `海峽風場`, `竹風`, `玉山風場`, `大肚風場`, `蔚藍海`, `海廣`, `海碩`, `環洋`, `台亞風能`, `韋能`, `EnergyOMNI`, `全能源`, `IEC Class T`, `Class T` *(wind-bounded)*, `T級認證`, `耐颱`, `抗颱`, `typhoon-class`, `順槳`
  - **Japanese / Korean:** `秋田沖`, `能代`, `由利本荘`, `銚子`, `石狩`, `五島`, `村上`, `胎内`, `いすみ`, `響灘`, `신안`, `안마`, `울산`, `태안`, `보령`, `추자`, `제주`, `낙월`, `해송`, `전남해상풍력`, `반딧불이`, `귀신고래`, `해울이`
  - **English:** `wind farm`, `commissioned`, `operation`, `o&m`, `construction`, `milestone`, `first power`, `commercial operation date`, `dogger bank`, `hornsea`, `hai long`, `fengmiao 2/3`, `yunlin offshore`, `greater changhua`, `formosa 1–6`, `hibikinada`, `chuja`, `nakwol`, `haesong`, `anma`, `sinan`
- **Multilingual Classifier Keywords (`Floating Wind`):**
  - **Chinese / Japanese / Korean:** `浮動式`, `浮式風`, `浮動平台`, `浮式風機`, `示範風場`, `半潛式`, `張力腿`, `動態海纜`, `深水區`, `浮体式`, `FLOWRA`, `浮体式洋上風力技術研究組合`, `부유식`
  - **English:** `floating wind`, `floating offshore`, `semi-submersible`, `spar`, `tlp`, `dynamic cable`, `mooring`, `2+1`, `BlueFloat`, `Principle Power`, `BW Ideol`, `Hexicon`, `Celtic Sea`, `Utsira Nord`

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
| `site:` Indexed Portals | TWSE MOPS (`mops.twse.com.tw`), MTIC (`mtic.org.tw`), TW Supply Chain (`tatung.com`, `tai-i.com.tw`, `pewc.com.tw`, `deltaww.com`, `ceci.com.tw`, `allis.com.tw`, `starenergy.com.tw`, `walsinenergy.com`, `ruentex.com.tw`, `ctci.com`, `marketech.com.tw`, `seec.com.tw`, `tewc.com.tw`, `chem.com.tw`, `teco.com.tw`, `fortune.com.tw`, `walsin.com`, `tienli.com.tw`, `centurywind.com.tw`, `cwptw.com`, `century.com.tw`, `csmc.com.tw`, `sdms.com.tw`, `taiwansteel.com.tw`, `pecl.com.tw`, `iwegroup.com.tw`, `ts-ec.com`, `kunitech.com.tw`, `rsea.com.tw`, `sinotech.com.tw`, `swancor.com`, `ygg.com.tw`, `gppglobal.com.tw`, `greatsea.com.tw`, `nauticenergy.co.uk`, `ateenergy.com.tw`, `oceanpulse.com.tw`, `taiwantrade.com`, `taitra.org.tw`, `sgs.com`, `tiwtc.com`, `nkust.edu.tw`, `fhi.com.tw`, `dwtek.com`, `pde-offshore.com`, `seatrench.com`, `dragon-geosciences.com`, `dwtglobal.com`), TW & Global Solar/Hydrogen/Geothermal (`motech.com.tw`, `neosolarpower.com`, `gwafers.com`, `hengs.com`, `urecorp.com`, `tsecpv.com`, `antech.com.tw`, `taya.com.tw`, `solartech.com.tw`, `kyec.com.tw`, `skytech.com.tw`, `tse.com.tw`, `everenergy.com.tw`, `danengroup.com`, `longi.com`, `jinkosolar.com`, `trinasolar.com`, `firstsolar.com`, `csisolar.com`, `solaredge.com`, `enphase.com`, `sma.de`, `ormat.com`, `fervoenergy.com`, `voith.com`, `andritz.com`, `ecowavepower.com`, `nelhydrogen.com`, `itm-power.com`, `plugpower.com`, `bloomenergy.com`, `ballard.com`, `airliquide.com`, `linde.com`), Global & APAC OEMs/Foundations/Cables/EPCs (`cswind.com`, `gevernova.com`, `siemensgamesa.com`, `vestas.com`, `enercon.de`, `nordex-online.com`, `flender.com`, `gurit.com`, `kkwindsolutions.com`, `lmwindpower.com`, `schaeffler.com`, `skf.com`, `tpicomposites.com`, `zf.com`, `nkt.com`, `hellenic-cables.com`, `jdrcables.com`, `nexans.com`, `prysmian.com`, `global-sei.com`, `tekmargroup.com`, `bladt.dk`, `eew-group.com`, `sif-group.com`, `smulders.com`, `welcon.dk`, `arup.com`, `cowi.com`, `k2management.com`, `mottmac.com`, `niras.com`, `ramboll.com`, `tylin.com`, `semcomaritime.com`, `turnerandtownsend.com`, `woodthilsted.com`, `dnv.com`, `tuv.com`, `tuvsud.com`, `abl-group.com`, `cwind.global`, `deutsche-windtechnik.com`, `fairwind.com`, `james-fisher.com`, `peak-wind.com`, `swire-renewable-energy.com`, `ventoenergy.com`, `ptsc.com.vn`, `sapuraenergy.com`), **EU O&M — Blades, SCADA, Asset Mgmt & WTG/HV** (`bladefence.com`, `thecyberhawk.com`, `dvinblade.com`, `gevwindpower.com`, `mistrasgroup.com`, `skyspecs.com`, `anakata.co.uk`, `birlinntech.com`, `bladebug.co.uk`, `bladebug.com`, `roperobotics.com`, `aerones.com`, `ore.catapult.org.uk`, `cornis.fr`, `dangleacademy.com`, `perceptual-robotics.com`, `skagenbladetechnology.com`, `skagensmaleren.dk`, `naturalpower.com`, `onyxinsight.com`, `outsmart.nl`, `searoc.com`, `bachmann.com`, `greenbyte.com`, `powerfactors.com`, `altrad.com`, `enermech.com`, `opusintegrity.com`, `safinahgroup.com`, `bilfinger.com`, `cwind.group`, `forcetechnology.com`, `3sun.co.uk`, `aibel.com`, `bostonenergy.co.uk`, `buss-energy.com`, `connectedwind.com`, `fonenergyservices.com`, `globalwindservice.com`, `pdms.com`, `reetec.eu`, `res-group.com`, `scan-tech.no`, `swire-re.com`, `windea.de`, `aquaterraenergy.com`, `correllgroup.com`, `dynatechrenewables.com`, `echobolt.com`, `edshv.com`, `enova-service.de`, `gridinta.eu`, `ingeteam.com`, `jrdynamics.co.uk`, `mjrpower.com`, `rtswind.com`, `sedwell.com`, `ventusenergy.com`, `archerwell.com`, `windhoist.com`), **美洲運維廠商 — Blade, OSS/HV & Subsea O&M** (`ropepartner.com`, `spiewindconnect.com`, `abb.com`, `burnsmcd.com`, `kiewit.com`, `kalypsooffshore.com`, `canpac.ca`, `phnx-international.com`, `v2subsea.com`), **亞洲維運廠商 — KR/JP/CN/APAC EPC, Cables, WTG & O&M** (`actemium.com`, `gsentech.co.kr`, `skoceanplant.com`, `dongkuksnc.co.kr`, `hsgsungdong.com`, `daewooenc.com`, `gsenc.com`, `en.hdec.kr`, `kolonglobal.com`, `poscoenc.com`, `skecoplant.com`, `kps.co.kr`, `hyosungheavyindustries.com`, `iljinelectric.co.kr`, `taihan.com`, `atwom.co.kr`, `doosanenerbility.com`, `unison.co.kr`, `klem.co.kr`, `owcltd.com`, `windetect.com`, `okaoge.co.jp`, `jwd.co.jp`, `hokutaku-co.jp`, `horizon-om.com`, `jfe-eng.co.jp`, `eos-es.co.jp`, `akimoku.co.jp`, `hosaka.co.jp`, `dongfang.com`, `shanghai-electric.com`, `cnoocengineering.com`, `cccc3rd.com`, `powerchina.cn`, `dhhi.com.cn`, `muehlhan.com`, `t7global.com.my`, `deleum.com`), China OEMs (`envision-group.com`, `goldwind.com`, `myse.com.cn`, `sanyre.com`), TW Academic/Engineering (`ciche.org.tw`, `geotech.org.tw`, `esoe.ntu.edu.tw`, `ncree.org`, `ncku.edu.tw`, `ntu.edu.tw`, `mirdc.org.tw`, `airitilibrary.com`), Commercial Times, China Times/Wantrich, MoneyDJ, Anue (`cnyes.com`), DIGITIMES (`digitimes.com.tw`), EE Times TW (`eettaiwan.com`), TechNews Finance (`finance.technews.tw`), LTN Web (`ec.ltn.com.tw`), Newswitch, Nikkei, JWPA, WoodMac, Rystad, Fastmarkets (`fastmarkets.com`), Shanghai Metals Market (`metal.com`), Lynas (`lynasrareearths.com`), MP Materials (`mpmaterials.com`), USGS (`usgs.gov`), MOEA IDB (`moeaidb.gov.tw`) | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐 OR NKT) (風電 OR 風場 OR 離岸 OR 海底電纜) when:7d`
  - `("offshore wind" OR "wind turbine") ("Siemens Gamesa" OR Vestas OR "GE Vernova" OR Mingyang OR Goldwind OR Orsted OR Equinor OR RWE OR Iberdrola OR Vattenfall) when:7d`
- **RSS `<category>` Matches:** `foundation`, `turbine`, `cable`, `supply chain`, `installation`, `epc`, `contract`, `產業動態`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `公開資訊觀測站`, `海洋科技產業創新專區`, `MTIC`, `重訊`, `在手訂單`, `統包`, `世紀鋼`, `世紀風電`, `世紀能源`, `永冠`, `森崴`, `富崴能源`, `台船`, `興達海基`, `上緯`, `華新`, `華新麗華`, `華新卡萊威`, `大亞`, `天力`, `金豐`, `東元`, `中興電`, `華城`, `亞力`, `台朔重工`, `銘榮元`, `水下基礎`, `套筒`, `單樁`, `管架式`, `轉接段`, `塔架`, `鋼構`, `葉片`, `風機`, `變壓器`, `海纜`, `海底電纜`, `採購`, `合約`, `得標`, `訂單`, `供應鏈`, `供應鏈韌性`, `厚鋼板`, `稀土`, `重稀土`, `釹鐵硼`, `永磁`, `永久磁鐵`
  - **Korean / Japanese:** `두산에너빌리티`, `씨에스윈드`, `세아윈드`, `한화오션`, `SK오션플랜트`, `GS엔텍`, `LS전선`, `LS마린솔루션`, `현대건설`, `현대스틸산업`, `三菱商事`, `丸紅`, `サプライチェーン強靱化`
  - **English:** `foundation`, `turbine`, `blade`, `nacelle`, `cable`, `export cable`, `inter-array cable`, `CPS`, `transition piece`, `suction bucket`, `scour protection`, `GBS`, `epc`, `turnkey`, `contract`, `supplier`, `supply chain`, `monopile`, `jacket`, `walsin`, `nkt`, `siemens gamesa`, `vestas`, `ge vernova`, `mingyang`, `goldwind`, `doosan`, `cs wind`, `csbc`, `deme`, `15–22 MW`, `Tier-1 supplier`, `technician shortage`, `talent pipeline`, `working at heights`, `port marshalling`, `supply chain resilience`, `heavy-plate steel`, `NdFeB`, `neodymium`, `dysprosium`, `permanent magnets`, `direct-drive magnets`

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
| `site:` Indexed Portals | Government e-Procurement (`web.pcc.gov.tw`), InsightArise Tenders (`tenders.insightarise.com`), Ørsted Procurement (`orstedprocurement.com`), UAnalyze (`uanalyze.com.tw`), MOENV EIA (`eiadoc.moenv.gov.tw/eiaweb/`), 에너지경제신문 (`ekn.kr`), 시사저널e (`sidae.com`), 뉴스타파 (`newstapa.org`), Enerdata, S&P Global, Montel News, Global Energy Monitor (`globalenergymonitor.org`), FORESIGHT (`foresightdk.com`) | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `("offshore wind" OR "floating wind") (auction OR tender OR CfD OR AR7 OR AR8 OR "Clean Industry Bonus" OR BOEM OR "Crown Estate" OR lease OR permitting) when:7d`
  - `(洋上風力 OR 浮体式洋上風力 OR FLOWRA) (経産省 OR 公募 OR セントラル方式 OR ...) when:7d`
  - `(해상풍력 OR 부유식) (... OR 산업부 OR 기후에너지환경부 OR 입찰) when:7d`
- **RSS `<category>` Matches:** `planning`, `permitting`, `tender`, `auction`, `cfd`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `區塊開發`, `R3.1`–`R3.5`, `3-1`–`3-5`, `3之3`–`3之5`, `容量分配結果`, `2+1`, `選商`, `選商規則`, `競標`, `招標`, `決標`, `開標`, `流標`, `截標`, `標案`, `投標`, `得標金額`, `政府電子採購網`, `開發權`, `籌設許可`, `電業執照`, `容許使用`, `環評`, `環差`, `環評書件`, `海纜上岸`, `許可`, `行政契約`, `代墊工程款`, `優分析`
  - **Japanese / Korean:** `公募`, `再公募`, `評価方式`, `価格点`, `長期脱炭素電源オークション`, `セントラル方式`, `JOGMEC`, `入札`, `입찰`, `경쟁입찰`, `공공주도`, `집적화단지`, `계획입지`, `중기계획`, `25년`, `55 GW`, `2.2 GW`, `RPS 폐지`
  - **English:** `auction`, `re-auction`, `scoring`, `tender`, `bid`, `cfd`, `AR6`–`AR8`, `Allocation Round 6–8`, `Clean Industry Bonus`, `GEA-5`, `strike price`, `contracts for difference`, `lease`, `BNetzA`, `IJmuiden Ver`, `Nederwiek`, `ORESS`, `Sørlige Nordsjø`, `New York Bight`, `Gulf of Maine`, `WEA`, `permitting`, `permit`, `eia`, `environmental impact`, `consent`, `allocation`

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
| Direct Maritime RSS | Maritime Executive / MarineLink / ShipUniverse / Seatrade Maritime / Ocean News / Hydro International / Marine Technology News *(wind-filtered)* | `maritime-executive.com/articles.rss`, `marinelink.com/news/rss`, `shipuniverse.com/feed/`, `seatrade-maritime.com/rss.xml`, `oceannews.com/rss`, `hydro-international.com/rss`, `marinetechnologynews.com/rss` |
| `site:` Indexed Portals | Fisheries Agency (`fa.gov.tw`), MOTC IoT (`iot.gov.tw`), Customs Vessel Lookup (`portal.sw.nat.gov.tw`), MOI Marine & TENCC (`ocean.moi.gov.tw`), WeatherRisk (`weatherrisk.com`), GSMMA GeoMap (`geomap.gsmma.gov.tw`), NSTC Ocean Data Bank (`odb.nstc.gov.tw`), WRA Hydro (`gweb.wra.gov.tw`), TW Maritime/Ports & Fleet Intelligence (`jongshyn.com.tw`, `csbcnet.com.tw`, `cdwe.com.tw`, `twport.com.tw`, `tc.twport.com.tw`, `dfo.com.tw`, `crclass.org`, `iog-tw.com`, `tasanshang.com`, `prosperouswind.com`, `umo.com.tw`, `yihaioffshore.com`, `pkroffshore.com`, `damen.com`, `north-star.co.uk`, `vard.com`, `ulstein.com`, `strategicmarine.com`, `westwoodenergy.com`, `spinergie.com`, `sea-impact.com`, `pelergy.com`, `lungteh.com`, `hung-hua.com.tw`, `htoffshore.com`, `tsoe.org.tw`, `ntou.edu.tw`, `marine.org.tw`), Global Maritime/EPCI/Survey/Trackers & Int'l Maritime Associations (`allseas.com`, `cadeler.com`, `fredolsenwindcarrier.com`, `heerema.com`, `jumbomaritime.nl`, `mcdermott.com`, `saipem.com`, `swire.com`, `boskalis.com`, `clarksons.com`, `deme-group.com`, `equasis.org`, `jandenul.com`, `marinetraffic.com`, `seaway7.com`, `ship-technology.com`, `vanoord.com`, `vesselfinder.com`, `vesselsvalue.com`, `fugro.com`, `oceaninfinity.com`, `oeg.group`, `subsea7.com`, `technipfmc.com`, `apemltd.com`, `deep.nl`, `deltares.nl`, `egs-survey.com`, `gardline.com`, `geoquip-marine.com`, `mmaoffshore.com`, `iacs.org.uk`, `imo.org`, `iho.int`, `imca-int.com`, `intermanager.org`, `imarest.org`, `ics-shipping.org`, `iaphworldports.org`, `iala-aism.org`, `cirm.org`, `bimco.org`, `ampp.org`, `iadc.org`, `hellenicshippingnews.com`), **EU Subsea IMR, ROV & SOV/CTV Fleets** (`anatec.com`, `cathiegroup.com`, `deepoceangroup.com`, `dof.com`, `geoxyz.eu`, `hydrofix.co.uk`, `hyperbaricconsult.com`, `n-sea.com`, `sulmara.com`, `xocean.com`, `acteon.com`, `balmoralcomtec.com`, `uniquegroup.com`, `briggsmarine.com`, `powercsl.com`, `venterra-group.com`, `reachsubsea.no`, `isurvey-group.com`, `film-ocean.com`, `aqma.no`, `ducmarinegroup.com`, `jdcon.dk`, `firstmarinesolutions.com`, `oceaneering.com`, `irishseacontractors.com`, `leaskmarine.com`, `pharosoffshoregroup.com`, `rotech.co.uk`, `offshoremm.com`, `nof.co.uk`, `flexlife.co.uk`, `belugaseatech.co.uk`, `4subsea.com`, `hprrov.com`, `rovop.com`, `rovco.com`, `beam.global`, `ashtead-technology.com`, `seatronics-group.com`, `saab.com/products/seaeye`, `ecagroup.com`, `kferrotech.no`, `ikm.com`, `rsdiving.dk`, `actamarine.com`, `bs-offshore.com`, `bibbymarine.com`, `esvagt.com`, `glomar.nl`, `iwsfleet.com`, `lda.fr`, `mpi-offshore.com`, `njordoffshore.com`, `northstarshipping.co.uk`, `n-o-s.eu`, `ostensjo.no`, `seacatservices.com`, `seazip.com`, `vroon.nl`, `windcatworkboats.com`, `ziton.eu`), **美洲運維廠商 SOV/CTV Fleets** (`chouest.com`, `atlanticwindtransfers.com`, `seawardservices.com`), **亞洲維運廠商 — APAC Vessels, Shipyards & Subsea/ROV** (`hanwhaocean.com`, `samsungshi.com`, `nyk.com`, `mol.co.jp`, `tokyokisen.co.jp`, `fukadasalvage.co.jp`, `nipponsalvage.co.jp`, `penta-ocean.co.jp`, `yorigami.co.jp`, `nakabohtec.co.jp`, `cssc.net.cn`, `coscoshipping.com`, `cimc-raffles.com`, `zpmc.com`, `egssurvey.com.au`, `guardiangeomatics.com.au`, `uteccorporation.com`, `cyanrenewables.com`, `pacificradiance.com`, `posh.com.sg`, `synergymarinegroup.com`, `psamarine.com`, `franklinoffshore.com`, `divetechoffshore.com`, `mencast.com.sg`, `kimheng.com.sg`, `geonamics.com`, `str-subsea.com`, `pageo.co.id`, `sea-landtech.com`, `beex.sg`, `sbss.com`, `subdimension.global`, `wsoffshore.com`, `vietsov.com.vn`, `seahorse.com.vn`, `iconoffshore.com.my`, `clssubsea.com`, `mermaid-group.com`, `beacon-offshore.com`, `zea-quest.com`, `vantrisenergy.com`, `atlantissubsea.com`, `seascapesubsea.co.id`, `bskh.com.my`), Commercial Times, Yam News, World Maritime News, Offshore Energy, Riviera Maritime, Lloyd's List, TradeWinds | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 礙航公告 OR 航行安全 OR 嘉時航運 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場 OR 風電) when:7d`
- **RSS `<category>` Matches:** `vessel`, `maritime`, `shipping`, `cable-lay`, `installation vessel`, `port`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `航港局`, `漁業署`, `海巡署`, `礙航公告`, `航船布告`, `航行安全`, `航行空間`, `航道`, `海事工程`, `漁業補償`, `農業部漁業補償`, `漁會`, `漁民抗議`, `漁權`, `海纜安全`, `海纜斷裂`, `權宜輪`, `灰色地帶`, `海事人員`, `本國籍船員`, `外籍船員`, `船員荒`, `基地港`, `運維港`, `船員不足`, `해사인력`, `風電維運船`, `安裝船`, `佈纜船`, `布纜船`, `敷設船`, `工作船`, `維運船`, `工程船`, `風電船`, `運輸船`, `自升式`, `船舶`, `造船`, `船廠`, `海上模擬`, `動態定位`, `動態補償棧橋`, `東方風能`, `嘉時航運`, `台船環海`, `金屬中心`, `翡翠輪`, `商船三井`, `日本郵船`, `五洋建設`, `清水建設`, `台中港` / `臺中港`, `台北港` / `臺北港`, `興達港`, `高雄港`, `安平港`
  - **English:** `wtiv`, `sov`, `csov`, `ctv`, `vessel`, `cable-lay`, `cable laying`, `installation vessel`, `support vessel`, `jack-up`, `walk-to-work`, `W2W`, `DP2/DP3`, `trencher`, `cable burial`, `Jones Act`, `shipyard`, `maritime`, `marine`, `navigation warning`, `gangway`, `seafarer`, `cabotage`, `maritime labor`, `sea survival`, `port marshalling`, `Cadeler`, `Seaway 7`, `Subsea 7`, `Jan De Nul`, `Boskalis`, `Van Oord`, `Vard`, `Westcon`, `MOL`, `NYK`, `Penta-Ocean`, `orient wind power`, `orient adventurer`, `mp wind archer`, `pkr`, `cdwe`, `seaonics`, `green jade`, `wind port`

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
| `site:` Indexed Portals | POXA Main, T-REC Main, Taipower ETP (`etp.taipower.com.tw`), TWSE/TPEx (`twse.com.tw`, `tpex.org.tw`, `statementdog.com`, `goodinfo.tw`, `tradingview.com`, `tejwin.com`, `tdcc.com.tw`), TW Banks, Insurance & Law (`ctbcbank.com`, `bot.com.tw`, `esunbank.com`, `cathaybk.com.tw`, `megabank.com.tw`, `firstbank.com.tw`, `hncb.com.tw`, `tcb-bank.com.tw`, `bankchb.com`, `landbank.com.tw`, `tbb.com.tw`, `scsb.com.tw`, `taishinbank.com.tw`, `kgibank.com`, `ktb.com.tw`, `tcbbank.com.tw`, `entiebank.com.tw`, `bop.com.tw`, `skbank.com.tw`, `agribank.com.tw`, `eximbank.com.tw`, `lcs.com.tw`, `kpmg.com`, `tii.org.tw`, `cbc.gov.tw`, `fsc.gov.tw`, `nlia.org.tw`, `ba.org.tw`, `tabf.org.tw`), Global ECAs, PF Banks, Funds, Legal & Deal Platforms (`ksure.or.kr`, `credendo.com`, `eifo.dk`, `ukexportfinance.gov.uk`, `nexi.go.jp`, `jbic.go.jp`, `eulerhermes.com`, `bpifrance.com`, `inframationnews.com`, `proximoinfra.com`, `pfie.com`, `gtreview.com`, `renewablesnow.com`, `ijglobal.com`, `climatebonds.net`, `afry.com`, `pwc.com`, `deloitte.com`, `orrick.com`, `wfw.com`, `cliffordchance.com`, `linklaters.com`, `gcube-insurance.com`, `blackstone.com`, `aresmgmt.com`, `brookfield.com`, `apollo.com`, `partnersgroup.com`, `blackrock.com`, `ifminvestors.com`, `allianzgi.com`, `mufg.jp`, `smbc.co.jp`, `mizuhogroup.com`, `db.com`, `societegenerale.com`, `abnamro.com`, `natixis.com`, `bbva.com`, `hkbea.com`, `ocbc.com`, `commerzbank.com`, `kdb.co.kr`, `sbishinseibank.co.jp`, `jpmorgan.com`, `santander.com`, `kfw-ipex-bank.de`, `aon.com`, `group.bnpparibas`, `ca-cib.com`, `marsh.com`, `companiesmarketcap.com`, `lseg.com`, `bluenotes.anz.com`, `infolink-group.com`, `pvinsights.com`, `energytrend.com`), TW CPPA Developers, Buyers & Retailers (`taiwan-tta.com`, `new-greenpower.com`, `synererenewable.com`, `aquila-clean-energy-apac.com`, `baseloadcap.com`, `saswafer.com`, `sas-ses.energy`, `chailease.com.tw`, `aseglobal.com`, `tccg.com.tw`, `tsee.com.tw`, `tsmc.com`, `mrwatt.tw`, `hdrenewables.com`, `startrade.com.tw`, `fwenergy.com.tw`, `jv-holding.com`, `sutong.com.tw`, `promate.com.tw`, `yfy.com`, `sunnyfounder.com`, `southpower.com.tw`, `hualiengreenenergy.com.tw`, `shimenshan.com.tw`, `kiwienergy.com.tw`, `sunnyrich.com.tw`, `sdmonster.com.tw`, `tienengreen.com.tw`, `hotaimotor.com.tw`, `jardines.com`, `twcarbon.com.tw`, `gorilla-energy.com.tw`, `taiwancarbon.com`, `fetnet.net`, `taiwanmobile.com`, `mediatek.com`, `umc.com`, `winbond.com`, `nanya.com`, `airproducts.com`, `americanexpress.com`, `ecic.com`, `largan.com.tw`, `blog.google`), Investors (`cdpq.com`, `stonepeak.com`, `egco.com`, `gentari.com`, `gpscgroup.com`, `taiwanlife.com`, `transglobe.com.tw`, `cathayholdings.com`, `lantaugroup.com`), BusinessNext, Business Weekly, CommonWealth, Business Today, Wealth, GVM, Manager Today, Tier-3 TW Aggregators (`tw.news.yahoo.com`, `today.line.me`, `cmoney.tw`), Argus Media | Indexed via Google News `site:` queries |

### Category Keywords
- **Search Query Focus:**
  - `(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 綠電轉供 OR 台智電 OR 小額綠電 OR 再生能源憑證 OR T-REC OR RE100 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電 OR 綠電) when:7d`
- **RSS `<category>` Matches:** `business`, `finance`, `investment`, `ppa`, `cppa`, `offtake`, `綠電`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `聯貸`, `八大公股`, `融資`, `融保`, `國家融資保證`, `可融資性`, `專案融資`, `綠色金融`, `貸款`, `併購`, `股權出售`, `壽險`, `國泰人壽`, `合資`, `反壟斷`, `綠電交易`, `企業購電`, `買綠電`, `購售電`, `綠電轉供`, `綠電分售`, `綠電採購`, `小額綠電`, `餘電收購`, `迴避成本`, `台灣智慧電能`, `台智電`, `TSEE`, `泛官股售電`, `綠市集`, `餘電`, `電力交易市場`, `輔助服務`, `電力週報`, `T-REC`, `再生能源憑證`, `憑證中心`, `POXA`, `璞克斯`, `RE100`, `24/7 CFE`, `Scope 2`, `SBTi`, `碳交所`, `AIDC`, `資料中心`, `半導體`, `台積電`
  - **English:** `cppa`, `ppa`, `dppa`, `offtake`, `green power`, `wheeling`, `t-rec`, `re100`, `24/7 cfe`, `hourly matching`, `scope 2`, `sbti`, `bankability`, `vintage`, `tsmc`, `finance`, `financing`, `investment`, `syndicated loan`, `revenue`, `earnings`, `Cathay Life`, `merger clearance`, `divest`, `take-private`, `joint venture`, `farm-down`, `BCFR`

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
| `site:` Indexed Portals | TW/Global Energy Storage (`ic.tpex.org.tw`, `ida.gov.tw`, `syen.com.tw`, `rechargepower.com.tw`, `lithium-energy.com`, `liteon.com`, `fsp-group.com`, `yulonenergy.com.tw`, `aleees.com`, `ritwin.com.tw`, `benqmaterials.com`, `longenergy.com.tw`, `ginlong.com.tw`, `chromaate.com`, `gustech.com.tw`, `enetek.com.tw`, `concords.com.tw`, `acbel.com`, `atenergy.com.tw`, `rongcarbon.com`, `seetel-energy.com`, `grtek.com.tw`, `simplo.com.tw`, `fpg.com.tw`, `fluenceenergy.com`, `wartsila.com`, `sungrowpower.com`, `catl.com`, `lgensol.com`, `samsungsdi.com`), International Grid, Power Market & Storage Institutions (`neso.energy`, `entsoe.eu`, `cigre.org`, `iea.org`, `hydropower.org`, `ease-storage.eu`, `ldescouncil.com`, `benchmarkminerals.com`, `montel.energy`, `energycentral.com`, `power-eng.com`), Denki Shimbun (`denkishimbun.com`), 環境ビジネス online (`kankyo-business.jp`), Renewable Energy Institute (`renewable-ei.org`) | Indexed via Google News `site:` queries |

### Category Keywords
- **RSS `<category>` Matches:** `substation`, `grid`, `storage`, `bess`
- **Multilingual Classifier Keywords:**
  - **Chinese:** `併網`, `併聯點`, `電網`, `電網強韌` / `強韌電網`, `變電站`, `升降壓站`, `輸電`, `特高壓`, `南電北送`, `中電北送`, `配電`, `饋線`, `儲能`, `光儲合一`, `表後儲能`, `表前儲能`, `E-dReg`, `dReg`, `sReg`, `調頻備轉`, `即時備轉`, `補充備轉`, `構網型儲能`, `海上換流站`, `微電網`, `棄風`, `降載`, `降頻`, `電網壅塞`, `液流電池`
  - **English:** `substation`, `grid`, `transmission`, `hvdc`, `interconnect`, `interconnection queue`, `grid queue`, `storage`, `bess`, `grid-forming`, `synchronous condenser`, `statcom`, `offshore converter`, `ldes`, `flow battery`, `sodium-ion`, `curtailment`, `grid congestion`

---

## 8. Project Risk, Energy System & Exclusion Filters

Applied across categories to keep offshore wind signals sharp while preserving Taiwan energy-system context:

1. **Project Risk & Exits (`Project Risk & Exits`):** Tracks developer exits, administrative contract terminations, forfeited performance bonds, delistings, restructurings, and schedule delays (`違約`, `解約`, `撤資`, `退場`, `終止契約`, `停工`, `延宕`, `保證金`, `沒收保證金`, `下市`, `法電再生能源`, `工程會爭議調解`, `停損`, `虧損擴大`, `重組`, `stop-work order`, `lease suspension`, `force majeure`, `cost overrun`, `undersubscribed`).
2. **Regional Energy System Lanes (`Power Market & Grid`, `Energy Mix & Policy`):** Replaces the retired `Non-Wind` bucket across `+ Energy Context` on **Taiwan**, **China**, **Japan**, **Korea**, and **Other APAC**:
   - **Taiwan (`evaluateTaiwanEnergySystemGate`):** Tariffs, Taipower finances, reserve margins, E-dReg/dReg/sReg, `用電需求成長`/`用電成長`/`power siege`/`fab power`, `核管法`, carbon pricing (`TW-ETS`, `EU ETS`, `UK CBAM`, `QCPS`, `自主減量計畫`, `優惠費率`, `高碳洩漏風險`, `CBAM Article 9`), `CCUS`/guarded `CCS`/`PtX`/`e-methanol`/hydrogen/ammonia, `532配比`, guarded solar (`31.2 GW`/`太陽光電`/`光電`/`農地`/`水面型光電`/`汰換`), guarded geothermal (`深層地熱`/`EGS`/`土場`/`仁澤`/`冬山`/`圓山`/`大屯山`/`中油`/`豐宇綠能`), ocean energy (`Eco Wave`/`海洋能`/`波浪發電`).
   - **China (`evaluateChinaEnergySystemGate`):** `全国碳市场`/`碳市场`/`CCER`, `绿电`/`绿证`, `电力市场`/`电力现货`, `特高压`/`柔性直流`, `新型储能`/`抽水蓄能`, `新能源消纳`/`电网消纳`, `煤电转型`, `双碳`/`能源法`, `绿氢`/`绿氨`/`绿色甲醇`/`CCUS`, `算力中心`/`数据中心用电`.
   - **Japan (`evaluateJapanEnergySystemGate`):** `GX-ETS`, `GXリーグ`, `GX推進法`, `GX経済移行債`, `排出量取引`, `カーボンプライシング`, `水素基本戦略`, `アンモニア混焼`, `CCS回収`, `長期脱炭素電源オークション`, `第6/7次エネルギー基本計画`, `OCCTO`, `系統増強`, `連系線`, `系統用蓄電池`/`BESS`, `出力制御`, `ワット・ビット連携`.
   - **Korea (`evaluateKoreaEnergySystemGate`):** `K-ETS`, `배출권거래제`, `탄소국경조정제도`, `CHPS`, `청정수소`, `암모니아 혼소`, `탄소포집`, `전력수급기본계획`/`전기본`, `KPX`, `계통연계`, `계통포화`, `출력제어`, `차세대 원전`/`SMR`, `데이터센터 전력` *(blocks Czech nuclear exports via `FOREIGN_FOR_KR`)*.
   - **Other APAC (`evaluateApacEnergySystemGate`):** Cross-border power imports and corporate PPAs (`Sun Cable`, `ASEAN Power Grid`, Singapore 6 GW low-carbon imports, Vietnam `DPPA`).
3. **Orthogonal Event & Feature Signals:** `event_type` includes `corporate_ma`, `decommissioning`, `legal_dispute`, `security_incident`, `fisheries_dispute`, `policy_ruling`, `incident`, etc., paired with `entity:safety_incidents`, `entity:security_legal`, `entity:circularity`, `entity:ecology`, `entity:typhoon_resilience`, `entity:workforce_gwo`, `entity:carbon_pricing`, `entity:critical_minerals`, `entity:hydrogen_ccus`, `entity:ma_investors`, `entity:solar_pv`, `entity:geothermal`, and `entity:ocean_energy`.
4. **Pure-Onshore Exclusion (`passesPureOnshoreExclusion`):** Articles mentioning onshore wind without `offshore` / `floating` context are dropped, while offshore wind grid-connection / onshore substation articles are preserved.
5. **Cross-Category Multi-Tagging:** Articles can hold up to 3 tags across all 15 topic tags.
6. **Mainland China / Off-Topic Exclusion (`scoreTaiwanRelevance` / `China` / `Japan` / `Korea` / `Apac`):** Dedicated **China** tab scores mainland outlets and entities (`CN_PUBLISHER`, `CN_STRONG_ENTITIES`, `CN_PLACE_ENTITIES`) positively via `scoreChinaRelevance`, while `BLOCKED_PRC_SOURCES` and `PRC_ONLY_TERMS` continue to keep mainland-only stories isolated from **Taiwan**, **Japan**, **Korea**, and **Other APAC**.

---

## 9. Safety & Incidents

**UI Topic Tag:** `Safety & Incidents`

- **Chinese:** `葉片斷裂`, `葉片脫落`, `葉片破損`, `火災`, `失火`, `工安`, `職災`, `停機`, `調查` *(incident/safety/noise-bounded)*, `人員落海`, `船舶碰撞`, `觸礁`, `傾覆`, `漏油`
- **English:** `blade failure`, `blade crack/damage/detachment`, `\bfire\b` *(word-bounded, avoids `Firefly`)*, `root cause`, `exclusion zone`, `suspension order`, `serious defect`, `robotics`, `digital twin`, `fatality`, `turbine fire/collapse`

---

## 10. Security, Legal & Trade

**UI Topic Tag:** `Security, Legal & Trade`

- **Chinese:** `資安`, `網路安全`, `中資`, `紅色供應鏈`, `WTO`, `世界貿易組織`, `仲裁`, `訴訟`, `興訟`, `控告`, `禁制令`, `假處分`, `國安審查`, `海纜安全`, `海纜斷裂`, `海纜保護`, `權宜輪`, `灰色地帶`, `海巡署`, `關鍵礦物`, `稀土`, `重稀土`, `釹鐵硼`, `永磁`, `永久磁鐵`, `磁性材料`, `出口管制`, `反傾銷`, `反補貼`, `關稅`, `301條款`, `232條款`, `受關注外國實體`
- **Japanese / Korean:** `重要鉱物`, `レアアース`, `永久磁石`, `ネオジム磁石`, `輸出規制`, `핵심광물`, `희토류`, `영구자석`, `수출통제`, `관세`
- **English:** `cybersecurity act`, `NZIA`, `Net-Zero Industry Act`, `Mingyang` *(weighted +5 with security/ban/EU/UK context, +2 alone)*, `remote access`, `injunction`, `stop-work order`, `lawsuit`, `litigation`, `arbitration`, `radar`, `national security review`, `local content dispute`, `subsea cable sabotage/resilience`, `gray-zone`, `critical minerals`, `rare earths`, `NdFeB`, `neodymium`, `dysprosium`, `permanent magnets`, `direct-drive magnets`, `FEOC`, `anti-dumping`, `countervailing`, `tariffs`, `export controls`, `Section 232/301`, `CRMA`
- **Tracked Portals (`site:` indexed):** `trade.gov.tw`, `moeaitc.gov.tw`, `web.customs.gov.tw`, `bis.gov`, `ustr.gov`, `wto.org`, `usgs.gov`, `iea.org/topics/critical-minerals`, `fastmarkets.com`, `metal.com`, `lynasrareearths.com`, `mpmaterials.com`

---

## 11. Decommissioning & Circularity

**UI Topic Tag:** `Decommissioning & Circularity`

- **Chinese:** `葉片回收`, `回收葉片`, `碳纖維`, `微波熱裂解`, `熱裂解`, `可回收樹脂`, `EzCiclo`, `循環經濟`, `除役`, `拆解`, `退場拆除`
- **English:** `blade recycling`, `RecyclableBlade`, `end-of-life`, `circularity`, `circular economy`, `pyrolysis`, `decommissioning`, `repowering` *(wind/blade-bounded; solar repowering stays in `Energy Mix & Policy`)*

---

## 12. Environment & Ecology

**UI Topic Tag:** `Environment & Ecology`

- **Chinese:** `白海豚`, `中華白海豚`, `鯨豚`, `海豚`, `擱淺` *(cetacean-bounded)*, `水下噪音`, `打樁`, `觀察員` *(marine/ecology/audit-bounded)*, `海保署`, `海洋保育署`, `海洋發展基金`, `累積影響評估`, `海洋空間規劃`, `生物多樣性`, `鳥類`, `候鳥`
- **English:** `humpback dolphin`, `cetacean`, `marine mammal observer`, `pile driving noise`, `underwater noise`, `cumulative impact`, `marine spatial planning`, `bycatch`, `stranding`, `seabird`, `avian`, `biodiversity`
- **Tracked Portals (`site:` indexed):** `oca.gov.tw`, `namr.gov.tw`, `nodass.namr.gov.tw`, `eiadoc.moenv.gov.tw`, `biodiv.sinica.edu.tw`, `portal.taibif.tw`, `cetaceans.org.tw`, `bird.org.tw`, `wbst.org.tw`, `e-info.org.tw`, `greenpeace.org/taiwan/`, `tethys.pnnl.gov`, `ices.dk`, `uk.whales.org`, `birdlife.org`, `iucn.org`, `rwsc.org`, `orjip.org.uk`, `offshore-coalition.eu`

---

## 13. Social Media & Custom RSS Bridges

**UI Indicator:** `Social` pill badge next to `LinkedIn` / `Facebook` source labels (`ArticleList.tsx`)

- **Built-in Google News Social RSS Feeds (`hubIngest.ts`, `when:14d`, 13 active feeds covering 32 tracked company/industry pages + general social queries):**
  - **Global (4 feeds):** Broad `site:linkedin.com/{posts,pulse,company}` & `site:facebook.com`, plus targeted company feeds covering 14 LinkedIn pages (`Boskalis`, `Clarksons`, `DEME`, `Jan De Nul`, `Van Oord`, `GE Vernova`, `Siemens Gamesa`, `Vestas`, `Fugro`, `Subsea 7`, `TechnipFMC`, `Iberdrola`, `Ørsted`, `RWE`) and 9 Facebook pages (`DEME`, `Jan De Nul`, `Van Oord`, `GE Vernova`, `Siemens Gamesa`, `Vestas`, `Fugro`, `Subsea 7`, `Iberdrola`)
  - **Taiwan (ZH-TW & EN, 3 feeds):** Public LinkedIn & Facebook posts covering Taiwan developers (`沃旭`/`風睿`/`海龍`/`渢妙`), `TOWIA`, `MIRDC`, `TIWTC`, green-power deals, plus tracked TW company & offshore service LinkedIn/Facebook pages (`ITRI`, `Delta Electronics`, `TSMC`, `MediaTek`, `WindTAIWAN`, `Eunika`, `Maxlines Offshore`, `TOWSC`)
  - **China (EN/ZH, 1 feed):** Public LinkedIn & Facebook posts covering China offshore wind, `Mingyang`, `Goldwind`, `Envision`, and `CWEA`
  - **Japan (JA & EN, 2 feeds):** Public LinkedIn & Facebook posts covering `洋上風力`, `FLOWRA`, `JWPA`, `METI`, and `JERA`
  - **Korea (KO & EN, 2 feeds):** Public LinkedIn & Facebook posts covering `해상풍력`, `부유식`, `Bandibuli`/`Firefly`, and `Sinan`
  - **Other APAC (EN, 1 feed):** Public LinkedIn & Facebook posts covering `Australia`/`Gippsland`, `Philippines`/`GEA-5`, `Vietnam`, `Singapore`, `Sun Cable`, and `DPPA`
- **Custom RSS/Atom Social Bridges (`CUSTOM_SOCIAL_FEEDS` env var):**
  - Accepts comma- or newline-separated RSS/Atom bridge URLs (e.g., RSS.app or FetchRSS feeds pointing to public LinkedIn company pages or Facebook pages) in addition to the built-in feeds.
- **Title & Summary Normalization (`normalizeSocialPostTitleAndSummary`):** Extracts concise editorial `【...】` headers or first-sentence `<=125`-char headlines from long LinkedIn/Facebook RSS titles while preserving the full post body in `summary`.


