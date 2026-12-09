# Offshore Wind News Agent

Bilingual (Traditional Chinese & English) RSS news aggregator focused on **Taiwan** and **Global** offshore wind markets, featuring multi-stage relevance filtering, overlapping-story clustering, industry topic tagging, and on-demand headline translation.

---

## Features

- **Five Curated Views:**
  - **Taiwan (`#/taiwan`):** 49 targeted feeds combining `OffshoreWIND.biz`, `WindTAIWAN` (6 sections), `PTS (公視新聞網)`, `The Reporter (報導者)`, `Economic Daily / UDN (經濟日報・聯合報產經)`, `LTN Business (自由財經)`, `ETtoday 財經`, `Yahoo 奇摩股市`, `Taiwan Business Topics (AmCham)`, `MOEA Energy Administration` (RSS & News archive), `Wind Power Single Service Window`, `Maritime & Port Bureau (航港局)` (Navigation Warnings & Wind Channel Safety), `Storm Media`, `EnergyOMNI`, `POXA Energy`, `Reccessary` (3 sections), `T-REC`, `TechNews` (Main & Energy Tech), `CNA Finance/Technology`, `Taipei Times`, plus bilingual Google News `site:` queries covering general/financial/English press (`China Times`, `Mirror Media`, `TVBS`, `FTV`, `Anue`, `MoneyDJ`, `Wealth`, `GVM`, `Inside`, `DIGITIMES`, `TaiwanPlus`, `Taiwan Today`, `CommonWealth EN`, `News&Market`, and more).
  - **Japan (`#/japan`):** 13 bilingual feeds combining `OffshoreWIND.biz`, `Smart Japan`, `日経クロステック (xTECH) エネルギー`, `The Japan Times`, `NHK News`, `WindTAIWAN`, and EN/JA queries covering METI rounds, `Nikkei`, `Newswitch`, `Denki Shimbun`, `Kankyo Business`, `REI`, and `JWPA`.
  - **Korea (`#/korea`):** 23 bilingual feeds combining `Korea Wind Intelligence`, `OffshoreWIND.biz`, `Electric Times (전기신문)`, `Energy News (에너지신문)`, `Today Energy (투데이에너지)`, `E2 News (이투뉴스)`, `Money Today (머니투데이)`, `Segye Ilbo (세계일보)`, `Newstapa (뉴스타파)`, `Yonhap (연합뉴스)`, `ETNews (전자신문)`, `Hankyung (한국경제)`, `Energy Daily (에너지데일리)`, `Business Korea`, `The Korea Herald`, `WindTAIWAN`, and EN/KO MOTIE/tender queries.
  - **Global (`#/global`):** 47 feeds combining direct wind/maritime/analyst/US RSS (`OffshoreWIND.biz`, `Recharge`, `Windpower Monthly`, `Windpower Engineering`, `CleanTechnica Wind`, `GWEC`, `REVE`, `Windfair`, `Windpowernl`, `WindEurope`, `EnergyConnects`, `OE Digital`, `Offshore Magazine`, `Offshore Technology`, `Power Technology`, `NS Energy`, `Clean Energy Wire`, `Energy-Storage.News`, `gCaptain`, `Splash247`, `Maritime Executive`, `MarineLink`, `ShipUniverse`, `Seatrade Maritime`, `Nikkei Asia`, `Financial Times`, `BloombergNEF`, `Carbon Brief`, `Energy Monitor`, `Canary Media`, `Heatmap News`, `Utility Dive`, `T&D World`, `Electrek`, `Inside Climate News`, `POWER Magazine`, `RTO Insider`, `Latitude Media`, `NYT Climate`, `WindTAIWAN`), global & European Google News queries, auctions, OEMs, and `site:` queries covering `Reuters`, `Bloomberg`, `AP News`, `Wood Mackenzie`, `Rystad`, `S&P Global`, `Argus`, `Montel`, `reNEWS`, `4C Offshore`, `Offshore Energy`, `RenewableUK`, `Riviera Maritime`, `Lloyd's List`, `TradeWinds`, and `E&E News`.
  - **All (`#/all`):** Deduplicated union of all **235 unique active feeds** (**1,290 total tracked sources** including `site:`-indexed portals and social profiles).
- **Topic Tags & Filter Bar:**
  - `Wind Farm Update` · `Project Risk & Exits` · `Government & Policy` · `Tenders & Permitting` · `Supply Chain & Contracts` · `Vessel & Maritime` · `Finance & CPPA` · `Floating Wind` · `Grid & Storage` · `Power Market & Grid` · `Energy Mix & Policy`
- **Taiwan Scope Toggle (`Wind Only` vs `+ Energy Context`):**
  - On the **Taiwan** tab, toggle between pure `offshore_wind` coverage and broader Taiwan energy-system context (`energy_system` & `other_renewable`: power tariffs, AIDC/semiconductor load, nuclear policy, carbon fee, and subsea cable resilience).
- **Story Clustering:** Groups overlapping reports covering the same news event across outlets, keeping the highest-priority primary source visible with a `+N other sources` drawer.
- **Per-Article Headline Translation:** On-demand `Translate` button on Traditional Chinese (`繁中`), Japanese (`日本語`), and Korean (`한국어`) cards to view English offshore-wind-domain translations alongside original headlines.
- **Trainable Top Stories & Shared Company Memory:** Like/Dislike ranking synced across devices and teammates on your company email domain via Firebase Auth + Firestore (or local browser storage when signed out).
- **Feed Modes, Search, Language & Time Filters:** Switch between `Top Stories` and `Latest` (last 7 days, filterable by `24h` / `3d` / `7d`) or `Older News` (compiles news up to 14 days ago, filterable by `8–14d` / `All 14d`), plus keyword search and language filters (`All` / `EN` / `繁中` / `日本語` / `한국어`).

---

## Verifiable Source Directory, Keywords & Feeds

- **[SOURCES.md](./SOURCES.md)** *(Master Bilingual Directory / 繁英對照分類來源總表)* — Complete numbered catalog organizing all current sources into the **17 workbook topic categories** (with English + Chinese names, numbered subcategories, and link count verification table) plus **Social Media, Active RSS Endpoints & Regional Extensions** (**1,290 total tracked sources**).
- **[KEYWORDS.md](./KEYWORDS.md)** — Exact RSS feeds, regional search queries, relevance scoring rules, and exclusions organized by region, matching `hubIngest.ts` and `serverTextUtils.ts` `1:1`.
- **[KEYWORDS_BY_CATEGORY.md](./KEYWORDS_BY_CATEGORY.md)** — Feeds, portals, and multilingual classifier keywords organized by app topic category (`Policies`, `Windfarms`, `Supply chain`, `Tender`, `Vessel`, `CPPA / PPA / Green Power`, `Grid & Storage`, `Project Risk & Exits / Energy System`, `Safety & Incidents`, `Security, Legal & Trade`, `Decommissioning & Circularity`, `Environment & Ecology`, `Social Media`).

### Summary of Active Taiwan Search Scopes (`TAIWAN_FEEDS`)
1. **Direct RSS & Gov/Industry Portals:** `offshorewind.biz/feed/`, `windtaiwan.com` (6 sections), `ea01.moeaea.gov.tw`, `moeaea.gov.tw` (RSS + Archive), `motcmpb.gov.tw` (`483` & `10094`), `news.pts.org.tw`, `twreporter.org`, `money.udn.com`, `udn.com/rssfeed/news/2/6644`, `news.ltn.com.tw/rss/business.xml`, `cdn.technews.tw/feed/`, `technews.tw` (Energy Tech), `rsscna/{finance,technology}`, `ettoday/finance`, `tw.stock.yahoo.com/rss`, `topics.amcham.com.tw/feed/`, `taipeitimes.com`, `storm.mg`, `energy-omni.com` (ZH/EN), `info.poxa.io`, `reccessary.com` (3 sections), `trec.org.tw`
2. **Policies & Risk:** `經濟部`, `能源署`, `產發署`, `環境部環評`, `區塊開發`, `國產化`, `終止行政契約`, `退場`, `下市`, `延宕`, `單一服務窗口`, `moea`, `moenv.gov.tw`
3. **Windfarms:** `Hai Long`, `Fengmiao`, `Formosa`, `Yunneng`, `Zhong Neng`, `Greater Changhua`, `Taipower Phase 2`, `Youde (又德)`, `Hai Xia (海峽風場)`, `Chu-Feng (竹風)`, `Yushan (玉山風場)`, `Dadu (大肚風場)`, `Azure (蔚藍海)`, `Orsted`, `CIP`, `Synera`, `EnergyOMNI`, `storm.mg`, `setn.com`, `taiwannews.com.tw`
4. **Supply chain:** `mops.twse.com.tw`, `mtic.org.tw`, `focustaiwan.tw`, `Century Wind (世紀鋼/世紀風電)`, `Shinfox (森崴)`, `Yeong Guan (永冠)`, `Walsin & NKT`, `CSBC`, `Taya`, `Tien Li`, `Swancor`, `Fortune Electric`
5. **Tender:** `web.pcc.gov.tw`, `uanalyze.com.tw`, `區塊開發`, `R3.1–3.4`, `選商`, `競標`, `招標`, `決標`, `環評`, `代墊工程款`
6. **Vessel & Maritime Security:** `motcmpb.gov.tw` (`礙航公告`), `fa.gov.tw`, `漁業補償`, `海纜安全`, `海巡署`, `Dong Fang (東方風能/Orient Adventurer)`, `PKR (嘉時航運/MP Wind Archer)`, `CDWE`, `海事工程`, `安裝船`, `佈纜船`, `維運船`, `n.yam.com`, `ctee.com.tw`
7. **CPPA / PPA / Green Power & Power Market:** `info.poxa.io`, `trec.org.tw` (`T-REC`), `reccessary.com`, `綠電交易`, `企業購電`, `綠電轉供`, `電價審議`, `AIDC`, `TSMC`, `CPPA`, `bnext.com.tw`

---

## How the Filtering, Clustering & Classification Algorithm Works

1. **Scheduled SQLite Ingestion (`hubIngest.ts`, `hubDb.ts`)**
   - Runs every 20 minutes via `node-cron` (`*/20 * * * *`) with conditional `ETag`/`Last-Modified` caching and Google News redirect resolution (`hubSecurity.ts`).
   - Canonicalizes URLs, generates deterministic `SHA-256` article IDs (`art_...`), and retains stories up to **14 days** for `Older News` (and unlimited history for agent `/api/export` & MCP search).
2. **Two-Tier Energy, Wind Gate & Taiwan Energy-System Lane (`serverTextUtils.ts`)**
   - Dedicated wind feeds (`offshorewind.biz`, `koreawindintel.com`, `windtaiwan.com`, `ea01.moeaea.gov.tw`, `windpowermonthly.com`, `WindpowerEngineering`, `cleantechnica.com/.../wind-energy`, `gwec.net`, `evwind.es`, `windfair.net`, `windpowernl.com`, `windeurope.org`, `insideclimatenews.org/tags/offshore-wind`) pass directly as `scope: 'offshore_wind'`.
   - Non-dedicated feeds on **Japan**, **Korea**, **Global**, and **All** must pass `evaluateWindGate` (`WIND_STRONG` with strict word/CJK boundaries, or `AMBIGUOUS_WIND_TERMS` paired with `WIND_CONTEXT` and no `WEATHER_NOISE`).
   - On **Taiwan** only, non-wind energy context matching `TAIWAN_ENERGY_SYSTEM_KEYWORDS` + Taiwan geo/entities enters via `evaluateTaiwanEnergySystemGate` with `scope: 'energy_system'` or `'other_renewable'`. Pure onshore-only articles are excluded everywhere.
3. **Per-Tab Regional Relevance Scoring (Taiwan / Japan / Korea tabs only; no penalty on Global / All)**
   - Strips `" - Source Name"` suffixes and ensures Google News feed titles retain real publisher extraction before regional scoring.
   - **Hard-blocks (`-99`)** mainland wire outlets (`BLOCKED_PRC_SOURCES`) and mainland-only terms (`PRC_ONLY_TERMS`) unless target-market geo/entities are present.
   - Adds **`+3`** for regional wind/energy entities, **`+2`** for regional geo references, and context-checked publisher bonuses (`TW_PUBLISHER` grants **`+2`** only for official agencies or clean Taiwan context without foreign geo in core text, and **`+1`** otherwise); penalizes **`-4`** if the core headline names a foreign market without a target-region entity/geo.
4. **Cross-Language & Cross-Source Story Clustering (`hubEnrich.ts`)**
   - Groups stories within a **72-hour window** using `gemini-embedding-2` cosine similarity (`>= 0.82`) across `EN` / `ZH` / `JA` / `KO`, plus script-matched headline similarity (`>= 0.58` bigram Dice for CJK/JA/KO; `>= 0.45` Jaccard for EN).
   - Selects the highest-priority primary source (`Tier-1 Originals: 3` > `Standard: 2` > `Aggregators: 1`) and attaches sibling outlets under `relatedSources`.
5. **Topic Tagging & Orthogonal Entity Extraction (`classifyArticleTopics`, `hubEnrich.ts`)**
   - Assigns up to 3 topic tags per article, surfaces `Project Risk & Exits`, `Power Market & Grid`, and `Energy Mix & Policy`, and extracts structured entities (`project`, `developer`, `agency`, `country`, `confidence`) plus orthogonal `event_type` values (`award`, `termination`, `delay`, `financing`, `divestment`, `commissioning`, `incident`, `security_incident`, `fisheries_dispute`, `outage`, `policy_ruling`, `rate_review`, `restart`, `demand_forecast`, `cppa_deal`, `supply_chain_contract`, `maritime_vessel`, `other`) alongside feature tags (`entity:fisheries`, `entity:cable_security`, `entity:curtailment`).

---

## Agent & Intelligence Hub Architecture

- **Persistent SQLite Storage (`hubDb.ts`) & Scheduled Ingestion (`hubIngest.ts`):**
  - Persists `articles`, `clusters`, `feed_health`, `digests`, and `resolved_urls` in SQLite (`data/hub.sqlite`, configurable via `HUB_DB_PATH`) and automatically backfills/upgrades legacy rows via `backfillStoredArticles()`.
- **Full-Text Extraction & Ingest Enrichment (`hubEnrich.ts`):**
  - Extracts article bodies at ingest via `@mozilla/readability` for non-paywalled sources (`full`), while respecting paywalls (`FT`, `Bloomberg`, `Recharge`, `Windpower Monthly`, etc.) by retaining RSS snippets (`paywalled_snippet`).
  - Enriches ingested articles with `gemini-4-hydrogen` English translations, orthogonal `event_type` entities, and `gemini-embedding-2` embeddings.
- **Pluggable Site Adapters (`serverAdapters.ts`) & Conditional Feed Health:**
  - Config-driven `SITE_ADAPTERS` registry for non-RSS portals (`WindTAIWAN`, `MOEA`, `EA01`, `Storm Media`, `EnergyOMNI`, `POXA`, `Reccessary`, `T-REC`), plus per-feed health metrics at `GET /api/health/feeds`.
- **Agent Endpoints, MCP Server & Regression Tests (`hubMcp.ts`, `mcp-server.ts`, `tests/taxonomy.test.ts`):**
  - `GET /api/export?since=<ts>&cursor=<token>&region=...&scope=...&format=ndjson|json` (protected by `HUB_API_KEY`)
  - `GET /api/digest?date=YYYY-MM-DD&format=markdown|json` (plus generated files in `data/digests/`)
  - `GET /api/clusters` and `GET /api/articles/:id` (protected by `HUB_API_KEY`)
  - `ALL /mcp` (Streamable HTTP MCP endpoint protected by `HUB_API_KEY`) and standalone stdio MCP server via `npm run mcp` (`search_articles`, `get_article`, `list_clusters`, `get_daily_digest`, `get_feed_health`)
  - `POST /api/translate-headlines` (requires verified Firebase Auth Bearer ID token with per-user sliding-window rate limiting)
  - `npm test` runs the taxonomy, boundary, scoring, `energy_system` gating, orthogonal event-type, and SQLite backfill regression suite (`tests/taxonomy.test.ts`).

