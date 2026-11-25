# Offshore Wind News Agent

Bilingual (Traditional Chinese & English) RSS news aggregator focused on **Taiwan** and **Global** offshore wind markets, featuring multi-stage relevance filtering, overlapping-story clustering, industry topic tagging, and on-demand headline translation.

---

## Features

- **Five Curated Views:**
  - **Taiwan (`#/taiwan`):** 13 targeted feeds covering policy, Zonal Development, developers, local supply chain, green power/CPPA, ports/maritime, and major Taiwanese business & trade media, scored for Taiwan relevance.
  - **Japan (`#/japan`):** 5 bilingual feeds covering METI rounds, Akita/Choshi/Ishikari/Goto projects, Japanese utilities/consortia, and international trade press.
  - **Korea (`#/korea`):** 6 bilingual feeds combining `Korea Wind Intelligence`, `OffshoreWIND.biz`, MOTIE/tenders, and Korean industry press.
  - **Global (`#/global`):** 7 feeds combining direct trade RSS (`OffshoreWIND.biz`, `Korea Wind Intelligence`, `Windpower Monthly`), broadened global offshore/floating wind queries, policy/auction searches (`CfD`, `BOEM`, `Crown Estate`), global OEMs (`Siemens Gamesa`, `Vestas`, `GE Vernova`, `Mingyang`), and trade press (`reNEWS`, `Recharge`, `4C Offshore`).
  - **All (`#/all`):** Deduplicated union of all 28 feeds.
- **Topic Tags & Filter Bar:**
  - `Wind Farm Update` · `Government & Policy` · `Tenders & Permitting` · `Supply Chain & Contracts` · `Finance & CPPA` · `Floating Wind` · `Grid & Storage` · `Non-Wind`
- **Story Clustering:** Groups overlapping reports covering the same news event across outlets, keeping the highest-priority primary source visible with a `+N other sources` drawer.
- **Per-Article Headline Translation:** On-demand `Translate` button on Traditional Chinese (`繁中`), Japanese (`日本語`), and Korean (`한국어`) cards to view English offshore-wind-domain translations alongside original headlines.
- **Trainable Top Stories & Shared Company Memory:** Like/Dislike ranking synced across devices and teammates on your company email domain via Firebase Auth + Firestore (or local browser storage when signed out).
- **Search, Language & Time Filters:** Filter by keyword (across titles, translations, summaries, topics, and clustered sources), language (`All` / `EN` / `繁中` / `日本語` / `한국어`), and recency (`24h` / `3d` / `7d`).

---

## Verifiable Keyword & Feed Inventory

All search feeds, relevance keywords, PRC/foreign exclusions, and topic classification regexes are documented verbatim in **[KEYWORDS.md](./KEYWORDS.md)** and match `server.ts` 1:1.

### Summary of Active Taiwan Search Scopes (`TAIWAN_FEEDS`)
1. **Direct Industry RSS:** `offshorewind.biz/feed/` (filtered through Taiwan relevance scorer)
2. **English Broad & Projects:** `Hai Long`, `Fengmiao`, `Formosa 1/2/4`, `Yunneng`, `Zhong Neng`, `Orsted`, `Synera`, `CIP`, `Northland Power`, `RWE`, `EDF`, `Iberdrola`, `Skyborn`, `Corio`, `JERA`
3. **English Taiwanese Media:** `Focus Taiwan`, `Taipei Times`, `Taipower`, `MOEA`
4. **ZH Core & Wind Farms:** `離岸風電`, `離岸風場`, `風電場`, `浮動式風電`, `浮式風電`, `風力發電`
5. **ZH Policy & Agencies:** `區塊開發`, `風電國產化`, `能源署`, `經濟部`, `產發署`, `航港局`, `海保署`, `漁業署`
6. **ZH Green Power & Finance:** `綠電交易`, `企業購電`, `CPPA`, `購售電`, `聯貸`, `融保`, `台積電`
7. **ZH Projects & Developers:** `沃旭`, `風睿`, `海龍`, `渢妙`, `允能`, `中能`, `海盛`, `又德`, `海鼎`, `北陸能源`, `哥本哈根基礎建設`, `萊茵`, `法電`, `道達爾`, `科理歐`, `捷熱`, `CIP`
8. **ZH Supply Chain & OEMs:** `世紀鋼`, `世紀風電`, `世紀能源`, `興達海基`, `森崴`, `永冠`, `東方風能`, `台船環海`, `天力`, `上緯`, `華新`, `大亞`, `東元`, `中興電`, `華城`, `亞力`, `金豐`
9. **ZH Maritime & Ports:** `海事工程`, `風電維運`, `水下基礎`, `安裝船`, `佈纜船`, `維運船`, `台中港`, `台北港`, `興達港`, `高雄港`, `安平港`
10. **ZH Media Outlets:** `ctee.com.tw`, `money.udn.com`, `ltn.com.tw`, `technews.tw`, `cna.com.tw`, `reccessary.com`, `energytrend.com.tw`, `e-info.org.tw`, `cw.com.tw`, `bnext.com.tw`, `businesstoday.com.tw`

---

## How the Filtering, Clustering & Classification Algorithm Works

1. **Batched RSS Ingestion (`fetchArticles`)**
   - Fetches feeds in batches of 4 with a `150 ms` pause and automatic retry on HTTP `429` rate limits, caching each category for 3 minutes.
   - URL-deduplicates exact links (stripping `#` fragments, query strings, and trailing slashes) and discards articles older than **7 days** or matching junk placeholder titles.
2. **Energy & Wind Relevance Gate**
   - Dedicated trade feeds (`offshorewind.biz`, `koreawindintel.com`) pass directly; Google News RSS articles must match either `WIND_CORE_KEYWORDS` or `NON_WIND_ENERGY_KEYWORDS` in `title + summary`.
3. **Taiwan Relevance Scoring (`scoreTaiwanRelevance >= 2`, Taiwan tab only)**
   - Strips `" - Source Name"` suffixes from headlines/summaries so publisher names (like `"Taiwan News"`) don't inflate geographic scores.
   - **Hard-blocks (`-99`)** mainland/HK wire outlets (`BLOCKED_PRC_SOURCES`) and mainland-only terms (`PRC_ONLY_TERMS`, e.g. `海上風電`, `中廣核`, `陽江`, `明陽智能`) unless Taiwan geo/entities are also present.
   - Adds **`+3`** for Taiwan wind entities/projects/supply chain/agencies (`TW_STRONG_ENTITIES`), **`+2`** for Taiwan geographic references (`TW_GEO`), and **`+2`** for Taiwanese publishers (`TW_PUBLISHER`).
   - Penalizes **`-4`** if the core headline names a foreign market (`FOREIGN_GEO`) without any Taiwan geo/entity in the headline.
4. **Cross-Source Story Clustering**
   - Within a **72-hour window**, headlines are normalized (removing publisher tags and stock tickers):
     - **Chinese (`>= 4` CJK chars):** Uses normalized substring containment or character **bigram Dice similarity `>= 0.58`**.
     - **English:** Uses non-stopword **token Jaccard similarity `>= 0.45`** with at least 2 shared meaningful tokens.
   - Each cluster selects the highest-priority primary source (`Tier-1 Originals: 3` > `Standard: 2` > `Aggregators like Yahoo/LINE TODAY/CMoney: 1`), attaches duplicates under `relatedSources`, and merges top topic tags.
5. **Topic Tagging (`classifyArticleTopics`)**
   - Combines native RSS `<category>` metadata with bilingual keyword scoring to assign up to 3 tags per article.
   - Articles focused on solar, hydro, geothermal, nuclear, biomass, or hydrogen without wind in the headline (or without any wind terms) are quarantined into **`Non-Wind`** rather than defaulting to `Wind Farm Update`.
