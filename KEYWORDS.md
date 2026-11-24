# Verifiable Search Feeds, Keywords & Filtering Rules

This document mirrors the exact RSS feeds, search queries, relevance scoring lists, exclusion filters, and topic classification keywords active in `server.ts`.

---

## 1. RSS Feed Inputs

### Global Offshore Wind (`GLOBAL_FEEDS` — 3 feeds)
| # | Type | Feed / Decoded Query | Notes |
|---|------|----------------------|-------|
| G1 | Direct Trade RSS | `https://www.offshorewind.biz/feed/` | Up to 50 recent industry items with native `<category>` tags |
| G2 | Direct Trade RSS | `https://www.koreawindintel.com/rss/` | Up to 15 Korea offshore wind items (`Daily News` & `KWI Weekly`) |
| G3 | Google News RSS (EN) | `"offshore wind farm" -onshore when:7d` | Broad English global offshore wind farm coverage (`hl=en-US&gl=US`) |

### Taiwan Offshore Wind (`TAIWAN_FEEDS` — 13 feeds)
| # | Locale | Scope | Exact Search Query (`when:7d`) |
|---|--------|-------|--------------------------------|
| T0 | Direct Trade RSS | International coverage of Taiwan | `https://www.offshorewind.biz/feed/` *(filtered via Taiwan Relevance Scorer)* |
| T1 | EN (`en-US`) | Broad Taiwan wind | `Taiwan ("offshore wind" OR "wind farm" OR "wind power" OR "wind energy") when:7d` |
| T2 | EN (`en-US`) | Major projects & developers | `("Hai Long" OR "Fengmiao" OR "Formosa 1" OR "Formosa 2" OR "Formosa 4" OR "Yunneng" OR "Zhong Neng" OR "Orsted" OR "Synera" OR "CIP" OR "Northland Power" OR "RWE" OR "EDF" OR "Iberdrola" OR "Skyborn" OR "Corio" OR "JERA") Taiwan (wind OR energy) when:7d` |
| T3 | EN (`en-US`) | Taiwanese & regional outlets | `Taiwan ("floating wind" OR "wind turbine" OR "wind energy" OR "offshore wind") ("Focus Taiwan" OR "Taipei Times" OR Taipower OR MOEA OR Orsted OR Synera OR CIP OR Northland OR Yunneng OR Fengmiao) when:7d` |
| T4 | ZH-TW (`zh-TW`) | Core offshore wind | `離岸風電 when:7d` |
| T5 | ZH-TW (`zh-TW`) | Wind farms & floating wind | `(離岸風場 OR 風電場 OR 浮動式風電 OR 浮式風電 OR 風力發電) 台灣 when:7d` |
| T6 | ZH-TW (`zh-TW`) | Policy, Zonal Dev & Ministries | `(區塊開發 OR 風電國產化 OR 能源署 OR 經濟部 OR 產發署 OR 航港局 OR 海保署 OR 漁業署) (離岸風電 OR 風力發電) when:7d` |
| T7 | ZH-TW (`zh-TW`) | Green power, CPPA & Finance | `(綠電交易 OR 企業購電 OR CPPA OR 購售電 OR 聯貸 OR 融保 OR 台積電) (離岸風電 OR 風場 OR 風電) when:7d` |
| T8a | ZH-TW (`zh-TW`) | Taiwan projects & developers | `(沃旭 OR 風睿 OR 海龍 OR 渢妙 OR 允能 OR 中能 OR 海盛 OR 又德 OR 海鼎 OR 北陸能源 OR 哥本哈根基礎建設 OR 萊茵 OR 法電 OR 道達爾 OR 科理歐 OR 捷熱 OR CIP) (風電 OR 風場 OR 離岸) when:7d` |
| T8b | ZH-TW (`zh-TW`) | Local supply chain & OEMs | `(世紀鋼 OR 世紀風電 OR 世紀能源 OR 興達海基 OR 森崴 OR 永冠 OR 東方風能 OR 台船環海 OR 天力 OR 上緯 OR 華新 OR 大亞 OR 東元 OR 中興電 OR 華城 OR 亞力 OR 金豐) (風電 OR 風場 OR 離岸) when:7d` |
| T9 | ZH-TW (`zh-TW`) | Maritime, vessels & ports | `(海事工程 OR 風電維運 OR 水下基礎 OR 安裝船 OR 佈纜船 OR 維運船 OR 台中港 OR 台北港 OR 興達港 OR 高雄港 OR 安平港) (離岸風電 OR 風場) when:7d` |
| T10 | ZH-TW (`zh-TW`) | Major TW business & tech press | `(離岸風電 OR 離岸風場) (site:ctee.com.tw OR site:money.udn.com OR site:ltn.com.tw OR site:technews.tw) when:7d` |
| T11 | ZH-TW (`zh-TW`) | CNA & trade/sustainability press | `(離岸風電 OR 離岸風場) (source:cna.com.tw OR site:reccessary.com OR site:energytrend.com.tw OR site:e-info.org.tw OR site:cw.com.tw OR site:bnext.com.tw OR site:businesstoday.com.tw) when:7d` |

> **All Digest (`ALL_FEEDS`):** Deduplicated union of `GLOBAL_FEEDS` + `TAIWAN_FEEDS` (15 unique feeds total).

---

## 2. Energy & Wind Relevance Gate

Non-dedicated feeds (Google News RSS) must match either `WIND_CORE_KEYWORDS` or `NON_WIND_ENERGY_KEYWORDS` in `title + summary` (case-insensitive):

- **`WIND_CORE_KEYWORDS`:**
  - **Chinese:** `離岸風`, `離岸風場`, `風電場`, `風電`, `風場`, `風機`, `風力發電`, `風力`, `風能`, `浮動式`, `浮式風`, `水下基礎`, `海事工程`, `風機葉片`, `區塊開發`, `海龍`, `沃旭`, `風睿`, `渢妙`, `允能`, `中能`, `海盛`, `又德`, `海鼎`, `北陸能源`, `世紀鋼`, `世紀風電`, `世紀能源`, `永冠`, `森崴`, `東方風能`, `台船環海`, `興達海基`, `天力`, `金豐`
  - **English:** `offshore wind`, `wind farm`, `wind power`, `wind energy`, `wind turbine`, `floating wind`, `hai long`, `fengmiao`, `yunneng`, `zhong neng`, `formosa 1–4`, `orsted`, `ørsted`, `synera`, `northland`, `rwe`, `iberdrola`, `corio`, `skyborn`, `monopile`, `jacket`, `wtiv`, `sov`, `ctv`, `cppa`, `substation`

- **`NON_WIND_ENERGY_KEYWORDS` (isolated into the `Non-Wind` category):**
  - **Chinese:** `太陽能`, `太陽光電`, `光電`, `漁電共生`, `農電`, `水力發電`, `小水力`, `抽蓄`, `地熱`, `生質能`, `氫能`, `氨能`, `核電`, `核能`, `核四`, `核三`, `核二`
  - **English:** `solar`, `photovoltaic`, `pv`, `hydropower`, `hydroelectric`, `pumped hydro`, `geothermal`, `biomass`, `biogas`, `nuclear`, `green hydrogen`

---

## 3. Taiwan Relevance & PRC/Foreign Filtering (`scoreTaiwanRelevance >= 2`)

Applied on the **Taiwan Offshore Wind** tab after stripping the publisher suffix (`" - Source Name"`) from the headline and summary:

- **Hard Block (`-99`):**
  - **`BLOCKED_PRC_SOURCES`:** `大公文匯`, `香港商報`, `香港商报`, `文匯報`, `大公報`, `新華`, `人民網`, `環球網`, `央視`, `澎湃`, `觀察者`, `中評社`, `香港01`, `東方財富`, `新浪`, `搜狐`, `網易`, `騰訊`, `鷹眼觀察`, `經濟通`, `etnet`, `信報`, `星島`, `明報`, `財聯社`, `證券時報`, `每日經濟新聞`, `第一財經`, `界面新聞`, `智通財經`, `格隆匯`
  - **`PRC_ONLY_TERMS`** *(blocked if no Taiwan geo or Taiwan entity is present)*: `海上風電`, `中廣核`, `三峽集團`, `國家電投`, `華能`, `大唐`, `華電`, `國家能源集團`, `龍源電力`, `明陽智能`, `金風科技`, `遠景能源`, `東方電氣`, `運達股份`, `上海電氣`, `十四五`, `十五五`, `深圳`, `廣東`, `江蘇`, `陽江`, `揭陽`, `海南`, `遼寧`, `廣西`, `寧波`, `鹽城`, `如東`, `珠海`, `汕頭`, `湛江`, `青島`, `大連`, `渤海`, `東海風電`
- **Positive Signals:**
  - **`TW_STRONG_ENTITIES` (`+3`):** `海龍` / `Hai Long`, `渢妙` / `Fengmiao`, `海洋風電` / `Formosa`, `海能`, `允能` / `Yunneng`, `彰芳`, `西島`, `大彰化` / `Greater Changhua`, `中能` / `Zhong Neng`, `台電二期`, `海盛`, `又德`, `北能`, `海鼎`, `能源署`, `產發署`, `經濟部`, `航港局`, `海保署`, `漁業署`, `台電` / `Taipower`, `區塊開發`, `R3.1`–`R3.3`, `3-1`–`3-4`, `國產化`, `躉購`, `融保`, `台中港`, `台北港`, `興達港`, `高雄港`, `安平港`, `馬公港`, `彰化`, `苗栗`, `雲林`, `澎湖`, `嘉義`, `大南科`, `世紀鋼`, `世紀風電` / `Century Wind`, `世紀能源` / `Century Energy`, `台船` / `CSBC`, `森崴` / `Shinfox`, `永冠` / `Yeong Guan`, `東方風能` / `Dong Fang`, `上緯` / `Swancor`, `興達海基`, `天力`, `金豐`, `東元`, `中興電`, `士林電機`, `華新麗華`, `北陸能源` / `Northland`, `哥本哈根基礎建設`, `萊茵`, `台積電` / `TSMC`, `華城`, `亞力`, `大亞`, `華新`, `兆豐`, `中鋼`, `星能`, `歐商`, `賴建信`
  - **`TW_GEO` (`+2`):** `台灣`, `臺灣`, `Taiwan`, `中華民國`
  - **`TW_PUBLISHER` (`+2`):** `中央社`, `經濟日報`, `工商時報`, `自由時報`, `自由財經`, `TechNews`, `科技新報`, `Reccessary`, `太報`, `民報`, `TNL` / `The News Lens` / `關鍵評論網`, `Taipei Times`, `Focus Taiwan`, `Taiwan News`, `EnergyTrend`, `環境資訊中心`, `天下雜誌`, `今周刊`, `數位時代`, `風傳媒`, `公視`, `Yahoo`, `LINE TODAY`, `鉅亨網`, `中時新聞網`, `UDN`, `NOWnews`, `人間福報`, `商傳媒`, `壹蘋`, `MoneyDJ`, `中國時報`, `中時`, `Rti` / `中央廣播`, `BigGo`, `聚財網`, `CMoney`
- **Foreign Headline Penalty (`-4` if `FOREIGN_GEO` appears in core headline without a Taiwan geo/entity in headline):**
  - `中國`, `大陸`, `廣東`, `江蘇`, `浙江`, `福建`, `山東`, `陽江`, `揭陽`, `深圳`, `海南`, `遼寧`, `廣西`, `香港`, `澳門`, `美國`, `紐澤西`, `川普`, `新英格蘭`, `麻州`, `紐約`, `英國`, `蘇格蘭`, `愛爾蘭`, `北海`, `波蘭`, `波羅的海`, `德國`, `荷蘭`, `丹麥`, `法國`, `挪威`, `比利時`, `歐洲`, `歐盟`, `日本`, `韓國`, `南韓`, `越南`, `菲律賓`, `澳洲`, `印度`, `紐西蘭` + English equivalents (`United States`, `New Jersey`, `New England`, `Massachusetts`, `New York`, `Trump`, `Britain`, `North Sea`, `Europe`, `Germany`, `Denmark`, `Ireland`, `Poland`, `Baltic`, `Norway`, `Belgium`, `Netherlands`, `France`, `South Korea`, `Australia`, `Philippines`, `Japan`, `Korea`, `Vietnam`, `China`, `Guangdong`, `Scotland`).

---

## 4. Topic Tag Classification Rules (`classifyArticleTopics`, max 3 tags/article)

| Topic Tag | Native RSS `<category>` Matches | Bilingual Keyword Rules |
|-----------|-------------------------------|-------------------------|
| **Non-Wind** *(priority 8 when primary)* | — | Non-wind energy terms (`NON_WIND_ENERGY_KEYWORDS`) in headline without `WIND_HEADLINE_STRONG`, or anywhere in text without `WIND_CORE_KEYWORDS`. Suppresses `Wind Farm Update`. |
| **Floating Wind** | `floating` | `浮動式`, `浮式風`, `浮動平台`, `浮式風機`, `示範風場`, `半潛式`, `張力腿`, `動態海纜`, `floating wind`, `semi-submersible`, `spar`, `tlp`, `dynamic cable`, `mooring` |
| **Government & Policy** | `authorit*`, `government`, `policy`, `regulat*`, `ministry` | `經濟部`, `能源署`, `產發署`, `行政院`, `環境部`, `交通部`, `航港局`, `海委會`, `海保署`, `漁業署`, `標準局`, `國發會`, `立法院`, `立院`, `政府`, `部長`, `次長`, `經濟部長`, `官員`, `政策`, `法規`, `條例`, `國產化`, `躉購`, `放寬`, `放行`, `補貼`, `能源轉型`, `賴建信`, `郭智輝`, `龔明鑫`, `government`, `gov't`, `ministry`, `minister`, `moea`, `motie`, `meti`, `doe`, `boem`, `crown estate`, `european commission`, `authority`, `regulator`, `policy`, `legislation`, `subsidy`, `localization`, `local content`, `energy transition`, `president`, `mayor` |
| **Tenders & Permitting** | `planning`, `permitting`, `tender`, `auction`, `cfd` | `區塊開發`, `R3.1`–`R3.3`, `3-1`–`3-4`, `選商`, `競標`, `招標`, `開標`, `開發權`, `籌設許可`, `電業執照`, `容許使用`, `環評`, `環差`, `環境影響評估`, `海纜上岸`, `審查`, `許可`, `行政契約`, `申設`, `auction`, `tender`, `bid`, `bidding`, `bid review`, `cfd`, `permitting`, `permit`, `consent`, `consenting`, `planning`, `allocation`, `lease auction`, `site exclusivity` |
| **Supply Chain & Contracts** | `foundation`, `turbine`, `vessel`, `cable`, `supply chain`, `installation`, `port`, `epc`, `contract` | `世紀鋼`, `世紀風電`, `世紀能源`, `永冠`, `森崴`, `東方風能`, `台船`, `興達海基`, `上緯`, `華新`, `大亞`, `天力`, `金豐`, `東元`, `中興電`, `華城`, `亞力`, `台朔重工`, `銘榮元`, `水下基礎`, `套筒`, `單樁`, `管架式`, `塔架`, `葉片`, `風機`, `變壓器`, `海纜`, `海事工程`, `安裝船`, `佈纜船`, `工作船`, `維運船`, `台中港`, `台北港`, `興達港`, `高雄港`, `安平港`, `採購`, `合約`, `得標`, `訂單`, `供應鏈`, `foundation`, `turbine`, `vessel`, `cable`, `epc`, `contract`, `supply chain`, `manufacturer`, `shipyard`, `monopile`, `jacket`, `nacelle`, `blade`, `tower`, `geotechnical`, `subsea`, `wtiv`, `sov`, `ctv`, `deme`, `siemens gamesa`, `vestas`, `doosan`, `hanwha`, `hyundai` |
| **Finance & CPPA** | `business`, `finance`, `investment`, `ppa`, `offtake` | `聯貸`, `融資`, `融保`, `專案融資`, `綠色金融`, `貸款`, `綠電交易`, `企業購電`, `買綠電`, `購售電`, `CPPA`, `PPA`, `併購`, `入股`, `股權`, `外資投資`, `發債`, `綠色債`, `台積電`, `TSMC`, `finan*`, `loan`, `acquire`, `acquisition`, `stake`, `equity`, `fund`, `cppa`, `offtake`, `revenue`, `earnings`, `bank`, `credit` |
| **Grid & Storage** | `substation`, `grid`, `storage`, `bess` | `併網`, `併聯點`, `電網`, `電網強韌`, `變電站`, `升降壓站`, `輸電`, `配電`, `饋線`, `儲能`, `substation`, `grid`, `transmission`, `interconnect`, `storage`, `bess`, `curtailment` |
| **Wind Farm Update** | `wind farm`, `project update` *(unless `Non-Wind`)* | `商轉`, `完工`, `併聯`, `安裝`, `吊裝`, `運維`, `維運`, `開工`, `動工`, `風場`, `海龍`, `渢妙`, `大彰化`, `彰芳`, `西島`, `中能`, `允能`, `海盛`, `又德`, `海鼎`, `wind farm`, `installation`, `installed`, `commissioned`, `commissioning`, `full capacity`, `full throttle`, `operation`, `o&m`, `construction`, `milestone`, `remediation`, `anma`, `sinan`, `dogger bank`, `nordlicht` |
