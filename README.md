# Offshore Wind News Agent

Bilingual (Traditional Chinese & English) RSS news aggregator focused on **Taiwan** and **Global** offshore wind markets, featuring multi-stage relevance filtering, overlapping-story clustering, industry topic tagging, and on-demand headline translation.

---

## Features

- **Five Curated Views:**
  - **Taiwan (`#/taiwan`):** 44 targeted feeds combining `OffshoreWIND.biz`, `WindTAIWAN` (6 sections), `PTS (公視新聞網)`, `The Reporter (報導者)`, `Economic Daily / UDN (經濟日報・聯合報產經)`, `LTN Business (自由財經)`, `MOEA Energy Administration` (RSS & News archive), `Wind Power Single Service Window`, `Maritime & Port Bureau (航港局)` (Navigation Warnings & Wind Channel Safety), `Storm Media`, `EnergyOMNI`, `POXA Energy`, `Reccessary` (3 sections), `T-REC`, `TechNews` (Main & Energy Tech), `CNA Finance/Technology`, `Taipei Times`, and bilingual Google News `site:` queries covering all 6 Taiwan categories (`Policies`, `Windfarms`, `Supply chain`, `Tender`, `Vessel`, `CPPA / PPA / Green Power`).
  - **Japan (`#/japan`):** 8 bilingual feeds combining `OffshoreWIND.biz`, `Smart Japan`, `WindTAIWAN`, and EN/JA queries covering METI rounds, Akita/Choshi/Ishikari/Goto projects, and Japanese utilities/consortia.
  - **Korea (`#/korea`):** 12 bilingual feeds combining `Korea Wind Intelligence`, `OffshoreWIND.biz`, `Electric Times (전기신문)`, `Energy News (에너지신문)`, `Today Energy (투데이에너지)`, `E2 News (이투뉴스)`, `WindTAIWAN`, and EN/KO MOTIE/tender queries.
  - **Global (`#/global`):** 23 feeds combining direct wind/maritime/energy RSS (`OffshoreWIND.biz`, `Recharge`, `Windpower Monthly`, `Windpower Engineering`, `CleanTechnica Wind`, `GWEC`, `REVE`, `Windfair`, `Energy-Storage.News`, `gCaptain`, `Splash247`, `Canary Media`, `Heatmap News`, `Utility Dive`, `T&D World`, `Electrek`, `Windpowernl`, `WindTAIWAN`), global & European Google News queries, auctions (`CfD`, `BOEM`, `Crown Estate`), OEMs, and trade press (`reNEWS`, `4C Offshore`, `Offshore Energy`, `The Guardian`, `RenewableUK`).
  - **All (`#/all`):** Deduplicated union of all 79 unique feeds.
- **Topic Tags & Filter Bar:**
  - `Wind Farm Update` · `Government & Policy` · `Tenders & Permitting` · `Supply Chain & Contracts` · `Vessel & Maritime` · `Finance & CPPA` · `Floating Wind` · `Grid & Storage` · `Non-Wind`
- **Story Clustering:** Groups overlapping reports covering the same news event across outlets, keeping the highest-priority primary source visible with a `+N other sources` drawer.
- **Per-Article Headline Translation:** On-demand `Translate` button on Traditional Chinese (`繁中`), Japanese (`日本語`), and Korean (`한국어`) cards to view English offshore-wind-domain translations alongside original headlines.
- **Trainable Top Stories & Shared Company Memory:** Like/Dislike ranking synced across devices and teammates on your company email domain via Firebase Auth + Firestore (or local browser storage when signed out).
- **Search, Language & Time Filters:** Filter by keyword (across titles, translations, summaries, topics, and clustered sources), language (`All` / `EN` / `繁中` / `日本語` / `한국어`), and recency (`24h` / `3d` / `7d`).

---

## Verifiable Keyword & Feed Inventory

All search feeds, relevance keywords, and exclusions are documented verbatim in **[KEYWORDS.md](./KEYWORDS.md)** (organized by region) and **[KEYWORDS_BY_CATEGORY.md](./KEYWORDS_BY_CATEGORY.md)** (organized by industry category: `Policies`, `Windfarms`, `Supply chain`, `Tender`, `Vessel`, `CPPA / PPA / Green Power`, `Grid & Storage`), matching `server.ts` 1:1.

### Summary of Active Taiwan Search Scopes (`TAIWAN_FEEDS`)
1. **Direct RSS & Gov/Industry Portals:** `offshorewind.biz/feed/`, `windtaiwan.com` (6 sections), `ea01.moeaea.gov.tw`, `moeaea.gov.tw` (RSS + Archive), `motcmpb.gov.tw` (`483` & `10094`), `news.pts.org.tw`, `twreporter.org`, `money.udn.com`, `news.ltn.com.tw/rss/business.xml`, `cdn.technews.tw/feed/`, `rsscna/{finance,technology}`, `taipeitimes.com`, `storm.mg`, `energy-omni.com` (ZH/EN), `info.poxa.io`, `reccessary.com`, `trec.org.tw`
2. **Policies:** `經濟部`, `能源署`, `產發署`, `環境部環評`, `區塊開發`, `國產化`, `電業法`, `單一服務窗口`, `moea`, `moenv.gov.tw`
3. **Windfarms:** `Hai Long`, `Fengmiao`, `Formosa`, `Yunneng`, `Zhong Neng`, `Greater Changhua`, `Taipower Phase 2`, `Orsted`, `CIP`, `Synera`, `EnergyOMNI`, `storm.mg`, `setn.com`, `taiwannews.com.tw`, `windtech-international.com`
4. **Supply chain:** `mops.twse.com.tw`, `mtic.org.tw`, `focustaiwan.tw`, `Century Wind (世紀鋼/世紀風電)`, `Shinfox (森崴)`, `Yeong Guan (永冠)`, `Walsin & NKT`, `CSBC`, `Taya`, `Tien Li`, `Swancor`, `Fortune Electric`
5. **Tender:** `web.pcc.gov.tw`, `uanalyze.com.tw`, `區塊開發`, `R3.1–3.4`, `選商`, `競標`, `招標`, `決標`, `環評`, `代墊工程款`
6. **Vessel:** `motcmpb.gov.tw` (`礙航公告`), `fa.gov.tw`, `Dong Fang (東方風能/Orient Adventurer)`, `PKR (嘉時航運/MP Wind Archer)`, `CDWE`, `海事工程`, `安裝船`, `佈纜船`, `維運船`, `n.yam.com`, `ctee.com.tw`
7. **CPPA / PPA / Green Power:** `info.poxa.io`, `trec.org.tw` (`T-REC`), `reccessary.com`, `綠電交易`, `企業購電`, `綠電轉供`, `RE100`, `AIDC`, `TSMC`, `CPPA`, `bnext.com.tw`

---

## How the Filtering, Clustering & Classification Algorithm Works

1. **Batched RSS Ingestion (`fetchArticles`)**
   - Fetches feeds in batches of 4 with a `150 ms` pause and automatic retry on HTTP `429` rate limits, caching each category for 3 minutes.
   - URL-deduplicates exact links (stripping `#` fragments and tracking parameters like `fbclid`/`utm_*` while preserving article query IDs such as `?ID=ART02618`), and discards articles older than **7 days** or matching junk placeholder titles.
2. **Energy & Wind Relevance Gate**
   - Dedicated wind feeds (`offshorewind.biz`, `koreawindintel.com`, `windtaiwan.com`, `windpowermonthly.com`, `WindpowerEngineering`, `cleantechnica.com/.../wind-energy`, `gwec.net`, `evwind.es`, `windfair.net`, `windpowernl.com`) pass directly.
   - Non-dedicated general feeds on **Global/All** must match `WIND_CORE_KEYWORDS`; regional tabs allow `WIND_CORE_KEYWORDS` or `NON_WIND_ENERGY_KEYWORDS` (`Non-Wind` tag). Pure onshore-only articles are excluded everywhere.
3. **Per-Tab Regional Relevance Scoring (Taiwan / Japan / Korea tabs only; no penalty on Global / All)**
   - Strips `" - Source Name"` suffixes from headlines/summaries so publisher names (like `"Taiwan News"`) don't inflate geographic scores.
   - **Hard-blocks (`-99`)** mainland/HK wire outlets (`BLOCKED_PRC_SOURCES`) and mainland-only terms (`PRC_ONLY_TERMS`, e.g. `海上風電`, `中廣核`, `陽江`, `明陽智能`) unless target-market geo/entities are also present.
   - Adds **`+3`** for regional wind entities/projects/supply chain/agencies, **`+2`** for regional geo references, and **`+2`** for local publishers; penalizes **`-4`** if the core headline names a foreign market without a target-region entity/geo in the headline.
4. **Cross-Source Story Clustering**
   - Within a **72-hour window**, headlines are normalized (removing publisher tags and stock tickers):
     - **CJK / Japanese / Korean:** Uses normalized substring containment or character **bigram Dice similarity `>= 0.58`** within matching scripts.
     - **English:** Uses non-stopword **token Jaccard similarity `>= 0.45`** with at least 2 shared meaningful tokens.
   - Each cluster selects the highest-priority primary source (`Tier-1 Originals: 3` > `Standard: 2` > `Aggregators like Yahoo/LINE TODAY/CMoney: 1`), attaches duplicates under `relatedSources`, and merges top topic tags.
5. **Topic Tagging (`classifyArticleTopics`)**
   - Combines native RSS `<category>` metadata with multilingual keyword scoring to assign up to 3 tags per article.
   - Articles focused on solar, hydro, geothermal, nuclear, biomass, or hydrogen without wind in the headline (or without any wind terms) are quarantined into **`Non-Wind`** rather than defaulting to `Wind Farm Update`.
