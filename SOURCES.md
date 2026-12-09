# Master Intelligence Sources Directory / 離岸風電與能源情報來源總表

Complete bilingual source inventory organized by the exact **17 workbook topic categories (`1–17`)** plus **Social Media, Active RSS/Search Feeds, and Regional Intelligence Extensions (`18–20`)** active in [`serverSources.ts`](./serverSources.ts) and [`hubIngest.ts`](./hubIngest.ts).

- **Catalog Parity / 資料庫完整度:** **1290 unique tracked sources** (**235 active feeds** + **1055 `site:`-indexed portals**, 0 duplicates).
- **Workbook Topic Coverage / 工作表分類對齊:** **1484 categorized entries** across **1131 unique URLs** in Categories **`1–17`** — 100% tracked in the live codebase (`✅ Direct Feed` or `🔍 Indexed Portal`).
- **Companion References / 相關參考文件:** [README.md](./README.md) · [KEYWORDS.md](./KEYWORDS.md) *(by region / 依區域分類)* · [KEYWORDS_BY_CATEGORY.md](./KEYWORDS_BY_CATEGORY.md) *(by app topic tag / 依主題標籤分類)*

---

## Verification Summary Table / 分類連結統計總表

| Cat # | Workbook Sheet / 來源對應 | Category (English) | 分類名稱（繁體中文） | Subcategories / 子分類數 | Listed Links / 表列連結數 | Unique URLs / 獨立網址數 |
|---:|---|---|---|---:|---:|---:|
| 1 | Sheet `[1]` | [European O&M Contractors](#1-european-om-contractors-歐洲運維廠商-139-links-132-unique-urls) | 歐洲運維廠商 | 9 | **139** | 132 |
| 2 | Sheet `[2]` | [Americas O&M Contractors](#2-americas-om-contractors-美洲運維廠商-25-links-24-unique-urls) | 美洲運維廠商 | 7 | **25** | 24 |
| 3 | Sheet `[3]` | [Asia-Pacific O&M Contractors](#3-asia-pacific-om-contractors-亞洲維運廠商-122-links-116-unique-urls) | 亞洲維運廠商 | 36 | **122** | 116 |
| 4 | Sheet `[4]` | [Taiwan Media & Publications](#4-taiwan-media-publications-台灣媒體刊物-140-links-116-unique-urls) | 台灣媒體刊物 | 4 | **140** | 116 |
| 5 | Sheet `[5]` | [Taiwan Supply Chain](#5-taiwan-supply-chain-台灣供應鏈-358-links-304-unique-urls) | 台灣供應鏈 | 15 | **358** | 304 |
| 6 | Sheet `[6]` | [Taiwan Associations, Government & Think Tanks](#6-taiwan-associations-government-think-tanks-台灣協會政府智庫-69-links-60-unique-urls) | 台灣協會政府智庫 | 8 | **69** | 60 |
| 7 | Sheet `[7]` | [Taiwan PPA / CPPA & Green Power](#7-taiwan-ppa-cppa-green-power-台灣-ppa-cppa-綠電交易-72-links-60-unique-urls) | 台灣 PPA / CPPA 綠電交易 | 6 | **72** | 60 |
| 8 | Sheet `[8]` | [Taiwan Wind Farms, Developers & Shareholders](#8-taiwan-wind-farms-developers-shareholders-台灣風場開發商與股東-52-links-48-unique-urls) | 台灣風場開發商與股東 | 2 | **52** | 48 |
| 9 | Sheet `[9]` | [Taiwan Tenders & Procurement](#9-taiwan-tenders-procurement-台灣標案採購-6-links-6-unique-urls) | 台灣標案採購 | 1 | **6** | 6 |
| 10 | Sheet `[10]` | [Taiwan Power Grid & Transmission](#10-taiwan-power-grid-transmission-台灣電網輸電-23-links-23-unique-urls) | 台灣電網輸電 | 6 | **23** | 23 |
| 11 | Sheet `[11]` | [Taiwan Energy Storage & Dispatch](#11-taiwan-energy-storage-dispatch-台灣儲能調度-57-links-57-unique-urls) | 台灣儲能調度 | 9 | **57** | 57 |
| 12 | Sheet `[12]` | [Taiwan Project Finance & Investment](#12-taiwan-project-finance-investment-台灣專案融資投資-98-links-95-unique-urls) | 台灣專案融資投資 | 18 | **98** | 95 |
| 13 | Sheet `[13]` | [International Media](#13-international-media-國際媒體-142-links-139-unique-urls) | 國際媒體 | 11 | **142** | 139 |
| 14 | Sheet `[14]` | [International Associations & Research](#14-international-associations-research-國際協會-112-links-108-unique-urls) | 國際協會 | 20 | **112** | 108 |
| 15 | Sheet `[17]` | [Taiwan O&M & Asset Management](#15-taiwan-om-asset-management-台灣運維資產管理-22-links-22-unique-urls) | 台灣運維資產管理 | 6 | **22** | 22 |
| 16 | Sheet `[18]` | [Taiwan Critical Materials & Manufacturing](#16-taiwan-critical-materials-manufacturing-台灣關鍵原料製造-26-links-26-unique-urls) | 台灣關鍵原料製造 | 7 | **26** | 26 |
| 17 | Sheet `[19]` | [Taiwan Environment, Fisheries & Society](#17-taiwan-environment-fisheries-society-台灣環境漁業社會-21-links-21-unique-urls) | 台灣環境漁業社會 | 6 | **21** | 21 |
| 18 | Sheets `[15]` / `[22]` + Live | [Social Media Profiles & Search Feeds](#18-social-media-profiles-search-feeds-社群媒體與企業專頁-47-links-47-unique-urls) | 社群媒體與企業專頁 | 2 | **47** | 47 |
| 19 | Sheets `[20]` / `[21]` + Live | [Active RSS Endpoints & Google News Search Queries](#19-active-rss-endpoints-google-news-search-queries-即時-rss-端點與-google-新聞搜尋查詢-222-feeds-235-deduplicated-allfeeds-incl-182) | 即時 RSS 端點與 Google 新聞搜尋查詢 | 7 | **222** | 222 |
| 20 | App Regional Extensions | [Additional App-Monitored Regional & Intelligence Portals](#20-additional-app-monitored-regional-intelligence-portals-應用程式擴增區域與情報網站-24-links-24-unique-urls) | 應用程式擴增區域與情報網站 | 3 | **24** | 24 |
| **Total** | **All Categories (`1–20`)** | **Part I (`1–17`): 1484 sheet links · Part II (`18–20`): 293 active feeds, social & regional extensions** | **全表總計（`1–17` 工作表共 1484 筆；`18–20` 即時訂閱與擴增共 293 筆；對應系統獨立來源 1290 筆）** | **183** | **1777** | **1290** |

---

# Part I: Curated Topic Categories (Workbook Sheets `1–17`) / 第一部分：工作表主題分類來源

> **Note on Cross-Category Entities / 跨分類重複說明：** Portals serving multiple industry roles (such as Taipower, MOEA Energy Administration, or international offshore contractors) appear in each relevant topic category above so every sheet holds its **exact workbook count**, while [`serverSources.ts`](./serverSources.ts) deduplicates all **1290** tracked URLs `1:1` for live ingestion and Google Sheets sync.

## 1. European O&M Contractors / 歐洲運維廠商 — 139 links (132 unique URLs)

### 1.1 European O&M - Subsea Inspection / 歐洲運維-水下檢測 (21 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | Cathie | [https://www.cathiegroup.com/](https://www.cathiegroup.com/) | Indexed Portal 🔍 | 海洋地質、海床調查、地工及基礎工程分析 |
| 2 | 2 | Fugro | [https://www.fugro.com/](https://www.fugro.com/) | Indexed Portal 🔍 | 水文、地球物理調查、海床監測、ROV及資產檢查 |
| 3 | 3 | GEOxyz | [https://www.geoxyz.eu/](https://www.geoxyz.eu/) | Indexed Portal 🔍 | 水文測量、地球物理調查、海床及海洋資料 |
| 4 | 4 | Hydrofix | [https://www.hydrofix.co.uk/](https://www.hydrofix.co.uk/) | Indexed Portal 🔍 | 海底檢查及水下工程品質支援；須確認風場維護服務範圍 |
| 5 | 5 | Hyperbaric Consult | [https://www.hyperbaricconsult.com/](https://www.hyperbaricconsult.com/) | Indexed Portal 🔍 | 潛水及高壓作業、水下檢查與安全技術服務 |
| 6 | 6 | Xocean | [https://xocean.com/](https://xocean.com/) | Indexed Portal 🔍 | 無人測量船、海床調查、海纜及海上資產監測 |
| 7 | 7 | Acteon | [https://acteon.com/](https://acteon.com/) | Indexed Portal 🔍 | 水下工程、海床、基礎、檢測及資產維護 |
| 8 | 8 | Balmoral Comtec | [https://www.balmoralcomtec.com/](https://www.balmoralcomtec.com/) | Indexed Portal 🔍 | 海底電纜保護及相關海上資產保護系統 |
| 9 | 9 | Subsea 7 | [https://www.subsea7.com/](https://www.subsea7.com/) | Indexed Portal 🔍 | 水下工程、海纜及海底設施維護；大型工程能力 |
| 10 | 10 | Tekmar Group | [https://www.tekmargroup.com/](https://www.tekmargroup.com/) | Indexed Portal 🔍 | 海纜保護系統、電纜保護及海上資產服務 |
| 11 | 11 | Briggs Marine | [https://www.briggsmarine.com/](https://www.briggsmarine.com/) | Indexed Portal 🔍 | 英國；海纜檢查、維護、海事工程及船舶服務 |
| 12 | 12 | Power CSL | [https://powercsl.com/](https://powercsl.com/) | Indexed Portal 🔍 | 英國；海底電力電纜接續、修復接頭、HV 測試、電纜故障定位及海上電纜技術人員。2025 年併入 PFISTERER 集團。 |
| 13 | 13 | Ocean Infinity | [https://oceaninfinity.com/](https://oceaninfinity.com/) | Indexed Portal 🔍 | 英國／國際營運；海洋機器人、無人船、AUV／ROV、海床調查、海纜路徑調查及水下資產檢查。 |
| 14 | 14 | Venterra Group | [https://venterra-group.com/](https://venterra-group.com/) | Indexed Portal 🔍 | 英國；離岸風電工程及技術服務集團，涵蓋調查、工程及專案支援。建議列為集團層級追蹤對象，個別 ROV／海纜服務能力仍須按旗下業務確認。 |
| 15 | 15 | First Marine Solutions | [https://www.firstmarinesolutions.com/](https://www.firstmarinesolutions.com/) | Indexed Portal 🔍 | 英國；海事測量、船舶定位、海床調查及海上工程定位支援，涉及離岸風電與海纜工程。 |
| 16 | 16 | Rotech Subsea | [https://www.rotech.co.uk/](https://www.rotech.co.uk/) | Indexed Portal 🔍 | 英國；海纜挖掘、去埋深、再埋設、CFE 水下沖蝕挖掘及海床工程。曾參與台灣離岸風場海纜去埋深及補埋工程。 |
| 17 | 17 | Offshore Marine Management Holdings（OMMH） | [https://offshoremm.com/](https://offshoremm.com/) | Indexed Portal 🔍 | 英國；離岸再生能源及海底電纜服務集團，涵蓋海纜工程、海事支援、維護及水下服務。旗下 Offshore Marine Subsea International 涉及海纜檢查、修復及施工支援。 |
| 18 | 18 | MODUS | [https://www.nof.co.uk/](https://www.nof.co.uk/) | Indexed Portal 🔍 | 英國；水下調查、檢測及介入工程，發展自主式水下機器人 HAUV，用於長期海底資產監測及維護。連結為產業協會介紹頁，非公司官網。 |
| 19 | 19 | Flexlife | [https://www.flexlife.co.uk/](https://www.flexlife.co.uk/) | Indexed Portal 🔍 | 英國；海底電纜、動態電纜、Umbilical 及柔性管線的完整性分析、疲勞分析、檢查與維護顧問。 |
| 20 | 20 | 4Subsea | [https://4subsea.com/](https://4subsea.com/) | Indexed Portal 🔍 | 挪威；海纜監測、結構健康監測、浮式風電及水下資產數位監測。 |
| 21 | 21 | DeepOcean | [https://www.deepoceangroup.com/](https://www.deepoceangroup.com/) | Indexed Portal 🔍 | 挪威；2025 年獲 Vattenfall 歐洲營運風場海纜 O&M 框架合約，涵蓋海纜調查、埋設、安裝、接續、測試、損壞海纜回收及維修。 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-水下檢測):** **21 links** *(Category running count / 分類累計: 21 / 139)*

### 1.2 European O&M - Subsea Inspection & ROV / 歐洲運維-水下檢測-ROV (31 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 22 | 1 | DeepOcean | [https://www.deepoceangroup.com/](https://www.deepoceangroup.com/) | Indexed Portal 🔍 | 海纜、ROV、海床、海底設施 IMR |
| 23 | 2 | DOF Group | [https://www.dof.com/](https://www.dof.com/) | Indexed Portal 🔍 | ROV、潛水、海底檢查、工程及船舶 |
| 24 | 3 | N-Sea | [https://n-sea.com/](https://n-sea.com/) | Indexed Portal 🔍 | 海纜檢查、ROV、潛水、海床及維修 |
| 25 | 4 | Sulmara Subsea | [https://www.sulmara.com/](https://www.sulmara.com/) | Indexed Portal 🔍 | 水下調查、ROV及海纜檢查 |
| 26 | 5 | DOF Group | [https://www.dof.com/](https://www.dof.com/) | Indexed Portal 🔍 | ROV、潛水、水下工程、海底檢查及海事支援 |
| 27 | 6 | Unique Group | [https://www.uniquegroup.com/](https://www.uniquegroup.com/) | Indexed Portal 🔍 | ROV、潛水設備、海事設備租賃、水下工程 |
| 28 | 7 | UTEC | [https://www.acteon.com/](https://www.acteon.com/) | Indexed Portal 🔍 | Acteon 旗下地球科學測量業務；MBES、海床調查、海纜及風機基礎 ROV 檢查。 |
| 29 | 8 | Reach Subsea | [https://reachsubsea.no/](https://reachsubsea.no/) | Indexed Portal 🔍 | 挪威；海床調查、海纜路徑調查、ROV、海纜埋深及裸露檢查、海底資產 IRM。提供海纜全生命週期服務。 |
| 30 | 9 | iSURVEY Group | [https://isurvey-group.com/](https://isurvey-group.com/) | Indexed Portal 🔍 | 挪威／英國；MBES、SSS、SBP、海纜路徑調查、海纜安裝定位、ROV 定位及埋深分析。 |
| 31 | 10 | Film-Ocean | [https://www.film-ocean.com/](https://www.film-ocean.com/) | Indexed Portal 🔍 | 英國；專業 ROV 承包商，提供海纜安裝前後調查、海纜檢查、風機基礎檢測、陰極保護及 NDT。 |
| 32 | 11 | AQMA Subsea | [https://aqma.no/](https://aqma.no/) | Indexed Portal 🔍 | 挪威；ROV 海纜及管線視覺檢查、海底裸露與懸跨檢查、定位及檢測報告。 |
| 33 | 12 | DUC Marine Group | [https://ducmarinegroup.com/](https://ducmarinegroup.com/) | Indexed Portal 🔍 | 荷蘭；ROV、潛水、海床調查、海纜及管線檢查、海底基礎檢測、UXO 及水下維修。 |
| 34 | 13 | JD-Contractor | [https://www.jdcon.dk/](https://www.jdcon.dk/) | Indexed Portal 🔍 | 丹麥；離岸風場海纜檢查、ROV、海床調查、海纜安裝與埋設、沖刷及基礎檢查。 |
| 35 | 14 | Oceaneering | [https://www.oceaneering.com/](https://www.oceaneering.com/) | Indexed Portal 🔍 | 美國公司，歐洲有離岸業務；工作級 ROV、海纜安裝支援、海底檢查及水下工程。曾參與挪威浮式風場動態海纜安裝及調查。 |
| 36 | 15 | Irish Sea Contractors | [https://www.irishseacontractors.com/](https://www.irishseacontractors.com/) | Indexed Portal 🔍 | 愛爾蘭；海纜安裝、埋設、ROV 檢查、海纜保護、海纜修復及近岸工程。 |
| 37 | 16 | Leask Marine | [https://www.leaskmarine.com/](https://www.leaskmarine.com/) | Indexed Portal 🔍 | 英國；潛水支援船、ROV 檢查、海纜支援、海纜保護墊安裝及水下設備部署。 |
| 38 | 17 | Pharos Offshore | [https://pharosoffshoregroup.com/](https://pharosoffshoregroup.com/) | Indexed Portal 🔍 | 英國；ROV、海纜埋設與再埋設、海床調查、海纜裸露檢查、水下介入及維修。 |
| 39 | 18 | Beluga Seatech | [https://belugaseatech.co.uk/](https://belugaseatech.co.uk/) | Indexed Portal 🔍 | 英國；商業潛水、ROV、水下施工、海纜及管線檢查、維修與離岸再生能源工程。 |
| 40 | 19 | High Performance Robotics（HPR） | [https://hprrov.com/](https://hprrov.com/) | Indexed Portal 🔍 | 英國 Aberdeen；小型、手持部署式 ROV、水下檢查、海床調查、輕型介入、超音波測厚、3D 聲納成像及資料分析。已取得台灣 IOG 離岸風電水下檢查合約。 |
| 41 | 20 | ROVOP | [https://rovop.com/](https://rovop.com/) | Indexed Portal 🔍 | 英國 Aberdeen；專業 ROV 承包商，提供 ROV、操作人員、工具及感測器整合，服務包括海纜檢查、海底調查、維修、施工及介入工程。 |
| 42 | 21 | Rovco | [https://rovco.com/](https://rovco.com/) | Indexed Portal 🔍 | 英國；ROV、水文測量、海床調查、AI 水下影像分析及自主化檢測。離岸風電是其主要服務市場之一。 |
| 43 | 22 | BEAM | [https://beam.global/](https://beam.global/) | Indexed Portal 🔍 | 英國；ROV 水下檢查、海床調查及水下資產檢測，涉及離岸風電基礎與海纜檢查。 |
| 44 | 23 | Ashtead Technology | [https://ashtead-technology.com/](https://ashtead-technology.com/) | Indexed Portal 🔍 | 英國 Aberdeen；ROV、聲納、定位、海底測量及水下檢查設備租賃與技術支援。比較偏設備租賃及整合服務，而非完整海上工程承包商。 |
| 45 | 24 | Seatronics | [https://www.seatronics-group.com/](https://www.seatronics-group.com/) | Indexed Portal 🔍 | 英國；水下測量設備、ROV、聲納、定位及海洋調查設備租賃。現屬 Ashtead Technology 集團，應以集團／品牌關係管理，避免重複計算。 |
| 46 | 25 | Saab Seaeye | [https://www.saab.com/products/seaeye](https://www.saab.com/products/seaeye) | Indexed Portal 🔍 | 英國 ROV 製造及技術品牌；提供檢查級及工作級 ROV。不是一般海上檢測承包商，但其設備被風場業主及承包商用於基礎、海纜及水下資產檢查。 |
| 47 | 26 | ECA Robotics | [https://www.ecagroup.com/](https://www.ecagroup.com/) | Indexed Portal 🔍 | 法國；ROV、AUV、水下機器人及海洋自主化系統，適合追蹤水下檢查及無人化調查技術。 |
| 48 | 27 | Kongsberg Ferrotech | [https://www.kferrotech.no/](https://www.kferrotech.no/) | Indexed Portal 🔍 | 挪威；水下機器人檢查、維護及修復，包含海底管狀結構、腐蝕及結構修復。偏機器人水下介入技術。 |
| 49 | 28 | IKM Technology | [https://www.ikm.com/](https://www.ikm.com/) | Indexed Portal 🔍 | 挪威；水下工程、ROV 技術、海底檢查及相關設備服務；需進一步區分集團旗下事業單位。 |
| 50 | 29 | RS Diving Contractor | [https://www.rsdiving.dk/](https://www.rsdiving.dk/) | Indexed Portal 🔍 | 丹麥；2026 年獲 EnBW 授予水下檢測框架合約，負責 Baltic 1、Baltic 2、Hohe See、Albatros、He Dreiht 等風場的 ROV 水下基礎及海上變電站檢查 |
| 51 | 30 | UTEC（Acteon） | [https://acteon.com/](https://acteon.com/) | Indexed Portal 🔍 | 英國；透過 UTEC 承接 Siemens Gamesa 的 Butendiek 三年期 BoP O&M 合約，工作包括 ROV 基礎檢測、陣列海纜及海床 MBES 調查、沖刷及腐蝕防護檢測。 |
| 52 | 31 | GEOxyz | [https://www.geoxyz.eu/](https://www.geoxyz.eu/) | Indexed Portal 🔍 | 比利時；2025 年獲 ScottishPower Renewables 授予 East Anglia Hub 多年期水下 O&M 框架合約，涵蓋 ROV 檢測及地球物理海床調查。 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-水下檢測-ROV):** **31 links** *(Category running count / 分類累計: 52 / 139)*

### 1.3 European O&M - Marine & Vessel Services / 歐洲運維-船舶服務 (18 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 53 | 1 | Acta Marine | [https://www.actamarine.com/](https://www.actamarine.com/) | Indexed Portal 🔍 | 荷蘭；SOV／CSOV、Walk-to-Work及風場運維支援 |
| 54 | 2 | Bernard Schulte Offshore | [https://www.bs-offshore.com/](https://www.bs-offshore.com/) | Indexed Portal 🔍 | SOV、海上支援及離岸風電後勤 |
| 55 | 3 | Bibby Marine | [https://www.bibbymarine.com/](https://www.bibbymarine.com/) | Indexed Portal 🔍 | 英國；SOV、Walk-to-Work及海上支援 |
| 56 | 4 | ESVAGT | [https://esvagt.com/](https://esvagt.com/) | Indexed Portal 🔍 | 丹麥；SOV、CTV、海上救援及風場支援 |
| 57 | 5 | Glomar Offshore | [https://www.glomar.nl/](https://www.glomar.nl/) | Indexed Portal 🔍 | 海上支援船、離岸作業及運維支援 |
| 58 | 6 | Integrated Wind Solutions | [https://www.iwsfleet.com/](https://www.iwsfleet.com/) | Indexed Portal 🔍 | CSOV、海上風電技術人員及船舶營運 |
| 59 | 7 | Louis Dreyfus Armateurs | [https://www.lda.fr/](https://www.lda.fr/) | Indexed Portal 🔍 | 海上風電船舶、SOV及海事支援 |
| 60 | 8 | MPI Offshore | [https://www.mpi-offshore.com/](https://www.mpi-offshore.com/) | Indexed Portal 🔍 | 英國；海上風電工程、船舶及大型維護工程 |
| 61 | 9 | Njord Offshore | [https://njordoffshore.com/](https://njordoffshore.com/) | Indexed Portal 🔍 | 英國；CTV及風場海事支援 |
| 62 | 10 | North Star | [https://www.northstarshipping.co.uk/](https://www.northstarshipping.co.uk/) | Indexed Portal 🔍 | SOV、海上支援船及風場後勤 |
| 63 | 11 | Northern Offshore Services | [https://www.n-o-s.eu/](https://www.n-o-s.eu/) | Indexed Portal 🔍 | 瑞典；CTV及離岸風電人員運輸 |
| 64 | 12 | OEG Renewables | [https://www.oeg.group/](https://www.oeg.group/) | Indexed Portal 🔍 | 英國；離岸風電海事、船舶及專案支援 |
| 65 | 13 | Østensjø Rederi | [https://www.ostensjo.no/](https://www.ostensjo.no/) | Indexed Portal 🔍 | 挪威；SOV及海上支援船舶 |
| 66 | 14 | Seacat Services | [https://www.seacatservices.com/](https://www.seacatservices.com/) | Indexed Portal 🔍 | 英國；CTV及離岸風電船舶服務 |
| 67 | 15 | SeaZip Offshore Service | [https://www.seazip.com/](https://www.seazip.com/) | Indexed Portal 🔍 | CTV、海上人員運輸及離岸支援 |
| 68 | 16 | Vroon | [https://www.vroon.nl/](https://www.vroon.nl/) | Indexed Portal 🔍 | 荷蘭；海事服務及離岸風電支援船 |
| 69 | 17 | Windcat Workboats | [https://www.windcatworkboats.com/](https://www.windcatworkboats.com/) | Indexed Portal 🔍 | 荷蘭／英國；CTV、海上人員運輸及風場服務 |
| 70 | 18 | Ziton | [https://www.ziton.eu/](https://www.ziton.eu/) | Indexed Portal 🔍 | 丹麥；大型零組件更換及離岸風機維護船舶 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-船舶服務):** **18 links** *(Category running count / 分類累計: 70 / 139)*

### 1.4 European O&M - Blade Maintenance / 歐洲運維-葉片維護 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 71 | 1 | Bladefence | [https://www.bladefence.com/](https://www.bladefence.com/) | Indexed Portal 🔍 | 芬蘭；葉片檢查、維修及狀態分析 |
| 72 | 2 | Cyberhawk | [https://thecyberhawk.com/](https://thecyberhawk.com/) | Indexed Portal 🔍 | 英國；無人機檢查、數位資產檢測及分析 |
| 73 | 3 | DvinBlade | [https://dvinblade.com/](https://dvinblade.com/) | Indexed Portal 🔍 | 歐洲；葉片檢查、複合材料修補及前緣防護 |
| 74 | 4 | GEV Wind Power | [https://www.gevwindpower.com/](https://www.gevwindpower.com/) | Indexed Portal 🔍 | 英國；葉片檢查、修補、前緣防護及風機維護 |
| 75 | 5 | MISTRAS Group | [https://www.mistrasgroup.com/](https://www.mistrasgroup.com/) | Indexed Portal 🔍 | 美國公司，歐洲有業務；NDT、結構檢查及葉片檢測 |
| 76 | 6 | SkySpecs | [https://www.skyspecs.com/](https://www.skyspecs.com/) | Indexed Portal 🔍 | 美國公司，歐洲市場有業務；無人機檢查及風機資產分析 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-葉片維護):** **6 links** *(Category running count / 分類累計: 76 / 139)*

### 1.5 European O&M - Blade Inspection & Repair / 歐洲運維-葉片檢修 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 77 | 1 | Anakata Wind Power | [https://www.anakata.co.uk/](https://www.anakata.co.uk/) | Indexed Portal 🔍 | 風機檢測機器人及自動化檢查 |
| 78 | 2 | Birlinn Tech | [https://www.birlinntech.com/](https://www.birlinntech.com/) | Indexed Portal 🔍 | 繩索作業、吊裝、葉片維護及結構檢查 |
| 79 | 3 | BladeBug | [https://www.bladebug.co.uk/](https://www.bladebug.co.uk/) | Indexed Portal 🔍 | 機器人葉片檢查及維護 |
| 80 | 4 | Cornis | [https://www.cornis.fr/](https://www.cornis.fr/) | Indexed Portal 🔍 | 葉片影像檢查、資料分析及風機資產監測 |
| 81 | 5 | Dangle Academy | [https://www.dangleacademy.com/](https://www.dangleacademy.com/) | Indexed Portal 🔍 | 繩索作業、葉片修復、塗裝及無人機檢查 |
| 82 | 6 | OEG Blade Services | [https://www.oeg.group/](https://www.oeg.group/) | Indexed Portal 🔍 | 葉片檢查、維護、結構修復及防雷系統檢查 |
| 83 | 7 | Perceptual Robotics | [https://www.perceptual-robotics.com/](https://www.perceptual-robotics.com/) | Indexed Portal 🔍 | 無人機自動化風機檢查 |
| 84 | 8 | Skagen Blade Technology | [https://www.skagenbladetechnology.com/](https://www.skagenbladetechnology.com/) | Indexed Portal 🔍 | 葉片維修、表面處理、前緣防護及性能升級 |
| 85 | 9 | Skagensmaleren | [https://www.skagensmaleren.dk/](https://www.skagensmaleren.dk/) | Indexed Portal 🔍 | 葉片表面處理、維修、前緣防護及性能升級 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-葉片檢修):** **9 links** *(Category running count / 分類累計: 85 / 139)*

### 1.6 European O&M - Asset Management / 歐洲運維-資產管理 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 86 | 1 | Natural Power | [https://www.naturalpower.com/](https://www.naturalpower.com/) | Indexed Portal 🔍 | 英國；風場資產管理、技術顧問及運維支援 |
| 87 | 2 | ONYX Insight | [https://onyxinsight.com/](https://onyxinsight.com/) | Indexed Portal 🔍 | 英國；風機預測性維護、狀態監測及分析 |
| 88 | 3 | OutSmart | [https://www.outsmart.nl/](https://www.outsmart.nl/) | Indexed Portal 🔍 | 荷蘭；風場運營管理、QHSE及運維顧問 |
| 89 | 4 | PEAK Wind | [https://peak-wind.com/](https://peak-wind.com/) | Indexed Portal 🔍 | 丹麥；風場資產管理、運維策略及技術顧問 |
| 90 | 5 | SeaRoc | [https://www.searoc.com/](https://www.searoc.com/) | Indexed Portal 🔍 | 英國；海上風電專案管理、海事協調及運維支援 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-資產管理):** **5 links** *(Category running count / 分類累計: 90 / 139)*

### 1.7 European O&M - Digital Management & SCADA / 歐洲運維-數位管理 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 91 | 1 | Bachmann electronic | [https://www.bachmann.com/](https://www.bachmann.com/) | Indexed Portal 🔍 | 風機控制、SCADA、狀態監測及自動化系統 |
| 92 | 2 | DNV | [https://www.dnv.com/](https://www.dnv.com/) | Indexed Portal 🔍 | 資產完整性、技術驗證、可靠度及風險管理 |
| 93 | 3 | Greenbyte | [https://greenbyte.com/](https://greenbyte.com/) | Indexed Portal 🔍 | 再生能源資產監控及營運管理平台；現屬 Power Factors 生態系 |
| 94 | 4 | Power Factors | [https://www.powerfactors.com/](https://www.powerfactors.com/) | Indexed Portal 🔍 | 風場 SCADA、資產管理、性能監測及數位化運維 |
| 95 | 5 | Schaeffler | [https://www.schaeffler.com/](https://www.schaeffler.com/) | Indexed Portal 🔍 | 軸承、傳動系統、振動分析及預測性維護 |
| 96 | 6 | SKF | [https://www.skf.com/](https://www.skf.com/) | Indexed Portal 🔍 | 軸承、振動監測、旋轉設備維護及狀態監測 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-數位管理):** **6 links** *(Category running count / 分類累計: 96 / 139)*

### 1.8 European O&M - Integrated O&M Services / 歐洲運維-O&M服務 (28 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 97 | 1 | Altrad | [https://www.altrad.com/](https://www.altrad.com/) | Indexed Portal 🔍 | 工業維護、腳手架、塗裝、絕緣及離岸設施服務 |
| 98 | 2 | EnerMech | [https://www.enermech.com/](https://www.enermech.com/) | Indexed Portal 🔍 | 機械、電氣、液壓、起重、吊裝及離岸設施維護 |
| 99 | 3 | Opus Integrity | [https://www.opusintegrity.com/](https://www.opusintegrity.com/) | Indexed Portal 🔍 | 資產完整性、檢測、海上設施及水下維護 |
| 100 | 4 | Safinah Group | [https://www.safinahgroup.com/](https://www.safinahgroup.com/) | Indexed Portal 🔍 | 塗裝、腐蝕防護、檢查及船舶／離岸資產技術顧問 |
| 101 | 5 | Bilfinger | [https://www.bilfinger.com/](https://www.bilfinger.com/) | Indexed Portal 🔍 | 德國；工業維護、機械及電氣維護、離岸設施服務 |
| 102 | 6 | Boskalis | [https://boskalis.com/](https://boskalis.com/) | Indexed Portal 🔍 | 荷蘭；海床工程、海纜、海事工程及離岸資產維護 |
| 103 | 7 | CWind | [https://cwind.group/](https://cwind.group/) | Indexed Portal 🔍 | 英國；Topside、Subsea IMR、腐蝕防護、海纜及 CTV |
| 104 | 8 | FORCE Technology | [https://forcetechnology.com/](https://forcetechnology.com/) | Indexed Portal 🔍 | 丹麥；NDT、檢測、材料及結構完整性評估 |
| 105 | 9 | James Fisher Renewables | [https://www.james-fisher.com/](https://www.james-fisher.com/) | Indexed Portal 🔍 | 英國；海事工程、海纜及離岸風電維護相關服務 |
| 106 | 10 | Van Oord | [https://www.vanoord.com/](https://www.vanoord.com/) | Indexed Portal 🔍 | 荷蘭；海纜、基礎、海床工程及運維工程 |
| 107 | 11 | 3sun | [https://www.3sun.co.uk/](https://www.3sun.co.uk/) | Indexed Portal 🔍 | 英國；離岸風電技術人員、工程及維護服務 |
| 108 | 12 | Aibel | [https://aibel.com/](https://aibel.com/) | Indexed Portal 🔍 | 海上變電站、電力系統、離岸設施維護及工程服務 |
| 109 | 13 | Boston Energy | [https://bostonenergy.co.uk/](https://bostonenergy.co.uk/) | Indexed Portal 🔍 | 英國；離岸風機維護技術人員、HV及故障排除 |
| 110 | 14 | Buss Energy Group | [https://www.buss-energy.com/](https://www.buss-energy.com/) | Indexed Portal 🔍 | 德國；風機安裝、維護、葉片及港口物流 |
| 111 | 15 | Connected Wind Services | [https://www.connectedwind.com/](https://www.connectedwind.com/) | Indexed Portal 🔍 | 獨立風機維護、維修、技術支援及 24 小時監控；以陸域為主，另有離岸業務 |
| 112 | 16 | DEME | [https://www.deme-group.com/](https://www.deme-group.com/) | Indexed Portal 🔍 | 海纜、基礎、海床、重型海事工程及離岸資產服務 |
| 113 | 17 | Deutsche Windtechnik | [https://www.deutsche-windtechnik.com/](https://www.deutsche-windtechnik.com/) | Indexed Portal 🔍 | 德國；多品牌風機維護、檢查、維修及遠端監控 |
| 114 | 18 | FairWind | [https://www.fairwind.com/](https://www.fairwind.com/) | Indexed Portal 🔍 | 風機安裝、維護、葉片維修、主機零件更換、LV／MV／HV |
| 115 | 19 | Føn Energy Services | [https://www.fonenergyservices.com/](https://www.fonenergyservices.com/) | Indexed Portal 🔍 | 挪威；BoP、海上變電站、基礎結構及水下 IRM |
| 116 | 20 | Global Wind Service | [https://globalwindservice.com/](https://globalwindservice.com/) | Indexed Portal 🔍 | 丹麥；風機技術人員、安裝及運維服務 |
| 117 | 21 | PD&MS Group | [https://www.pdms.com/](https://www.pdms.com/) | Indexed Portal 🔍 | 離岸工程、資產完整性、維護工程及能源設施支援 |
| 118 | 22 | REETEC | [https://www.reetec.eu/](https://www.reetec.eu/) | Indexed Portal 🔍 | 德國；風機維護、葉片及技術服務 |
| 119 | 23 | RES Group | [https://www.res-group.com/](https://www.res-group.com/) | Indexed Portal 🔍 | 再生能源資產管理、運維管理及技術服務；須區分自營資產與第三方服務 |
| 120 | 24 | ScanTech | [https://www.scan-tech.no/](https://www.scan-tech.no/) | Indexed Portal 🔍 | 挪威；BoP、海纜、ROV、水下檢查及維修 |
| 121 | 25 | Semco Maritime | [https://www.semcomaritime.com/](https://www.semcomaritime.com/) | Indexed Portal 🔍 | 丹麥；離岸風電 O&M、變電站維護、監控及技術服務 |
| 122 | 26 | Swire Renewable Energy | [https://swire-re.com/](https://swire-re.com/) | Indexed Portal 🔍 | 丹麥；風機維護、葉片、電氣及海事服務 |
| 123 | 27 | Swire Renewable Energy – Rope Access | [https://swire-re.com/](https://swire-re.com/) | Indexed Portal 🔍 | 丹麥；高空作業、葉片及結構維護 |
| 124 | 28 | WINDEA Offshore | [https://www.windea.de/](https://www.windea.de/) | Indexed Portal 🔍 | 德國；風機檢查、維修、大型零組件更換及海事後勤 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-O&M服務):** **28 links** *(Category running count / 分類累計: 124 / 139)*

### 1.9 European O&M - WTG Maintenance / 歐洲運維-WTG維護 (15 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 125 | 1 | Aquaterra Energy | [https://www.aquaterraenergy.com/](https://www.aquaterraenergy.com/) | Indexed Portal 🔍 | 離岸能源工程及設備；需確認其風機維護服務的實際範圍 |
| 126 | 2 | Correll Group | [https://www.correllgroup.com/](https://www.correllgroup.com/) | Indexed Portal 🔍 | 海上電氣工程、電纜終端、HV／MV、測試及維護 |
| 127 | 3 | Dynatech Renewables | [https://www.dynatechrenewables.com/](https://www.dynatechrenewables.com/) | Indexed Portal 🔍 | 再生能源技術服務及運維支援 |
| 128 | 4 | EchoBolt | [https://www.echobolt.com/](https://www.echobolt.com/) | Indexed Portal 🔍 | 風機螺栓、緊固件及相關維護技術 |
| 129 | 5 | EDS HV Management | [https://www.edshv.com/](https://www.edshv.com/) | Indexed Portal 🔍 | 高壓電力系統、HV 測試、檢查、維護及人員服務 |
| 130 | 6 | ENOVA Service | [https://www.enova-service.de/](https://www.enova-service.de/) | Indexed Portal 🔍 | 風機維修、技術維護；以陸域為主，作為延伸名單 |
| 131 | 7 | Gridinta | [https://gridinta.eu/](https://gridinta.eu/) | Indexed Portal 🔍 | 風機維護、葉片修復、IRATA 繩索作業、NDT 及檢查 |
| 132 | 8 | Ingeteam | [https://www.ingeteam.com/](https://www.ingeteam.com/) | Indexed Portal 🔍 | 電力轉換、發電機、電氣系統、控制及維護服務 |
| 133 | 9 | JR Dynamics | [https://www.jrdynamics.co.uk/](https://www.jrdynamics.co.uk/) | Indexed Portal 🔍 | 風機維護、技術人員及維修服務 |
| 134 | 10 | MJR Power & Automation | [https://www.mjrpower.com/](https://www.mjrpower.com/) | Indexed Portal 🔍 | 海上風場電力、船舶充電、電氣及自動化系統 |
| 135 | 11 | RTS Wind | [https://www.rtswind.com/](https://www.rtswind.com/) | Indexed Portal 🔍 | 風機維護、技術人員及工程支援 |
| 136 | 12 | Sedwell | [https://www.sedwell.com/](https://www.sedwell.com/) | Indexed Portal 🔍 | 風機維護及技術服務；建議確認離岸服務範圍 |
| 137 | 13 | Ventus Energy | [https://www.ventusenergy.com/](https://www.ventusenergy.com/) | Indexed Portal 🔍 | 風電工程、維護及技術人力支援 |
| 138 | 14 | Vertikal Service／Archer Vertikal | [https://www.archerwell.com/](https://www.archerwell.com/) | Indexed Portal 🔍 | 機械、電氣、繩索作業、葉片及風機維護；公司已整合至 Archer |
| 139 | 15 | Windhoist | [https://www.windhoist.com/](https://www.windhoist.com/) | Indexed Portal 🔍 | 風機大型零組件吊裝、更換、維護及工程支援 |

> **Subcategory Subtotal / 子分類小計 (歐洲運維-WTG維護):** **15 links** *(Category running count / 分類累計: 139 / 139)*

## 2. Americas O&M Contractors / 美洲運維廠商 — 25 links (24 unique URLs)

### 2.1 Americas O&M - SOV Vessel Services / 美洲運維-SOV 船舶服務 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | Edison Chouest Offshore | [https://www.chouest.com/](https://www.chouest.com/) | Indexed Portal 🔍 | 美國；建造並營運美國第一艘 Jones Act 合規離岸風電 SOV「ECO EDISON」，與 Ørsted／Eversource 簽署長期租船協議，為 South Fork、Revolution Wind、Sunrise Wind 提供 O&M 海上基地及技術人員運輸支援。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-SOV 船舶服務):** **1 links** *(Category running count / 分類累計: 1 / 25)*

### 2.2 Americas O&M - CTV Vessel Services / 美洲運維-CTV 船舶服務 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 2 | 1 | Atlantic Wind Transfers | [https://www.atlanticwindtransfers.com/](https://www.atlanticwindtransfers.com/) | Indexed Portal 🔍 | 美國；已投入美國離岸風場 O&M，官方船隊紀錄列出 Atlantic Pioneer 支援 Block Island（Ørsted／GE Renewables）、Atlantic Endeavor 支援 Coastal Virginia（Dominion／Siemens Game |
| 3 | 2 | Seaward Services | [https://www.seawardservices.com/](https://www.seawardservices.com/) | Indexed Portal 🔍 | 美國；與 WINDEA CTV 成立合作關係，營運美國 Jones Act 合規 CTV 船隊。官方表示船隊已在 Martha’s Vineyard 及 Norfolk 附近提供離岸風電服務，運送維修人員與物資，支援日常檢查及維護。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-CTV 船舶服務):** **2 links** *(Category running count / 分類累計: 3 / 25)*

### 2.3 Americas O&M - Blade Inspection / 美洲運維-葉片檢測 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 4 | 1 | MISTRAS Group | [https://www.mistrasgroup.com/](https://www.mistrasgroup.com/) | Indexed Portal 🔍 | 美國；提供無損檢測、複合材料檢測、葉片檢查及結構完整性服務。被離岸風電產業供應鏈指南列為葉片檢測與維修服務商；需進一步確認美國離岸風場實績。 |
| 5 | 2 | SkySpecs | [https://www.skyspecs.com/](https://www.skyspecs.com/) | Indexed Portal 🔍 | 美國；提供無人機葉片檢查、影像分析、損傷判讀及資產管理平台。屬檢測與數位化服務，不是主要葉片實體修復承包商。 |
| 6 | 3 | Rope Partner（FairWind 旗下） | [https://www.ropepartner.com/](https://www.ropepartner.com/) | Indexed Portal 🔍 | 美國；提供葉片維修、檢測、清潔、保固驗證及高空作業。2026 年被 FairWind 收購，原有團隊服務美國 40 多家風能資產業主及 OEM；離岸風電適用能力需依專案確認。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-葉片檢測):** **3 links** *(Category running count / 分類累計: 6 / 25)*

### 2.4 Americas O&M - High-Voltage Electrical & OSS / 美洲運維-高壓電氣設備 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 7 | 1 | SPIE Wind Connect | [https://www.spiewindconnect.com/](https://www.spiewindconnect.com/) | Indexed Portal 🔍 | 美國／國際；2026 年取得 Vineyard Wind 1 五年期 O&M 支援框架合約，提供故障排查、預防性及修正性維護支援。其業務也涵蓋台灣離岸風場海纜終端、測試及電氣工程。 |
| 8 | 2 | ABB | [https://www.abb.com/](https://www.abb.com/) | Indexed Portal 🔍 | 瑞士企業；在美國營運，提供高壓開關設備、變電站自動化、電力控制及保護系統，適合列入 OSS 電氣設備供應鏈。 |
| 9 | 3 | GE Vernova | [https://www.gevernova.com/](https://www.gevernova.com/) | Indexed Portal 🔍 | 美國；提供電網設備、變壓器及電力系統整合方案，可列為海上變電站電氣設備供應鏈候選廠商 |
| 10 | 4 | Hitachi Energy | [https://www.hitachienergy.com/](https://www.hitachienergy.com/) | Indexed Portal 🔍 | 在美國有營運據點，供應變壓器、高壓開關設備、電網整合及電力系統。可作為 OSS 高壓電氣設備供應商追蹤，不等同整座變電站 EPC。 |
| 11 | 5 | Siemens Energy | [https://www.siemens-energy.com/](https://www.siemens-energy.com/) | Indexed Portal 🔍 | 德國企業；在美國有營運及服務據點，提供變壓器、高壓設備、電網整合及電力系統工程，可作為 OSS 電氣設備供應商追蹤。 |
| 12 | 6 | Burns & McDonnell | [https://www.burnsmcd.com/](https://www.burnsmcd.com/) | Indexed Portal 🔍 | 美國；提供離岸風電 OSS 設計、HVAC／HVDC 電力系統、海纜路由、工程管理及 EPC 服務，並發展美國本土 OSS 工程及製造供應鏈。 |
| 13 | 7 | Kiewit Offshore Services | [https://www.kiewit.com/](https://www.kiewit.com/) | Indexed Portal 🔍 | 美國；已完成 South Fork Wind 海上變電站 EPC，涵蓋工程設計、採購、製造、安裝及測試，是美國最值得追蹤的 OSS 整合承包商之一。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-高壓電氣設備):** **7 links** *(Category running count / 分類累計: 13 / 25)*

### 2.5 Americas O&M - Turbine Maintenance / 美洲運維-風機維護 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 14 | 1 | Boston Energy | [https://www.bostonenergy.co.uk/](https://www.bostonenergy.co.uk/) | Indexed Portal 🔍 | 英國企業；提供風機安裝、調試、維護及技術人員服務，具北美市場拓展潛力。列為潛在服務商，尚需確認其美國離岸風場實際 O&M 合約。 |
| 15 | 2 | FairWind | [https://www.fairwind.com/](https://www.fairwind.com/) | Indexed Portal 🔍 | 丹麥企業；在美洲提供風機安裝、維護及技術人員服務。2026 年收購美國 Rope Partner，擴大北美葉片維修與高空作業能力。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-風機維護):** **2 links** *(Category running count / 分類累計: 15 / 25)*

### 2.6 Americas O&M - Integrated O&M Services / 美洲運維-O&M服務 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 16 | 1 | Ørsted | [https://us.orsted.com/](https://us.orsted.com/) | Indexed Portal 🔍 | 丹麥企業；美國 Block Island、South Fork Wind 的風場業主及營運管理方。負責風場營運、維護管理、技術人員及承包商協調。旗下風場有自有 O&M 團隊及相關維運基地。 |
| 17 | 2 | Avangrid | [https://www.avangrid.com/](https://www.avangrid.com/) | Indexed Portal 🔍 | 美國；Vineyard Wind 1 的 O&M 管理服務提供者，負責風機、海纜、變電站維護管理、承包商協調、24 小時控制中心及資產管理。這是已明確確認的長期 O&M 管理角色。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-O&M服務):** **2 links** *(Category running count / 分類累計: 17 / 25)*

### 2.7 Americas O&M - Subsea Inspection / 美洲運維-水下檢測 (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 18 | 1 | DeepOcean | [https://www.deepoceangroup.com/](https://www.deepoceangroup.com/) | Indexed Portal 🔍 | 挪威企業；透過美國團隊執行美國離岸風場陣列海纜 Trenching 及 Survey，2026 年公布完成相關工作。具備海纜埋設、檢查、維修及水下工程能力。 |
| 19 | 2 | Kalypso Offshore Energy | [https://kalypsooffshore.com/](https://kalypsooffshore.com/) | Indexed Portal 🔍 | 美國；發展 Jones Act 合規海纜鋪設船，預計 2028 年投入市場，業務規劃涵蓋海底電纜設計、運輸、安裝、維修及維護。目前屬供應鏈建置階段，不是已經有大量 O&M 船舶實績的承包商。 |
| 20 | 3 | Canpac Marine Services | [https://www.canpac.ca/](https://www.canpac.ca/) | Indexed Portal 🔍 | 加拿大；提供海底電力電纜安裝、維修、ROV、商業潛水及安裝前後調查。公司近期公開表示可支援加拿大離岸風電供應鏈，值得追蹤其海纜維修與調查能力。 |
| 21 | 4 | Phoenix International Holdings | [https://www.phnx-international.com/](https://www.phnx-international.com/) | Indexed Portal 🔍 | 美國；提供深海調查、ROV、水下搜尋與回收服務。具備海底調查及水下作業能力，適合列為特殊水下工程潛在供應商；目前不將其視為已確認的離岸風場 O&M 承包商。 |
| 22 | 5 | Oceaneering | [https://www.oceaneering.com/](https://www.oceaneering.com/) | Indexed Portal 🔍 | 美國；提供 ROV、AUV、海底結構檢測、IMR、海纜維修及遠端監控。已建立固定式離岸風場 O&M 服務方案，涵蓋海上變電站、陣列及輸出海纜檢查，可列為優先研究對象。 |
| 23 | 6 | V2 Subsea | [https://v2subsea.com/](https://v2subsea.com/) | Indexed Portal 🔍 | 美國；提供 ROV 水下檢測及海底工程服務。Massachusetts Clean Energy Center 離岸風電供應鏈研究將其列為曾參與美國離岸風電專案的 ROV 水下檢測供應商。適合追蹤基礎、海纜及水下結構檢測能力。 |
| 24 | 7 | TerraSond（UTEC） | [https://acteon.com/](https://acteon.com/) | Indexed Portal 🔍 | 美國；原 TerraSond 業務現屬 UTEC。曾參與 Coastal Virginia Offshore Wind Pilot，執行海纜調查、海床測量、Monopile 檢測及沖刷防護調查。與 UTEC 屬同一集團，不應重複計算為獨立供應商。 |
| 25 | 8 | UTEC（Acteon） | [https://acteon.com/](https://acteon.com/) | Indexed Portal 🔍 | 美國；雖然你先前已列入 Acteon，但值得獨立記錄其美國實績。曾執行 Vineyard Wind 1 的風機及海上變電站基礎 ROV 檢測、腐蝕防護檢查，以及超過 500 線公里的海床與海纜調查。 |

> **Subcategory Subtotal / 子分類小計 (美洲運維-水下檢測):** **8 links** *(Category running count / 分類累計: 25 / 25)*

## 3. Asia-Pacific O&M Contractors / 亞洲維運廠商 — 122 links (116 unique URLs)

### 3.1 Korea - O&M Services / 韓國－O&M服務 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | Actemium | [https://www.actemium.com/](https://www.actemium.com/) | Indexed Portal 🔍 | 透過 ENGSOFT 參與韓國離岸風電供應鏈展會，展示 Marine Coordination Services 及 O&M 能力；尚未確認取得風場維護合約。D |

> **Subcategory Subtotal / 子分類小計 (韓國－O&M服務):** **1 links** *(Category running count / 分類累計: 1 / 122)*

### 3.2 Korea - EPC & Foundations / 韓國－EPC (13 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 2 | 1 | GS Entec | [https://www.gsentech.co.kr/](https://www.gsentech.co.kr/) | Indexed Portal 🔍 | 韓國海洋設備及鋼構製造商，列於韓國 2026 離岸風電供應鏈展會名單。D |
| 3 | 2 | SK Oceanplant | [https://www.skoceanplant.com/](https://www.skoceanplant.com/) | Indexed Portal 🔍 | 韓國重要離岸風電基礎及鋼構製造商，具 Jacket、浮式基礎及海洋結構製造能力。A／C |
| 4 | 3 | Dongkuk S&C | [https://www.dongkuksnc.co.kr/](https://www.dongkuksnc.co.kr/) | Indexed Portal 🔍 | 韓國風機塔架及風電鋼構製造商。A／C |
| 5 | 4 | HSG Sungdong | [https://www.hsgsungdong.com/](https://www.hsgsungdong.com/) | Indexed Portal 🔍 | 韓國大型海洋鋼構及離岸風電基礎製造商。A／C |
| 6 | 5 | CS Wind | [https://www.cswind.com/](https://www.cswind.com/) | Indexed Portal 🔍 | 國際風機塔架及離岸風電鋼構製造商，韓國重要供應鏈企業。A |
| 7 | 6 | Daewoo E&C | [https://www.daewooenc.com/eng](https://www.daewooenc.com/eng) | Indexed Portal 🔍 | 韓國大型工程承包商，具海事及大型基礎工程能力。C |
| 8 | 7 | GS Engineering & Construction | [https://www.gsenc.com/](https://www.gsenc.com/) | Indexed Portal 🔍 | 韓國大型 EPC 企業，具工程及基礎設施承包能力。C |
| 9 | 8 | Hanwha Ocean | [https://www.hanwhaocean.com/](https://www.hanwhaocean.com/) | Indexed Portal 🔍 | 韓國大型造船及海洋工程企業，涉及離岸風電施工、海事工程及浮式風電相關供應鏈。C |
| 10 | 9 | Hyundai Engineering & Construction | [https://en.hdec.kr/](https://en.hdec.kr/) | Indexed Portal 🔍 | 韓國大型 EPC 及海事工程承包商，參與離岸風電供應鏈。C |
| 11 | 10 | Kolon Global | [https://www.kolonglobal.com/](https://www.kolonglobal.com/) | Indexed Portal 🔍 | 韓國工程及建設企業，需確認個別離岸風電專案角色。C |
| 12 | 11 | POSCO E&C | [https://www.poscoenc.com/](https://www.poscoenc.com/) | Indexed Portal 🔍 | 韓國大型工程承包商，具能源、鋼構及基礎設施工程能力。C |
| 13 | 12 | Samsung Heavy Industries | [https://www.samsungshi.com/eng/](https://www.samsungshi.com/eng/) | Indexed Portal 🔍 | 造船及海洋工程企業，具浮式結構、海洋平台及大型海事工程能力。C |
| 14 | 13 | SK ecoplant | [https://www.skecoplant.com/](https://www.skecoplant.com/) | Indexed Portal 🔍 | 韓國 EPC 及能源基礎設施企業，需依個別專案確認離岸風電角色。C |

> **Subcategory Subtotal / 子分類小計 (韓國－EPC):** **13 links** *(Category running count / 分類累計: 14 / 122)*

### 3.3 Korea - Power Plant & Grid Maintenance / 韓國－電力維護 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 15 | 1 | Korea Plant Service & Engineering（KPS） | [https://www.kps.co.kr/](https://www.kps.co.kr/) | Indexed Portal 🔍 | 韓國大型發電設備維護服務商，具電力設施檢修能力；離岸風場合約需逐案確認。 |

> **Subcategory Subtotal / 子分類小計 (韓國－電力維護):** **1 links** *(Category running count / 分類累計: 15 / 122)*

### 3.4 Korea - Electrical Equipment / 韓國－電力設備 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 16 | 1 | HD Hyundai Electric | [https://www.hyundai-electric.com/](https://www.hyundai-electric.com/) | Indexed Portal 🔍 | 變壓器及高壓電力設備製造商，可列入離岸變電站供應鏈。C |
| 17 | 2 | Hyosung Heavy Industries | [https://www.hyosungheavyindustries.com/](https://www.hyosungheavyindustries.com/) | Indexed Portal 🔍 | 變壓器、電力設備及電網系統供應商，具離岸變電站供應鏈角色。C |
| 18 | 3 | Iljin Electric | [https://www.iljinelectric.co.kr/](https://www.iljinelectric.co.kr/) | Indexed Portal 🔍 | 電力設備及電纜相關製造商，需確認離岸風電個別供貨紀錄。C |

> **Subcategory Subtotal / 子分類小計 (韓國－電力設備):** **3 links** *(Category running count / 分類累計: 18 / 122)*

### 3.5 Korea - Subsea Cable Manufacturing / 韓國－海纜製造 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 19 | 1 | LS Cable & System | [https://www.lscns.com/](https://www.lscns.com/) | Indexed Portal 🔍 | 韓國海底電力電纜製造商，具離岸風電海纜供應能力。A |
| 20 | 2 | Taihan Cable & Solution | [https://www.taihan.com/](https://www.taihan.com/) | Indexed Portal 🔍 | 韓國電纜製造商，參與離岸風電海纜供應鏈及 2026 展會。A／D |

> **Subcategory Subtotal / 子分類小計 (韓國－海纜製造):** **2 links** *(Category running count / 分類累計: 20 / 122)*

### 3.6 Korea - Wind Farm Developers / 韓國－風場開發商 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 21 | 1 | Ciner Renewable Energy Group | [https://www.ciner.com.tr/](https://www.ciner.com.tr/) | Indexed Portal 🔍 | 參與韓國 2026 供應鏈展會；需再確認其韓國專案法人及實際開發進度。D |
| 22 | 2 | CIP | [https://www.cip.com/](https://www.cip.com/) | Indexed Portal 🔍 | 國際離岸風電開發商，在韓國市場有開發布局及展會參與。B／D |
| 23 | 3 | Pacifico Energy Korea | [https://pacificoenergy.co.kr/](https://pacificoenergy.co.kr/) | Indexed Portal 🔍 | 韓國離岸風電開發商，應列入開發商／專案投資者，而非維運承包商。B |
| 24 | 4 | RWE | [https://www.rwe.com/](https://www.rwe.com/) | Indexed Portal 🔍 | 國際能源開發商，參與韓國市場及供應鏈活動。B／D |
| 25 | 5 | SK Innovation E&S | [https://www.skinnovation.com/](https://www.skinnovation.com/) | Indexed Portal 🔍 | 韓國能源企業，參與離岸風電開發及 2026 供應鏈展會。A／D |

> **Subcategory Subtotal / 子分類小計 (韓國－風場開發商):** **5 links** *(Category running count / 分類累計: 25 / 122)*

### 3.7 Australia - Marine Engineering / 澳洲－海事工程 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 26 | 1 | Boskalis Australia | [https://www.boskalis.com/](https://www.boskalis.com/) | Indexed Portal 🔍 | 海事工程、疏浚、海上運輸、海纜及安裝支援能力；需區分油氣／海事專案與離岸風電專案。C |
| 27 | 2 | Van Oord Australia | [https://www.vanoord.com/](https://www.vanoord.com/) | Indexed Portal 🔍 | 海事工程、海床整備、海上安裝及海纜相關工程能力。C |

> **Subcategory Subtotal / 子分類小計 (澳洲－海事工程):** **2 links** *(Category running count / 分類累計: 27 / 122)*

### 3.8 Australia - Subsea Inspection & Survey / 澳洲－水下檢測 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 28 | 1 | Oceaneering Australia | [https://www.oceaneering.com/](https://www.oceaneering.com/) | Indexed Portal 🔍 | 提供 ROV、Subsea Inspection、IRM 及水下工程整合服務；需確認澳洲離岸風場實際合約。C |
| 29 | 2 | EGS Survey | [https://www.egssurvey.com.au/](https://www.egssurvey.com.au/) | Indexed Portal 🔍 | 澳洲海洋測量公司，提供 Geophysical Survey、ROV-mounted MBES、海纜埋設深度調查及施工定位支援。C |
| 30 | 3 | Guardian Geomatics | [https://www.guardiangeomatics.com.au/](https://www.guardiangeomatics.com.au/) | Indexed Portal 🔍 | 澳洲海洋測量公司，具多艘調查船及無人化測量能力，服務包含 Hydrographic、Geophysical 及海上施工調查。C |
| 31 | 4 | UTEC Survey | [https://www.uteccorporation.com/](https://www.uteccorporation.com/) | Indexed Portal 🔍 | 國際海洋測量企業，在澳洲有服務能力，提供海底調查、定位及水下工程測量。C |

> **Subcategory Subtotal / 子分類小計 (澳洲－水下檢測):** **4 links** *(Category running count / 分類累計: 31 / 122)*

### 3.9 Australia - Engineering Advisory / 澳洲－工程顧問 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 32 | 1 | Arup Australia | [https://www.arup.com/](https://www.arup.com/) | Indexed Portal 🔍 | 參與澳洲離岸風電市場及供應鏈研究，提供港口、基礎、海事及工程顧問服務。C |

> **Subcategory Subtotal / 子分類小計 (澳洲－工程顧問):** **1 links** *(Category running count / 分類累計: 32 / 122)*

### 3.10 Singapore - Vessel Services / 新加坡－船舶服務 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 33 | 1 | Pacific Radiance | [https://www.pacificradiance.com/](https://www.pacificradiance.com/) | Indexed Portal 🔍 | OSV 船舶營運商，提供海上能源及海事支援船服務。C |
| 34 | 2 | POSH（PACC Offshore Services Holdings） | [https://www.posh.com.sg/](https://www.posh.com.sg/) | Indexed Portal 🔍 | 海上支援船及海事服務企業，具 OSV、海上施工及能源支援能力。C |
| 35 | 3 | Synergy Marine Group | [https://www.synergymarinegroup.com/](https://www.synergymarinegroup.com/) | Indexed Portal 🔍 | 船舶管理及海事服務企業；是否提供特定離岸風電工作包需再確認。C |
| 36 | 4 | PSA Marine | [https://www.psamarine.com/](https://www.psamarine.com/) | Indexed Portal 🔍 | 港口拖船、船舶服務及海事支援企業；新加坡海上再生能源供應鏈觀察對象。C |
| 37 | 5 | Franklin Offshore | [https://www.franklinoffshore.com/](https://www.franklinoffshore.com/) | Indexed Portal 🔍 | 錨泊、繫泊、吊裝、海事物流及相關檢查服務；可列為海事支援供應商。C |

> **Subcategory Subtotal / 子分類小計 (新加坡－船舶服務):** **5 links** *(Category running count / 分類累計: 37 / 122)*

### 3.11 Singapore - Subsea Inspection & ROV / 新加坡－水下檢測 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 38 | 1 | Divetech Offshore | [https://www.divetechoffshore.com/](https://www.divetechoffshore.com/) | Indexed Portal 🔍 | 商業潛水、ROV、水下檢查及維修服務；有海事及海底電纜相關能力，離岸風電風場實績需逐案確認。C |
| 39 | 2 | Mencast | [https://www.mencast.com.sg/](https://www.mencast.com.sg/) | Indexed Portal 🔍 | 船舶及海事工程、檢測、維修與水下服務能力。C |
| 40 | 3 | Kim Heng | [https://www.kimheng.com.sg/](https://www.kimheng.com.sg/) | Indexed Portal 🔍 | 海事工程及船舶服務集團，透過相關業務提供 ROV、Survey、Diving 及海上支援船服務。C |
| 41 | 4 | Geonamics | [https://www.geonamics.com/](https://www.geonamics.com/) | Indexed Portal 🔍 | 新加坡海洋土壤調查及地工測試公司，提供海洋鑽探、地工資料及基礎設計調查支援。C |
| 42 | 5 | Subsea Technology & Rentals（STR） | [http://www.str-subsea.com](http://www.str-subsea.com) | Indexed Portal 🔍 | 提供 Survey、IRM、水下施工及再生能源使用的海洋設備設計、製造及租賃。C |
| 43 | 6 | Pageo | [https://www.pageo.co.id/](https://www.pageo.co.id/) | Indexed Portal 🔍 | 印尼起家的 Survey 公司，透過新加坡及馬來西亞子公司營運；提供 MBES、Geophysical、Geotechnical、ROV、Cable Route Survey。C |
| 44 | 7 | Sea and Land Technologies | [http://www.sea-landtech.com](http://www.sea-landtech.com) | Indexed Portal 🔍 | 海洋測量、Hydrographic、Geophysical、海洋儀器及設備租賃供應商；不是完整水下工程承包商。C |
| 45 | 8 | ROVOP | [https://rovop.com/](https://rovop.com/) | Indexed Portal 🔍 | 國際 ROV 承包商，在新加坡及亞太市場提供 ROV 人員、設備及水下作業服務。C |
| 46 | 9 | Mazu Subsea | [https://www.kimheng.com.sg/offshore-oilfield-services/](https://www.kimheng.com.sg/offshore-oilfield-services/) | Indexed Portal 🔍 | Kim Heng 旗下水下服務品牌／業務，提供 ROV、Survey、Positioning 及 Diving 等服務；須區分母公司與業務品牌。C |

> **Subcategory Subtotal / 子分類小計 (新加坡－水下檢測):** **9 links** *(Category running count / 分類累計: 46 / 122)*

### 3.12 Vietnam - EPC & Offshore Services / 越南－EPC (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 47 | 1 | PTSC Offshore Services | [https://www.ptsc.com.vn/en-US/](https://www.ptsc.com.vn/en-US/) | Indexed Portal 🔍 | PTSC 旗下服務體系，涉及海上支援、工程及船舶服務；不應與 PTSC 母公司重複計為獨立企業。C |
| 48 | 2 | PTSC | [https://www.ptsc.com.vn/en-US/](https://www.ptsc.com.vn/en-US/) | Indexed Portal 🔍 | 越南重要海事及能源服務集團，提供地球物理測量、ROV Survey、海底設施檢查維修、DP 船舶、港口基地及 EPCIC；亦參與離岸再生能源投資及開發。C／B |

> **Subcategory Subtotal / 子分類小計 (越南－EPC):** **2 links** *(Category running count / 分類累計: 48 / 122)*

### 3.13 Vietnam - Offshore Wind Development / 越南－海上風電開發 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 49 | 1 | Sembcorp | [https://www.sembcorp.com/](https://www.sembcorp.com/) | Indexed Portal 🔍 | 與 PTSC 合作開發越南南部 2.3GW 離岸風電出口電力專案 |
| 50 | 2 | Vietsovpetro | [https://www.vietsov.com.vn/](https://www.vietsov.com.vn/) | Indexed Portal 🔍 | 越南油氣海上工程企業，具海上施工、平台及海事服務能力；越南離岸風電供應鏈研究曾列為潛在開發及基礎工程企業。C |

> **Subcategory Subtotal / 子分類小計 (越南－海上風電開發):** **2 links** *(Category running count / 分類累計: 50 / 122)*

### 3.14 Vietnam - Subsea Inspection / 越南－水下檢測 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 51 | 1 | Seahorse Marine & Energy（SME JSC） | [https://www.seahorse.com.vn/](https://www.seahorse.com.vn/) | Indexed Portal 🔍 | 提供 DP2 船舶、ROV、Subsea Monitoring、Geosurvey、施工支援及 IMR；官方服務頁明確列出離岸風場施工支援及海纜檢查維修能力。C |

> **Subcategory Subtotal / 子分類小計 (越南－水下檢測):** **1 links** *(Category running count / 分類累計: 51 / 122)*

### 3.15 Malaysia - EPC & Offshore Services / 馬來西亞－EPC (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 52 | 1 | T7 Global | [https://www.t7global.com.my/](https://www.t7global.com.my/) | Indexed Portal 🔍 | 海事、工程及能源服務企業，具海上工程及支援能力。C |
| 53 | 2 | Deleum | [https://www.deleum.com/](https://www.deleum.com/) | Indexed Portal 🔍 | 油氣能源服務商，涉及海上工程及設備服務；離岸風電實績待確認。C |

> **Subcategory Subtotal / 子分類小計 (馬來西亞－EPC):** **2 links** *(Category running count / 分類累計: 53 / 122)*

### 3.16 Malaysia - Vessel Services / 馬來西亞－船舶服務 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 54 | 1 | ICON Offshore | [https://www.iconoffshore.com.my/](https://www.iconoffshore.com.my/) | Indexed Portal 🔍 | 馬來西亞 OSV 船舶營運商，具海上能源支援船能力。C |

> **Subcategory Subtotal / 子分類小計 (馬來西亞－船舶服務):** **1 links** *(Category running count / 分類累計: 54 / 122)*

### 3.17 Malaysia - Subsea Inspection / 馬來西亞－水下檢測 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 55 | 1 | CLS Subsea | [https://clssubsea.com/](https://clssubsea.com/) | Indexed Portal 🔍 | 泰國公司但有區域水下服務能力，提供 ROV、CP Testing、船體及水下資產檢查；列於東南亞跨國供應商，不視為馬來西亞本地公司。 |
| 56 | 2 | Pageo Geoscience | [https://www.pageo.co.id/](https://www.pageo.co.id/) | Indexed Portal 🔍 | Pageo 集團馬來西亞業務，提供海洋測量、地工調查及水下工程服務。C |

> **Subcategory Subtotal / 子分類小計 (馬來西亞－水下檢測):** **2 links** *(Category running count / 分類累計: 56 / 122)*

### 3.18 Thailand - Vessel Services / 泰國－船舶服務 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 57 | 1 | Mermaid Maritime | [https://www.mermaid-group.com/](https://www.mermaid-group.com/) | Indexed Portal 🔍 | 與 Mermaid Subsea Services 同一集團，不應重複計為獨立公司；可作為集團母公司及海事資產管理紀錄。 |

> **Subcategory Subtotal / 子分類小計 (泰國－船舶服務):** **1 links** *(Category running count / 分類累計: 57 / 122)*

### 3.19 Thailand - Subsea Inspection / 泰國－水下檢測 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 58 | 1 | Beacon Offshore | [https://www.beacon-offshore.com/](https://www.beacon-offshore.com/) | Indexed Portal 🔍 | 泰國水下工程服務商，提供 ROV、Diving Support Vessels、IRM、Survey、Positioning 及工程整合服務；目前主要可確認油氣服務實績。C |
| 59 | 2 | Mermaid Subsea Services | [https://www.mermaid-group.com/](https://www.mermaid-group.com/) | Indexed Portal 🔍 | 泰國總部的國際水下工程企業，提供 Diving、ROV、Subsea Installation、Inspection、Repair、Maintenance 及 Cable-lay；2023 年底公開資料列有 8 艘水下支援船及 13 套 ROV 系統。C |
| 60 | 3 | Zeaquest | [https://www.zea-quest.com/](https://www.zea-quest.com/) | Indexed Portal 🔍 | Mermaid Subsea Thailand 與 ROVULA 的合資／合作技術企業，聚焦 AI、機器人及水下檢測。C |
| 61 | 4 | Vantris Energy（原 Sapura Energy） | [https://vantrisenergy.com/](https://vantrisenergy.com/) | Indexed Portal 🔍 | 原 Sapura Energy，提供 Subsea Construction、ROV、Diving、Inspection、Repair、Maintenance 及 EPCIC；目前主要可確認的是油氣工程能力。C |

> **Subcategory Subtotal / 子分類小計 (泰國－水下檢測):** **4 links** *(Category running count / 分類累計: 61 / 122)*

### 3.20 APAC O&M - WTG Maintenance / 亞太運維-WTG 維護 (10 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 62 | 1 | AtwoM | [https://www.atwom.co.kr/](https://www.atwom.co.kr/) | Indexed Portal 🔍 | 韓國；列於韓國離岸風電維護供應商名單，值得進一步確認其實際風場服務紀錄、設備及人員規模。 |
| 63 | 2 | Dongfang Electric（東方電氣） | [https://www.dongfang.com/](https://www.dongfang.com/) | Indexed Portal 🔍 | 中國；離岸風機及電力設備製造商，提供風機技術服務及維護支援。 |
| 64 | 3 | Doosan Enerbility | [https://www.doosanenerbility.com/en](https://www.doosanenerbility.com/en) | Indexed Portal 🔍 | 韓國；離岸風機 OEM，具備風機供應、維護及技術支援能力，是韓國本地 WTG O&M 供應鏈的重要公司。 |
| 65 | 4 | Envision Energy（遠景能源） | [https://www.envision-group.com/](https://www.envision-group.com/) | Indexed Portal 🔍 | 中國；提供風機 OEM、數位化監控、預測性維護及全生命週期服務，涵蓋離岸風機市場。 |
| 66 | 5 | GE Vernova Japan | [https://www.gevernova.com/](https://www.gevernova.com/) | Indexed Portal 🔍 | 美國企業；曾參與日本秋田及能代港風場第一輪 O&M 供應鏈，負責風機維護。 |
| 67 | 6 | Goldwind（新疆金風科技） | [https://www.goldwind.com/](https://www.goldwind.com/) | Indexed Portal 🔍 | 中國；大型風機 OEM，提供風機全生命週期服務、遠端監控、預防性維護及故障維修，具備中國離岸風機運維業務。 |
| 68 | 7 | Mingyang Smart Energy（明陽智能） | [https://www.myse.com.cn/](https://www.myse.com.cn/) | Indexed Portal 🔍 | 中國；大型離岸風機 OEM，提供風機維護、故障診斷及運維技術服務，並參與中國多個離岸風場。 |
| 69 | 8 | Shanghai Electric Wind Power | [https://www.shanghai-electric.com/](https://www.shanghai-electric.com/) | Indexed Portal 🔍 | 中國；離岸風機 OEM，具備風機運維、遠端監控及技術服務能力。 |
| 70 | 9 | Unison | [https://www.unison.co.kr/](https://www.unison.co.kr/) | Indexed Portal 🔍 | 韓國；風機製造商，具備風機維護及服務能力，列於韓國離岸風電 O&M 供應商名單。 |
| 71 | 10 | Vestas Japan | [https://www.vestas.com/](https://www.vestas.com/) | Indexed Portal 🔍 | 丹麥企業日本分公司；負責秋田港及能代港風場的風機維護，擔任主要 WTG O&M 承包商。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-WTG 維護):** **10 links** *(Category running count / 分類累計: 71 / 122)*

### 3.21 APAC O&M - Integrated O&M Services / 亞太運維-O&M服務 (10 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 72 | 1 | Akita Maritime Service | [https://okaoge.co.jp/en/](https://okaoge.co.jp/en/) | Indexed Portal 🔍 | 日本；與 JFE Engineering 合組 JV 執行 315 MW 風場 BoP 維護，負責地方海事網絡、陸上輸電線路檢查、工作船及警戒船安排。該風場預計 2028 年商轉，屬已取得合約、尚未進入正式營運的服務商。 |
| 73 | 2 | Akita Offshore Wind Service (AOWS) | [https://www.jwd.co.jp/?utm_source=chatgpt.com](https://www.jwd.co.jp/?utm_source=chatgpt.com) | Indexed Portal 🔍 | 日本早期成立的離岸風電專業維運公司，由日本風力開發相關企業及大森建設共同成立，負責離岸風場營運維護相關業務。 |
| 74 | 3 | China Longyuan Power（龍源電力） | [https://www.clypg.com.cn/](https://www.clypg.com.cn/) | Indexed Portal 🔍 | 中國；大型風電資產營運商，具備大量風場運營及維護管理經驗，涵蓋離岸風電資產。 |
| 75 | 4 | China Three Gorges（中國三峽） | [https://www.ctg.com.cn/](https://www.ctg.com.cn/) | Indexed Portal 🔍 | 中國；大型離岸風電開發及營運集團，具有風場資產管理及長期運維體系。 |
| 76 | 5 | Hokutaku | [https://www.hokutaku-co.jp/en/?utm_source=chatgpt.com](https://www.hokutaku-co.jp/en/?utm_source=chatgpt.com) | Indexed Portal 🔍 | 日本大型風機維護商；提供駐場維運、故障處理、葉片檢查及修補，也提供離岸 BOP 附屬設備維修。 |
| 77 | 6 | Horizon Ocean Management | [https://www.horizon-om.com/](https://www.horizon-om.com/) | Indexed Portal 🔍 | 日本；由 Hokutaku 與 Mitsui 合資成立，提供離岸風機至基礎結構的檢查、維護及設備品質管理服務。 |
| 78 | 7 | JFE Engineering | [https://www.jfe-eng.co.jp/en/](https://www.jfe-eng.co.jp/en/) | Indexed Portal 🔍 | 日本；2026 年取得秋田男鹿、潟上、秋田市外海 315 MW 風場的長期 BoP 檢查及維護合約，涵蓋 Monopile、海纜、陸上變電站及輸電線路，合約由 JFE Engineering 與 Akita Maritime Service 組成 JV 執行。 |
| 79 | 8 | Korea Leading Energy Management（KLEM） | [https://www.klem.co.kr/](https://www.klem.co.kr/) | Indexed Portal 🔍 | 韓國；2026 年與 OWC、OEG 建立 BoP O&M 合作聯盟，預計擔任韓國離岸風場 BoP O&M 主承包商。這是正式合作框架，但不代表已經取得特定風場長期維護合約。 |
| 80 | 9 | Marubeni Offshore Wind Development | [https://www.marubeni.com/](https://www.marubeni.com/) | Indexed Portal 🔍 | 日本；負責秋田港、能代港風場的 O&M 管理工作，包括維護合約管理、預算、CTV 運作及 BoP 維護協調。 |
| 81 | 10 | OWC | [https://owcltd.com/](https://owcltd.com/) | Indexed Portal 🔍 | 英國企業；與 KLEM、OEG 合作進入韓國 BoP O&M 市場，負責技術保證、資產管理及維護策略。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-O&M服務):** **10 links** *(Category running count / 分類累計: 81 / 122)*

### 3.22 APAC O&M - CTV Vessel Management / 亞太運維-CTV 船舶管理 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 82 | 1 | Japan Offshore Support（JOS） | [https://www.nyk.com/](https://www.nyk.com/) | Indexed Portal 🔍 | 日本；NYK 與 Akita Eisen 合資成立，主要負責離岸風電 CTV 船舶維護、管理、船員培訓及船舶營運支援。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-CTV 船舶管理):** **1 links** *(Category running count / 分類累計: 82 / 122)*

### 3.23 APAC O&M - Blade Inspection / 亞太運維-葉片檢測 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 83 | 1 | Windetect | [https://www.windetect.com/](https://www.windetect.com/) | Indexed Portal 🔍 | 韓國；提供風機葉片檢測、損傷辨識及維護服務，亦被列為韓國離岸風電 WTG 及 BoP 維護供應商。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-葉片檢測):** **1 links** *(Category running count / 分類累計: 83 / 122)*

### 3.24 APAC O&M - Marine Survey / 亞太運維-海洋測量 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 84 | 1 | Fugro | [https://www.fugro.com/](https://www.fugro.com/) | Indexed Portal 🔍 | 荷蘭企業；在澳洲有營運據點，提供海床調查、MBES、Geophysical Survey、ROV 及海洋環境調查，可支援未來離岸風場 O&M。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-海洋測量):** **1 links** *(Category running count / 分類累計: 84 / 122)*

### 3.25 APAC O&M - Maritime & Subsea Engineering / 亞太運維-海事與水下工程 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 85 | 1 | Cyan Renewables（原 MMA Offshore） | [https://www.cyanrenewables.com/](https://www.cyanrenewables.com/) | Indexed Portal 🔍 | 澳洲／新加坡；原 MMA Offshore，2025 年更名為 Cyan Renewables。提供船舶、ROV、海洋測量及海事工程服務，具有亞太離岸風電及水下工程支援經驗。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-海事與水下工程):** **1 links** *(Category running count / 分類累計: 85 / 122)*

### 3.26 APAC O&M - Turbine Maintenance / 亞太運維-風機維護 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 86 | 1 | EOS Engineering & Service | [https://www.eos-es.co.jp/](https://www.eos-es.co.jp/) | Indexed Portal 🔍 | 日本；風力發電設備工程、檢查及維護服務商，列於日本風力協會維護類別，值得追蹤其離岸風電服務實績。 |
| 87 | 2 | Muehlhan Wind Service | [https://www.muehlhan.com/](https://www.muehlhan.com/) | Indexed Portal 🔍 | 澳洲；提供風機安裝、檢查、維護、葉片修復及高空作業，具備國際風電服務經驗。澳洲本地離岸風場 O&M 合約仍待確認。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-風機維護):** **2 links** *(Category running count / 分類累計: 87 / 122)*

### 3.27 APAC O&M - Subsea Inspection / 亞太運維-水下檢測 (10 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 88 | 1 | Ashtead Technology | [https://www.ashtead-technology.com/](https://www.ashtead-technology.com/) | Indexed Portal 🔍 | 英國企業；新加坡及澳洲設有區域基地，提供 ROV、Sonar、Survey、Positioning 及水下檢測設備租賃與技術支援。屬設備供應與支援商，而非完整 O&M 承包商。 |
| 89 | 2 | BeeX | [https://www.beex.sg/](https://www.beex.sg/) | Indexed Portal 🔍 | 新加坡；開發自主水下機器人 A.IKANBILIS，提供水下基礎檢測。曾在台灣台中外海離岸風場執行 Jacket 檢測，利用 CTV 部署自主水下機器人，官方案例表示相較傳統 Work-class ROV 作業可節省超過 50% 成本。 |
| 90 | 3 | DOF Subsea Asia Pacific | [https://www.dof.com/](https://www.dof.com/) | Indexed Portal 🔍 | 挪威企業；在新加坡及亞太設有營運據點，提供 Survey、ROV、Subsea Installation、IMR 及水下工程服務。適合追蹤其亞太離岸風電及海上能源合約。 |
| 91 | 4 | Dragon Geosciences | [https://www.dragon-geosciences.com/](https://www.dragon-geosciences.com/) | Indexed Portal 🔍 | 台灣；原本以地球物理及地工調查為主，近年擴展至離岸風電生命週期海事服務。2026 年公布 O&M 相關能力，包括海纜與水下基礎 ROV 檢測、Free-span 測量、Scour Monitoring 及 Marine Growth Measurement。 |
| 92 | 5 | MMA Offshore | [https://www.mmaoffshore.com/](https://www.mmaoffshore.com/) | Indexed Portal 🔍 | 澳洲；提供 ROV、海洋測量、PLIB、海床調查及水下基礎檢測。曾以 MMA Crystal、MMA Pinnacle 等船舶支援台灣離岸風電，涵蓋 ROV、Survey、Cable Installation Support 及 Trenching Support。 |
| 93 | 6 | Oceaneering | [https://www.oceaneering.com/](https://www.oceaneering.com/) | Indexed Portal 🔍 | 美國企業；在澳洲及新加坡有區域服務能力，提供 ROV、海底檢測、IMR 及水下工程整合服務。 |
| 94 | 7 | OEG Renewables | [https://www.oeg.group/](https://www.oeg.group/) | Indexed Portal 🔍 | 英國企業；與 KLEM、OWC 組成韓國 BoP O&M 聯盟，提供海事、水下及離岸作業服務。 |
| 95 | 8 | S.B. Submarine Systems（SBSS） | [http://www.sbss.com/](http://www.sbss.com/) | Indexed Portal 🔍 | 中國／新加坡；海底電力及通訊電纜安裝、維護服務商，擁有海纜鋪設船、Trenching ROV 及埋設設備。具備再生能源及海底電纜工程經驗，但目前公開資料較難確認其離岸風場長期 O&M 合約，建議列為潛在供應商而非已確認風場 O&M 承包商。 |
| 96 | 9 | Subdimension | [https://www.subdimension.global/](https://www.subdimension.global/) | Indexed Portal 🔍 | 新加坡；提供海洋測量、Hydrographic Survey、Geophysical Survey、Cable Installation Support 及 Subsea Operations，涵蓋離岸風電生命週期服務。 |
| 97 | 10 | WS Offshore | [https://www.wsoffshore.com/](https://www.wsoffshore.com/) | Indexed Portal 🔍 | 新加坡；具備海纜安裝、維修、Trenching ROV 及 Work-class ROV。2024 年完成中國離岸風場陣列海纜維修，2025–2026 年亦有馬來西亞、汶萊及香港海纜調查及保護工程。 |

> **Subcategory Subtotal / 子分類小計 (亞太運維-水下檢測):** **10 links** *(Category running count / 分類累計: 97 / 122)*

### 3.28 Indonesia - Subsea Inspection / 印尼－水下檢測 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 98 | 1 | Atlantis Subsea Indonesia | [https://atlantissubsea.com/](https://atlantissubsea.com/) | Indexed Portal 🔍 | 提供 ROV Inspection、Touchdown Monitoring、IRM、Cable-lay Positioning、USBL／LBL 等服務。C |
| 99 | 2 | Seascape Subsea Internasional | [https://seascapesubsea.co.id/](https://seascapesubsea.co.id/) | Indexed Portal 🔍 | 提供 Subsea Survey、ROV、MBES、SSS、Sub-bottom Profiler 及 Cable Pre-lay Survey。C |
| 100 | 3 | Bumi Subsea ROV | [https://www.bskh.com.my/solution/subsea-services](https://www.bskh.com.my/solution/subsea-services) | Indexed Portal 🔍 | 馬來西亞企業，在印尼有營運據點，提供 ROV、Survey Sensors 及水下工程支援。C |

> **Subcategory Subtotal / 子分類小計 (印尼－水下檢測):** **3 links** *(Category running count / 分類累計: 100 / 122)*

### 3.29 Japan - WTG Maintenance / 日本－WTG維護 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 101 | 1 | Akimoku Tekko | [https://www.akimoku.co.jp/](https://www.akimoku.co.jp/) | Indexed Portal 🔍 | 日本在地製造／維修企業，取得 Vestas 供應商登錄，具風機零件及工具維修切入點。B |

> **Subcategory Subtotal / 子分類小計 (日本－WTG維護):** **1 links** *(Category running count / 分類累計: 101 / 122)*

### 3.30 Japan - EPC & Heavy Lift / 日本－EPC (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 102 | 1 | Hosaka Co., Ltd. | [https://www.hosaka.co.jp/](https://www.hosaka.co.jp/) | Indexed Portal 🔍 | 在秋田港布局大型吊裝設備，具大型葉片吊運及維護服務切入能力；離岸風場維運合約仍需確認。C |

> **Subcategory Subtotal / 子分類小計 (日本－EPC):** **1 links** *(Category running count / 分類累計: 102 / 122)*

### 3.31 Japan - Offshore Wind Development / 日本－離岸風場開發 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 103 | 1 | ENEOS Renewable Energy | [https://www.eneos-re.com/](https://www.eneos-re.com/) | Indexed Portal 🔍 | 參與日本離岸風電開發及營運；與其他股東組成 O&M 管理體系。B |
| 104 | 2 | Iberdrola Renewables Japan | [https://www.iberdrola.com/](https://www.iberdrola.com/) | Indexed Portal 🔍 | 國際開發商在日本的業務；參與日本離岸風場開發及營運管理。B |
| 105 | 3 | Tohoku Electric Power | [https://www.tohoku-epco.co.jp/](https://www.tohoku-epco.co.jp/) | Indexed Portal 🔍 | 日本電力公司，參與地方離岸風場開發及營運管理。B |
| 106 | 4 | Marubeni Corporation | [https://www.marubeni.com/](https://www.marubeni.com/) | Indexed Portal 🔍 | 參與秋田、能代風場營運管理，包括維護合約、預算、CTV 運作及 BoP 維護協調。A |

> **Subcategory Subtotal / 子分類小計 (日本－離岸風場開發):** **4 links** *(Category running count / 分類累計: 106 / 122)*

### 3.32 Japan - Vessel Services / 日本－船舶服務 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 107 | 1 | Mitsui O.S.K. Lines（MOL） | [https://www.mol.co.jp/en/](https://www.mol.co.jp/en/) | Indexed Portal 🔍 | 船舶及海事服務企業，持續拓展離岸風電相關海事服務。B／C |
| 108 | 2 | NYK Line | [https://www.nyk.com/](https://www.nyk.com/) | Indexed Portal 🔍 | 船舶營運、海事物流及 CTV 管理；參與日本離岸風電船舶服務。A |
| 109 | 3 | Tokyo Kisen | [https://www.tokyokisen.co.jp/](https://www.tokyokisen.co.jp/) | Indexed Portal 🔍 | CTV、港口及海事支援；參與秋田、能代風場施工及運維船舶服務。A |

> **Subcategory Subtotal / 子分類小計 (日本－船舶服務):** **3 links** *(Category running count / 分類累計: 109 / 122)*

### 3.33 Japan - Marine Engineering / 日本－海事工程 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 110 | 1 | Fukada Salvage & Marine Works | [https://www.fukadasalvage.co.jp/](https://www.fukadasalvage.co.jp/) | Indexed Portal 🔍 | 海事工程、打撈及水下作業能力；可列為海事工程潛在供應商。C |
| 111 | 2 | The Nippon Salvage | [https://www.nipponsalvage.co.jp/](https://www.nipponsalvage.co.jp/) | Indexed Portal 🔍 | 海難救助、打撈及水下工程服務；尚需確認離岸風場維運實績。C |
| 112 | 3 | Penta-Ocean Construction | [https://www.penta-ocean.co.jp/english/](https://www.penta-ocean.co.jp/english/) | Indexed Portal 🔍 | 日本大型海事與海洋土木承包商，具海上施工、基礎及港口工程能力。C |
| 113 | 4 | Yorigami Maritime Construction | [https://www.yorigami.co.jp/](https://www.yorigami.co.jp/) | Indexed Portal 🔍 | 海洋土木、港灣及水下工程能力。C |

> **Subcategory Subtotal / 子分類小計 (日本－海事工程):** **4 links** *(Category running count / 分類累計: 113 / 122)*

### 3.34 Japan - Subsea Inspection / 日本－水下檢測 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 114 | 1 | Nakabohtec | [https://www.nakabohtec.co.jp/](https://www.nakabohtec.co.jp/) | Indexed Portal 🔍 | 海洋、港灣及水下調查相關服務；離岸風場專案紀錄需逐案確認。C |

> **Subcategory Subtotal / 子分類小計 (日本－水下檢測):** **1 links** *(Category running count / 分類累計: 114 / 122)*

### 3.35 China - EPC & Installation / 中國－EPC (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 115 | 1 | China Offshore Oil Engineering（COOEC） | [https://www.cnoocengineering.com/](https://www.cnoocengineering.com/) | Indexed Portal 🔍 | 中國海洋石油工程企業，具海上平台 EPC、海上安裝及大型海洋工程能力；應逐案確認離岸風電專案範圍。C |
| 116 | 2 | CCCC Third Harbor Engineering | [https://www.cccc3rd.com/](https://www.cccc3rd.com/) | Indexed Portal 🔍 | 港口、海洋土木及海上工程承包商；具可轉用的海事工程能力。C |
| 117 | 3 | Sinohydro Bureau 7 | [https://www.powerchina.cn/](https://www.powerchina.cn/) | Indexed Portal 🔍 | 水利水電及大型工程體系企業；研究資料列為可能參與離岸風電安裝的工程供應商。C |

> **Subcategory Subtotal / 子分類小計 (中國－EPC):** **3 links** *(Category running count / 分類累計: 117 / 122)*

### 3.36 China - Vessel Services & Shipyards / 中國－船舶服務 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 118 | 1 | China State Shipbuilding Corporation（CSSC） | [https://www.cssc.net.cn/](https://www.cssc.net.cn/) | Indexed Portal 🔍 | 中國大型造船及海洋工程集團，旗下船廠及子公司具風電施工船、海工船及設備製造能力。C |
| 119 | 2 | COSCO Shipping Heavy Industry | [https://www.coscoshipping.com/](https://www.coscoshipping.com/) | Indexed Portal 🔍 | 船舶建造、改裝及海工設備製造能力；可列入船舶及海工供應鏈。C |
| 120 | 3 | Dalian Huarui Heavy Industry（DHHI） | [https://www.dhhi.com.cn/](https://www.dhhi.com.cn/) | Indexed Portal 🔍 | 大型重工及海工設備製造商，具風電設備及海事工程供應鏈關聯。C |
| 121 | 4 | Yantai CIMC Raffles | [https://www.cimc-raffles.com/](https://www.cimc-raffles.com/) | Indexed Portal 🔍 | 海工船舶、平台及大型海洋工程裝備製造商。C |
| 122 | 5 | ZPMC（Shanghai Zhenhua Heavy Industries） | [https://www.zpmc.com/](https://www.zpmc.com/) | Indexed Portal 🔍 | 港口機械、海工設備及大型船舶設備製造商；具風電安裝船及海工設備供應鏈關聯。C |

> **Subcategory Subtotal / 子分類小計 (中國－船舶服務):** **5 links** *(Category running count / 分類累計: 122 / 122)*

## 4. Taiwan Media & Publications / 台灣媒體刊物 — 140 links (116 unique URLs)

### 4.1 Taiwan Media - General & Agri-Environment / 台灣媒體-綜合與農漁環境 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 三立新聞網 | [https://www.setn.com/](https://www.setn.com/) | Indexed Portal 🔍 | — |
| 2 | 2 | 上下游新聞市集 | [https://www.newsmarket.com.tw/](https://www.newsmarket.com.tw/) | Indexed Portal 🔍 | 漁業、農業、地方產業及環境議題 |

> **Subcategory Subtotal / 子分類小計 (台灣媒體-綜合與農漁環境):** **2 links** *(Category running count / 分類累計: 2 / 140)*

### 4.2 Taiwan Media - Energy Press / 台灣媒體-能源 (36 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 3 | 1 | 工商時報 | [https://www.ctee.com.tw/](https://www.ctee.com.tw/) | Indexed Portal 🔍 | — |
| 4 | 2 | 中央社 CNA | [https://www.cna.com.tw/](https://www.cna.com.tw/) | Indexed Portal 🔍 | — |
| 5 | 3 | 中央社產業新聞 | [https://www.cna.com.tw/](https://www.cna.com.tw/) | Indexed Portal 🔍 | 船舶、海事工程、風場建設及企業動態 |
| 6 | 4 | 中時新聞網 | [https://www.chinatimes.com/](https://www.chinatimes.com/) | Indexed Portal 🔍 | 能源政策、產業投資及風電爭議 |
| 7 | 5 | 中華日報 | [https://www.cdns.com.tw/](https://www.cdns.com.tw/) | Direct RSS / Site ✅ | 港口、航運、地方風場及能源建設 |
| 8 | 6 | 今周刊 | [https://www.businesstoday.com.tw/](https://www.businesstoday.com.tw/) | Indexed Portal 🔍 | 能源轉型、企業投資及產業發展 |
| 9 | 7 | 公視新聞網 PTS | [https://news.pts.org.tw/](https://news.pts.org.tw/) | Direct RSS / Site ✅ | 能源政策、產業結構、環境及社會議題 |
| 10 | 8 | 天下雜誌 | [https://www.cw.com.tw/](https://www.cw.com.tw/) | Indexed Portal 🔍 | — |
| 11 | 9 | 太報 | [https://www.taisounds.com/](https://www.taisounds.com/) | Indexed Portal 🔍 | 能源政策、企業及產業新聞 |
| 12 | 10 | 台灣新生報 | [https://www.tssdnews.com.tw/](https://www.tssdnews.com.tw/) | Indexed Portal 🔍 | 航運、港口、船舶及海事產業 |
| 13 | 11 | 民視新聞網 | [https://www.ftvnews.com.tw/](https://www.ftvnews.com.tw/) | Indexed Portal 🔍 | 能源政策、地方及產業新聞 |
| 14 | 12 | 自由時報 | [https://www.ltn.com.tw/](https://www.ltn.com.tw/) | Indexed Portal 🔍 | 能源政策、環境議題、地方風場新聞 |
| 15 | 13 | 東森新聞 | [https://news.ebc.net.tw/](https://news.ebc.net.tw/) | Indexed Portal 🔍 | 能源政策、地方議題及重大風場新聞 |
| 16 | 14 | 風傳媒 | [https://www.storm.mg/](https://www.storm.mg/) | Direct RSS / Site ✅ | 能源政策、產業發展、投資及政策爭議 |
| 17 | 15 | 航港局《台灣航港新視野》 | [https://www.motcmpb.gov.tw/](https://www.motcmpb.gov.tw/) | Direct RSS / Site ✅ | 船舶、港口、離岸風電海事工程 |
| 18 | 16 | 財訊 | [https://www.wealth.com.tw/](https://www.wealth.com.tw/) | Indexed Portal 🔍 | 能源產業、企業經營、投資及產業趨勢 |
| 19 | 17 | 財經新報 | [https://finance.technews.tw/](https://finance.technews.tw/) | Indexed Portal 🔍 | — |
| 20 | 18 | 商業周刊 | [https://www.businessweekly.com.tw/](https://www.businessweekly.com.tw/) | Indexed Portal 🔍 | 能源政策、企業策略及產業趨勢 |
| 21 | 19 | 船舶暨海洋產業相關新聞（Marine Industry） | [https://www.marine.org.tw/](https://www.marine.org.tw/) | Indexed Portal 🔍 | — |
| 22 | 20 | 報導者 The Reporter | [https://www.twreporter.org/](https://www.twreporter.org/) | Direct RSS / Site ✅ | 深度調查、能源轉型、政策及社會影響 |
| 23 | 21 | 經濟日報 | [https://money.udn.com/](https://money.udn.com/) | Direct RSS / Site ✅ | 離岸風電政策、開發商、投資、融資及企業合約 |
| 24 | 22 | 鉅亨網 | [https://www.cnyes.com/](https://www.cnyes.com/) | Indexed Portal 🔍 | 上市櫃公司、能源投資、股價及財務消息 |
| 25 | 23 | 獨立評論＠天下 | [https://opinion.cw.com.tw/](https://opinion.cw.com.tw/) | Indexed Portal 🔍 | 能源政策、產業轉型及公共議題 |
| 26 | 24 | 環境資訊中心 | [https://e-info.org.tw/](https://e-info.org.tw/) | Indexed Portal 🔍 | — |
| 27 | 25 | 聯合新聞網 UDN | [https://udn.com/](https://udn.com/) | Direct RSS / Site ✅ | 能源政策、風場開發、地方議題及企業動態 |
| 28 | 26 | 鏡週刊 | [https://www.mirrormedia.mg/](https://www.mirrormedia.mg/) | Indexed Portal 🔍 | 能源產業、企業及政策調查報導 |
| 29 | 27 | CSR@天下 | [https://csr.cw.com.tw/](https://csr.cw.com.tw/) | Indexed Portal 🔍 | — |
| 30 | 28 | Energy Taiwan | [https://www.energytaiwan.com.tw/](https://www.energytaiwan.com.tw/) | Indexed Portal 🔍 | — |
| 31 | 29 | EnergyOMNI 全能源 | [https://www.energy-omni.com/](https://www.energy-omni.com/) | Direct RSS / Site ✅ | — |
| 32 | 30 | MoneyDJ 理財網 | [https://www.moneydj.com/](https://www.moneydj.com/) | Indexed Portal 🔍 | 上市櫃公司、綠能產業、投資及市場消息 |
| 33 | 31 | TechNews 科技新報 | [https://technews.tw/](https://technews.tw/) | Direct RSS / Site ✅ | — |
| 34 | 32 | TVBS 新聞網 | [https://news.tvbs.com.tw/](https://news.tvbs.com.tw/) | Indexed Portal 🔍 | 能源政策、地方議題及風場相關報導 |
| 35 | 33 | Reccessary 綠色政策 | [https://www.reccessary.com/zh-tw/news/list/green-policy](https://www.reccessary.com/zh-tw/news/list/green-policy) | Direct Feed ✅ | — |
| 36 | 34 | Reccessary 綠電採購專區 | [https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1](https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1) | Direct Feed ✅ | — |
| 37 | 35 | Reccessary 再生能源 | [https://www.reccessary.com/zh-tw/news/list/re-energy](https://www.reccessary.com/zh-tw/news/list/re-energy) | Direct Feed ✅ | — |
| 38 | 36 | ETtoday 財經 | [https://feeds.feedburner.com/ettoday/finance](https://feeds.feedburner.com/ettoday/finance) | Direct Feed ✅ | RSS 訂閱源 |

> **Subcategory Subtotal / 子分類小計 (台灣媒體-能源):** **36 links** *(Category running count / 分類累計: 38 / 140)*

### 4.3 Taiwan Media - Wind Energy Press / 台灣媒體-風能 (36 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 39 | 1 | WIND ENERGY ASIA | [https://www.windenergy-asia.com/](https://www.windenergy-asia.com/) | Indexed Portal 🔍 | — |
| 40 | 2 | WindTAIWAN | [https://www.windtaiwan.com/](https://www.windtaiwan.com/) | Direct RSS / Site ✅ | https://www.linkedin.com/company/windtaiwan/posts/?feedView=all |
| 41 | 3 | 財經新報 | [https://finance.technews.tw/](https://finance.technews.tw/) | Indexed Portal 🔍 | — |
| 42 | 4 | 商業周刊 | [https://www.businessweekly.com.tw/](https://www.businessweekly.com.tw/) | Indexed Portal 🔍 | — |
| 43 | 5 | 船舶暨海洋產業相關新聞（Marine Industry） | [https://www.marine.org.tw/](https://www.marine.org.tw/) | Indexed Portal 🔍 | — |
| 44 | 6 | 報導者 The Reporter | [https://www.twreporter.org/](https://www.twreporter.org/) | Direct RSS / Site ✅ | — |
| 45 | 7 | 壹電視新聞 | [https://www.nexttv.com.tw/](https://www.nexttv.com.tw/) | Indexed Portal 🔍 | — |
| 46 | 8 | 華視新聞網 | [https://news.cts.com.tw/](https://news.cts.com.tw/) | Indexed Portal 🔍 | — |
| 47 | 9 | 匯流新聞網 | [https://cnews.com.tw/](https://cnews.com.tw/) | Indexed Portal 🔍 | — |
| 48 | 10 | 經濟日報 | [https://money.udn.com/](https://money.udn.com/) | Direct RSS / Site ✅ | — |
| 49 | 11 | 鉅亨網 | [https://www.cnyes.com/](https://www.cnyes.com/) | Indexed Portal 🔍 | — |
| 50 | 12 | 彰化人彰化事 | [https://www.changhua.gov.tw/](https://www.changhua.gov.tw/) | Indexed Portal 🔍 | — |
| 51 | 13 | 窩窩 wuowuo | [https://wuo-wuo.com/](https://wuo-wuo.com/) | Indexed Portal 🔍 | — |
| 52 | 14 | 遠見雜誌 | [https://www.gvm.com.tw/](https://www.gvm.com.tw/) | Indexed Portal 🔍 | — |
| 53 | 15 | 獨立評論＠天下 | [https://opinion.cw.com.tw/](https://opinion.cw.com.tw/) | Indexed Portal 🔍 | — |
| 54 | 16 | 環境部環境資訊相關報導 | [https://www.moenv.gov.tw/](https://www.moenv.gov.tw/) | Indexed Portal 🔍 | — |
| 55 | 17 | 環境資訊中心 | [https://e-info.org.tw/](https://e-info.org.tw/) | Indexed Portal 🔍 | — |
| 56 | 18 | 聯合新聞網 UDN | [https://udn.com/](https://udn.com/) | Direct RSS / Site ✅ | — |
| 57 | 19 | 聯合新聞網經濟 | [https://udn.com/news/cate/2/6645](https://udn.com/news/cate/2/6645) | Direct RSS / Site ✅ | — |
| 58 | 20 | 鏡週刊 | [https://www.mirrormedia.mg/](https://www.mirrormedia.mg/) | Indexed Portal 🔍 | — |
| 59 | 21 | 鏡新聞 | [https://www.mnews.tw/](https://www.mnews.tw/) | Indexed Portal 🔍 | — |
| 60 | 22 | Anue 鉅亨能源相關新聞 | [https://news.cnyes.com/](https://news.cnyes.com/) | Indexed Portal 🔍 | — |
| 61 | 23 | CSR@天下 | [https://csr.cw.com.tw/](https://csr.cw.com.tw/) | Indexed Portal 🔍 | — |
| 62 | 24 | Energy Taiwan | [https://www.energytaiwan.com.tw/](https://www.energytaiwan.com.tw/) | Indexed Portal 🔍 | — |
| 63 | 25 | EnergyOMNI 全能源 | [https://www.energy-omni.com/](https://www.energy-omni.com/) | Direct RSS / Site ✅ | — |
| 64 | 26 | ESG遠見 | [https://esg.gvm.com.tw/](https://esg.gvm.com.tw/) | Indexed Portal 🔍 | — |
| 65 | 27 | MoneyDJ 理財網 | [https://www.moneydj.com/](https://www.moneydj.com/) | Indexed Portal 🔍 | — |
| 66 | 28 | NOWnews 今日新聞 | [https://www.nownews.com/](https://www.nownews.com/) | Indexed Portal 🔍 | — |
| 67 | 29 | Taipei Times | [https://www.taipeitimes.com/](https://www.taipeitimes.com/) | Direct RSS / Site ✅ | — |
| 68 | 30 | Taisounds 太報 | [https://www.taisounds.com/](https://www.taisounds.com/) | Indexed Portal 🔍 | — |
| 69 | 31 | Taiwan News | [https://www.taiwannews.com.tw/](https://www.taiwannews.com.tw/) | Indexed Portal 🔍 | — |
| 70 | 32 | TaiwanPlus | [https://www.taiwanplus.com/](https://www.taiwanplus.com/) | Indexed Portal 🔍 | — |
| 71 | 33 | TechNews 科技新報 | [https://technews.tw/](https://technews.tw/) | Direct RSS / Site ✅ | — |
| 72 | 34 | TVBS 新聞網 | [https://news.tvbs.com.tw/](https://news.tvbs.com.tw/) | Indexed Portal 🔍 | — |
| 73 | 35 | WIND ENERGY ASIA | [https://www.windenergy-asia.com/](https://www.windenergy-asia.com/) | Indexed Portal 🔍 | — |
| 74 | 36 | WindTAIWAN | [https://www.windtaiwan.com/](https://www.windtaiwan.com/) | Direct RSS / Site ✅ | — |

> **Subcategory Subtotal / 子分類小計 (台灣媒體-風能):** **36 links** *(Category running count / 分類累計: 74 / 140)*

### 4.4 Taiwan Publications & Trade Journals / 台灣刊物 (66 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 75 | 1 | WindTAIWAN－最新消息 | [https://windtaiwan.com/Article.aspx?cate=ARC00000](https://windtaiwan.com/Article.aspx?cate=ARC00000) | Direct Feed ✅ | 【新增-待審閱】開發商、風場與供應鏈最新消息（RSS feed Used） |
| 76 | 2 | WindTAIWAN－焦點話題 | [https://windtaiwan.com/Article.aspx?cate=ARC00001](https://windtaiwan.com/Article.aspx?cate=ARC00001) | Direct Feed ✅ | 【新增-待審閱】離岸風電專題報導（RSS feed Used） |
| 77 | 3 | WindTAIWAN－產業動態 | [https://windtaiwan.com/Article.aspx?cate=ARC00002](https://windtaiwan.com/Article.aspx?cate=ARC00002) | Direct Feed ✅ | 【新增-待審閱】供應鏈產業動態（RSS feed Used） |
| 78 | 4 | WindTAIWAN－政策解析 | [https://windtaiwan.com/Article.aspx?cate=ARC00004](https://windtaiwan.com/Article.aspx?cate=ARC00004) | Direct Feed ✅ | 【新增-待審閱】政策解析（RSS feed Used） |
| 79 | 5 | WindTAIWAN－國際趨勢 | [https://windtaiwan.com/Article.aspx?cate=ARC00005](https://windtaiwan.com/Article.aspx?cate=ARC00005) | Direct Feed ✅ | 【新增-待審閱】國際趨勢（20261130新增） |
| 80 | 6 | WindTAIWAN－專欄文章 | [https://windtaiwan.com/Article.aspx?cate=FreeLancerArticl](https://windtaiwan.com/Article.aspx?cate=FreeLancerArticl) | Direct Feed ✅ | 【新增-待審閱】專欄文章（RSS feed Used） |
| 81 | 7 | Taiwan News－Wind farm 專題 | [https://www.taiwannews.com.tw/topic/wind%20farm](https://www.taiwannews.com.tw/topic/wind%20farm) | Indexed Portal 🔍 | 【新增-待審閱】英文風場專題（RSS feed Used） |
| 82 | 8 | 風傳媒－離岸風電專區 | [https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB](https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB) | Direct Feed ✅ | 【新增-待審閱】離岸風電關鍵字專區（RSS feed Used） |
| 83 | 9 | 三立新聞網－離岸風電專區 | [https://www.setn.com/klist/243912](https://www.setn.com/klist/243912) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電專區（RSS feed Used） |
| 84 | 10 | EnergyOMNI 全能源（繁體中文） | [https://www.energy-omni.com/news/categories](https://www.energy-omni.com/news/categories) | Direct Feed ✅ | 【新增-待審閱】能源新聞分類（RSS feed Used） |
| 85 | 11 | EnergyOMNI 全能源（English） | [https://www.energy-omni.com/en/news/categories](https://www.energy-omni.com/en/news/categories) | Direct Feed ✅ | 【新增-待審閱】英文版能源新聞分類（RSS feed Used） |
| 86 | 12 | EnergyTrend 集邦新能源 | [https://www.energytrend.com.tw/](https://www.energytrend.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】太陽光電、儲能、風電價格與市場資訊（RSS feed Used） |
| 87 | 13 | 自由財經 | [https://ec.ltn.com.tw/](https://ec.ltn.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】自由時報財經頻道，綠能與電力產業報導 |
| 88 | 14 | Eiger Law－Offshore wind 專欄 | [https://eiger.law/wind-energy/](https://eiger.law/wind-energy/) | Indexed Portal 🔍 | 【新增-待審閱】律師事務所部落格：台灣離岸風場計畫地圖與法規分析 |
| 89 | 15 | Taiwan Insight（諾丁漢大學台灣研究） | [https://taiwaninsight.org/](https://taiwaninsight.org/) | Indexed Portal 🔍 | 【新增-待審閱】英文評論部落格：台灣離岸風電與氣候政策 |
| 90 | 16 | Asia Business Law Journal－Taiwan renewable energy | [https://law.asia/taiwan-renewable-energy-transition/](https://law.asia/taiwan-renewable-energy-transition/) | Indexed Portal 🔍 | 【新增-待審閱】法律評論：台灣再生能源轉型 |
| 91 | 17 | ANZ Blue Notes | [https://bluenotes.anz.com/](https://bluenotes.anz.com/) | Indexed Portal 🔍 | 【新增-待審閱】銀行研究部落格：台灣淨零與能源轉型分析 |
| 92 | 18 | 工研院 IEK 產業情報網 | [https://iek.itri.org.tw/](https://iek.itri.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】能源與綠能產業研究報告、情報平台 |
| 93 | 19 | PVinsights | [https://www.pvinsights.com/](https://www.pvinsights.com/) | Indexed Portal 🔍 | 【新增-待審閱】太陽光電價格與產業資訊平台 |
| 94 | 20 | InfoLink Consulting | [https://www.infolink-group.com/](https://www.infolink-group.com/) | Indexed Portal 🔍 | 【新增-待審閱】太陽光電與儲能價格、供需資訊平台 |
| 95 | 21 | EnergyTrend（English） | [https://www.energytrend.com/](https://www.energytrend.com/) | Indexed Portal 🔍 | 【新增-待審閱】英文版新能源價格與產業新聞 |
| 96 | 22 | BusinessNext 數位時代 | [https://www.bnext.com.tw/](https://www.bnext.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】科技與能源產業報導（RSS feed Used） |
| 97 | 23 | UAnalyze 優分析 | [https://www.uanalyze.com.tw/](https://www.uanalyze.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】產業資料與標案分析平台（RSS feed Used） |
| 98 | 24 | Focus Taiwan（中央社英文） | [https://focustaiwan.tw/](https://focustaiwan.tw/) | Indexed Portal 🔍 | 【新增-待審閱】中央社英文新聞（RSS feed Used） |
| 99 | 25 | 蕃新聞 Yam News | [https://n.yam.com/](https://n.yam.com/) | Indexed Portal 🔍 | 【新增-待審閱】新聞聚合平台（RSS feed Used） |
| 100 | 26 | TechNews 科技新報／財經新報 RSS | [https://cdn.technews.tw/feed/](https://cdn.technews.tw/feed/) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 101 | 27 | 自由時報 自由財經 RSS | [https://news.ltn.com.tw/rss/business.xml](https://news.ltn.com.tw/rss/business.xml) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 102 | 28 | 中央社 科技 RSS | [https://feeds.feedburner.com/rsscna/technology](https://feeds.feedburner.com/rsscna/technology) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 103 | 29 | 中央社 產經 RSS | [https://feeds.feedburner.com/rsscna/finance](https://feeds.feedburner.com/rsscna/finance) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 104 | 30 | 經濟日報 UDN RSS | [https://money.udn.com/rssfeed/news/1001/5591](https://money.udn.com/rssfeed/news/1001/5591) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 105 | 31 | 聯合新聞網－產經 | [https://udn.com/news/cate/2/6644](https://udn.com/news/cate/2/6644) | Direct RSS / Site ✅ | 【新增-待審閱】產經分類頁（RSS feed Used） |
| 106 | 32 | 工商時報－產業新聞 | [https://www.ctee.com.tw/industrynews](https://www.ctee.com.tw/industrynews) | Indexed Portal 🔍 | 【新增-待審閱】產業新聞分類頁（RSS feed Used） |
| 107 | 33 | 報導者 RSS | [https://www.twreporter.org/a/rss2.xml](https://www.twreporter.org/a/rss2.xml) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 108 | 34 | 公視新聞網 RSS | [https://news.pts.org.tw/xml/newsfeed.xml](https://news.pts.org.tw/xml/newsfeed.xml) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 109 | 35 | NOWnews 今日新聞－財經產業動態 | [https://www.nownews.com/cat/finance/industry/](https://www.nownews.com/cat/finance/industry/) | Indexed Portal 🔍 | 【新增-待審閱】財經產業分類頁（RSS feed Used） |
| 110 | 36 | Taipei Times RSS | [https://www.taipeitimes.com/xml/index.rss](https://www.taipeitimes.com/xml/index.rss) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 111 | 37 | ETtoday | [https://www.ettoday.net/](https://www.ettoday.net/) | Indexed Portal 🔍 | 【新增-待審閱】綜合新聞網站（財經 RSS 已收錄） |
| 112 | 38 | DIGITIMES 中文 | [https://www.digitimes.com.tw/](https://www.digitimes.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】科技與供應鏈產業媒體 |
| 113 | 39 | 新頭殼 Newtalk | [https://newtalk.tw/](https://newtalk.tw/) | Indexed Portal 🔍 | 【新增-待審閱】綜合新聞網站 |
| 114 | 40 | Yahoo 奇摩新聞 | [https://tw.news.yahoo.com/](https://tw.news.yahoo.com/) | Indexed Portal 🔍 | 【新增-待審閱】新聞聚合平台 |
| 115 | 41 | LINE TODAY 台灣 | [https://today.line.me/tw](https://today.line.me/tw) | Indexed Portal 🔍 | 【新增-待審閱】新聞聚合平台 |
| 116 | 42 | Taiwan Today（外交部） | [https://taiwantoday.tw/](https://taiwantoday.tw/) | Indexed Portal 🔍 | 【新增-待審閱】英文官方新聞，能源與產業政策 |
| 117 | 43 | 關鍵評論網 The News Lens | [https://www.thenewslens.com/](https://www.thenewslens.com/) | Indexed Portal 🔍 | 【新增-待審閱】綜合媒體，環境與能源議題 |
| 118 | 44 | 經理人月刊 | [https://www.managertoday.com.tw/](https://www.managertoday.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】管理與產業媒體 |
| 119 | 45 | EE Times Taiwan | [https://www.eettaiwan.com/](https://www.eettaiwan.com/) | Indexed Portal 🔍 | 【新增-待審閱】電子與電力科技媒體 |
| 120 | 46 | 綠色和平 Greenpeace 台灣 | [https://www.greenpeace.org/taiwan/](https://www.greenpeace.org/taiwan/) | Indexed Portal 🔍 | 【新增-待審閱】環保組織：能源轉型與離岸風電倡議 |
| 121 | 47 | 中技社研究報告 | [https://www.ctci.org.tw/](https://www.ctci.org.tw/) | Indexed Portal 🔍 | — |
| 122 | 48 | 中國土木水利工程學刊 | [https://www.ciche.org.tw/](https://www.ciche.org.tw/) | Indexed Portal 🔍 | — |
| 123 | 49 | 台經院研究出版品 | [https://www.tier.org.tw/](https://www.tier.org.tw/) | Indexed Portal 🔍 | — |
| 124 | 50 | 台灣海洋工程學會 | [https://www.tsoe.org.tw/](https://www.tsoe.org.tw/) | Indexed Portal 🔍 | — |
| 125 | 51 | 台灣能源研究基金會 | [https://www.teff.org.tw/](https://www.teff.org.tw/) | Indexed Portal 🔍 | — |
| 126 | 52 | 台灣能源期刊／能源研究相關出版品 | [https://www.energypark.org.tw/](https://www.energypark.org.tw/) | Indexed Portal 🔍 | — |
| 127 | 53 | 地工技術研究發展基金會 | [https://www.geotech.org.tw/](https://www.geotech.org.tw/) | Indexed Portal 🔍 | — |
| 128 | 54 | 成功大學學術研究成果 | [https://www.ncku.edu.tw/](https://www.ncku.edu.tw/) | Indexed Portal 🔍 | — |
| 129 | 55 | 海洋工程相關學術期刊與論文 | [https://www.airitilibrary.com/](https://www.airitilibrary.com/) | Indexed Portal 🔍 | — |
| 130 | 56 | 能源報導 | [https://energymagazine.tw/](https://energymagazine.tw/) | Indexed Portal 🔍 | — |
| 131 | 57 | 財團法人中技社 | [https://www.ctci.org.tw/](https://www.ctci.org.tw/) | Indexed Portal 🔍 | — |
| 132 | 58 | 國立成功大學 | [https://www.ncku.edu.tw/](https://www.ncku.edu.tw/) | Indexed Portal 🔍 | — |
| 133 | 59 | 國立臺灣大學工程科學及海洋工程學系 | [https://www.esoe.ntu.edu.tw/](https://www.esoe.ntu.edu.tw/) | Indexed Portal 🔍 | — |
| 134 | 60 | 國立臺灣海洋大學 | [https://www.ntou.edu.tw/](https://www.ntou.edu.tw/) | Indexed Portal 🔍 | — |
| 135 | 61 | 國家地震工程研究中心（NCREE） | [https://www.ncree.org/](https://www.ncree.org/) | Indexed Portal 🔍 | — |
| 136 | 62 | 國家實驗研究院（NARLabs） | [https://www.narlabs.org.tw/](https://www.narlabs.org.tw/) | Indexed Portal 🔍 | — |
| 137 | 63 | 臺灣大學學術研究成果 | [https://www.ntu.edu.tw/](https://www.ntu.edu.tw/) | Indexed Portal 🔍 | — |
| 138 | 64 | 臺灣海洋大學學術研究成果 | [https://www.ntou.edu.tw/](https://www.ntou.edu.tw/) | Indexed Portal 🔍 | — |
| 139 | 65 | Taiwan Business Topics（AmCham） | [https://topics.amcham.com.tw/feed/](https://topics.amcham.com.tw/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 140 | 66 | 環境資訊中心 | [https://www.e-info.org.tw/](https://www.e-info.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】環境與能源轉型專題報導；長期追蹤離岸風電、再生能源、環評、生態及能源政策。 |

> **Subcategory Subtotal / 子分類小計 (台灣刊物):** **66 links** *(Category running count / 分類累計: 140 / 140)*

## 5. Taiwan Supply Chain / 台灣供應鏈 — 358 links (304 unique URLs)

### 5.1 Taiwan Supply Chain - Solar PV / 台灣供應鏈-太陽光電 (31 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 茂迪 Motech | [https://www.motech.com.tw/](https://www.motech.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 2 | 2 | 新日光 Neo Solar Power | [https://www.neosolarpower.com/](https://www.neosolarpower.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 3 | 3 | 環球晶圓 GlobalWafers | [https://www.gwafers.com/](https://www.gwafers.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 4 | 4 | 隆基 LONGi | [https://www.longi.com/](https://www.longi.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 5 | 5 | 晶科能源 JinkoSolar | [https://www.jinkosolar.com/](https://www.jinkosolar.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 6 | 6 | 天合光能 Trina Solar | [https://www.trinasolar.com/](https://www.trinasolar.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 7 | 7 | First Solar | [https://www.firstsolar.com/](https://www.firstsolar.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 8 | 8 | Canadian Solar | [https://www.csisolar.com/](https://www.csisolar.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 9 | 9 | SolarEdge | [https://www.solaredge.com/](https://www.solaredge.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 10 | 10 | Enphase Energy | [https://enphase.com/](https://enphase.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 11 | 11 | SMA Solar | [https://www.sma.de/](https://www.sma.de/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 12 | 12 | 聚恆科技 HENGS | [https://www.hengs.com/](https://www.hengs.com/) | Indexed Portal 🔍 | 【新增】太陽光電 EPC、工程建置及維運。 |
| 13 | 13 | 聯合再生能源 URE | [https://www.urecorp.com/](https://www.urecorp.com/) | Indexed Portal 🔍 | 【新增】太陽能系統建置、開發及維運。 |
| 14 | 14 | 元晶 TSEC | [https://www.tsecpv.com/](https://www.tsecpv.com/) | Indexed Portal 🔍 | 【新增】太陽能模組及系統工程。 |
| 15 | 15 | 安集科技 | [https://www.antech.com.tw/](https://www.antech.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能模組及系統相關服務。 |
| 16 | 16 | 森崴能源 | [https://www.shinfox.com.tw/](https://www.shinfox.com.tw/) | Indexed Portal 🔍 | 【新增】再生能源工程及太陽光電開發。 |
| 17 | 17 | 泓德能源 | [https://www.hdrenewables.com/](https://www.hdrenewables.com/) | Indexed Portal 🔍 | 【新增】太陽能案場開發、工程、儲能及售電。 |
| 18 | 18 | 雲豹能源 | [https://www.jv-holding.com/](https://www.jv-holding.com/) | Indexed Portal 🔍 | 【新增】太陽能案場開發、投資及能源服務。 |
| 19 | 19 | 台汽電 | [https://www.tccg.com.tw/](https://www.tccg.com.tw/) | Indexed Portal 🔍 | 【新增】再生能源電廠投資及開發。 |
| 20 | 20 | 大亞集團 | [https://www.taya.com.tw/](https://www.taya.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能電廠投資及再生能源事業。 |
| 21 | 21 | 新晶投控 | [https://www.solartech.com.tw/](https://www.solartech.com.tw/) | Indexed Portal 🔍 | 【新增】太陽光電相關投資及系統業務。 |
| 22 | 22 | 開陽能源 | [https://www.kyec.com.tw/](https://www.kyec.com.tw/) | Indexed Portal 🔍 | 【新增】太陽光電及能源開發業務 |
| 23 | 23 | 天方能源 | [https://www.skytech.com.tw/](https://www.skytech.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能系統及能源相關業務 |
| 24 | 24 | 中租控股 | [https://www.chailease.com.tw/](https://www.chailease.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能電廠投資、融資及能源服務。 |
| 25 | 25 | 聯合再生能源 URE | [https://www.urecorp.com/](https://www.urecorp.com/) | Indexed Portal 🔍 | 【新增】台灣主要太陽能電池及模組製造商，前身包含新日光、昱晶、昇陽光電。 |
| 26 | 26 | 元晶 TSEC | [https://www.tsecpv.com/](https://www.tsecpv.com/) | Indexed Portal 🔍 | 【新增】台灣太陽能電池及模組製造商。 |
| 27 | 27 | 太極能源 TSEC Corporation | [https://www.tse.com.tw/](https://www.tse.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能電池及模組相關業者 |
| 28 | 28 | 安集科技 Anji Technology | [https://www.antech.com.tw/](https://www.antech.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能模組及光電系統相關業務。 |
| 29 | 29 | 有成精密 Ever Energy | [https://www.everenergy.com.tw/](https://www.everenergy.com.tw/) | Indexed Portal 🔍 | 【新增】太陽能模組及光電產品。 |
| 30 | 30 | 達能科技 Danen Technology | [https://www.danengroup.com/](https://www.danengroup.com/) | Indexed Portal 🔍 | 【新增】太陽能矽晶圓及電池相關業務，建議確認目前營運狀況。 |
| 31 | 31 | 大同 TATUNG | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 【新增】太陽能模組、系統整合及光電工程相關業務。 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-太陽光電):** **31 links** *(Category running count / 分類累計: 31 / 358)*

### 5.2 Taiwan Supply Chain - Subsea & Foundations / 台灣供應鏈-水下 (26 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 32 | 1 | 玉豐海洋科儀 DWTEK | [https://www.dwtek.com/](https://www.dwtek.com/) | Indexed Portal 🔍 | ROV、水下設備 |
| 33 | 2 | 全球測繪 Global Aqua Survey | [https://www.pde-offshore.com/](https://www.pde-offshore.com/) | Indexed Portal 🔍 | 海洋測量；與 PDE 網址重複，建議確認公司名稱 |
| 34 | 3 | 挪威商汐渠 Seatrench | [http://www.seatrench.com](http://www.seatrench.com) | Indexed Portal 🔍 | 水下工程 |
| 35 | 4 | 國海輝固 Fugro IOVTEC | [https://www.fugro.com/](https://www.fugro.com/) | Indexed Portal 🔍 | 海洋調查、地工、ROV |
| 36 | 5 | 龍銓集團 Dragon Geosciences | [https://www.dragon-geosciences.com/](https://www.dragon-geosciences.com/) | Indexed Portal 🔍 | 海洋測量、地球物理、地工、ROV |
| 37 | 6 | 環球測繪 PDE Offshore | [https://www.pde-offshore.com/](https://www.pde-offshore.com/) | Indexed Portal 🔍 | 海洋調查、地工、ROV、海纜埋設評估 |
| 38 | 7 | APEM Group | [https://www.apemltd.com/](https://www.apemltd.com/) | Indexed Portal 🔍 | 海洋環境調查、海洋生態及環境顧問 |
| 39 | 8 | Deep BV | [https://www.deep.nl/](https://www.deep.nl/) | Indexed Portal 🔍 | 海床調查及海洋工程相關服務 |
| 40 | 9 | Deltares | [https://www.deltares.nl/en](https://www.deltares.nl/en) | Indexed Portal 🔍 | 海洋、海床、水文及水動力研究 |
| 41 | 10 | EGS Taiwan | [https://www.egs-survey.com/](https://www.egs-survey.com/) | Indexed Portal 🔍 | 海洋測量、水下探測；網址待確認 |
| 42 | 11 | Fugro | [https://www.fugro.com/](https://www.fugro.com/) | Indexed Portal 🔍 | 海洋調查、地工、海床測繪 |
| 43 | 12 | Gardline | [https://www.gardline.com/](https://www.gardline.com/) | Indexed Portal 🔍 | 海床調查、地球物理及地質調查 |
| 44 | 13 | GEOQUIP | [https://www.geoquip-marine.com/](https://www.geoquip-marine.com/) | Indexed Portal 🔍 | 海洋地工調查 |
| 45 | 14 | GEOQUIP Marine | [https://www.geoquip-marine.com/](https://www.geoquip-marine.com/) | Indexed Portal 🔍 | 海洋地質及地球物理調查 |
| 46 | 15 | MMA Offshore | [https://www.mmaoffshore.com/](https://www.mmaoffshore.com/) | Indexed Portal 🔍 | 海洋調查、ROV、船舶支援 |
| 47 | 16 | MMA Offshore | [https://www.mmaoffshore.com/](https://www.mmaoffshore.com/) | Indexed Portal 🔍 | 海洋調查、ROV、海事工程及船舶服務 |
| 48 | 17 | Ocean Infinity | [https://oceaninfinity.com/](https://oceaninfinity.com/) | Indexed Portal 🔍 | 海洋調查、無人水下載具 |
| 49 | 18 | Ocean Infinity | [https://oceaninfinity.com/](https://oceaninfinity.com/) | Indexed Portal 🔍 | 海底調查、無人水下載具及海洋資料 |
| 50 | 19 | OEG Renewables | [https://www.oeg.group/](https://www.oeg.group/) | Indexed Portal 🔍 | 海事工程及離岸風電服務 |
| 51 | 20 | Subsea7 | [https://www.subsea7.com/](https://www.subsea7.com/) | Indexed Portal 🔍 | 水下工程、海底管線與海纜工程 |
| 52 | 21 | TechnipFMC | [https://www.technipfmc.com/](https://www.technipfmc.com/) | Indexed Portal 🔍 | 水下工程及海底設備 |
| 53 | 22 | Weatherrisk Explore | [https://www.weatherrisk.com/](https://www.weatherrisk.com/) | Indexed Portal 🔍 | 海象、氣象及環境風險服務 |
| 54 | 23 | 經濟部地質調查及礦業管理中心－地質資料整合查詢 | [https://geomap.gsmma.gov.tw/](https://geomap.gsmma.gov.tw/) | Indexed Portal 🔍 | 地質圖資及地質調查資訊，可作為海床地質與工程背景資料的參考入口。 |
| 55 | 24 | 國家海洋資料庫及共享平台 NODASS | [https://nodass.namr.gov.tw/](https://nodass.namr.gov.tw/) | Indexed Portal 🔍 | 海洋觀測、海床地形、海洋生態及海洋環境資料。 |
| 56 | 25 | 國科會海洋學門資料庫 Ocean Data Bank | [https://odb.nstc.gov.tw/](https://odb.nstc.gov.tw/) | Indexed Portal 🔍 | 海洋研究及觀測資料；建議用於海洋科學與調查研究資訊。 |
| 57 | 26 | 經濟部水利署水文資訊網 | [https://gweb.wra.gov.tw/](https://gweb.wra.gov.tw/) | Indexed Portal 🔍 | 水文、潮汐及相關水文觀測資料。 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-水下):** **26 links** *(Category running count / 分類累計: 57 / 358)*

### 5.3 Taiwan Supply Chain - Geothermal, Hydro & Ocean Energy / 台灣供應鏈-地熱水力海洋能 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 58 | 1 | Ormat Technologies（地熱） | [https://www.ormat.com/](https://www.ormat.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 59 | 2 | Fervo Energy（地熱） | [https://fervoenergy.com/](https://fervoenergy.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 60 | 3 | Voith（水力） | [https://voith.com/](https://voith.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 61 | 4 | ANDRITZ（水力） | [https://www.andritz.com/](https://www.andritz.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 62 | 5 | Eco Wave Power（波浪能） | [https://www.ecowavepower.com/](https://www.ecowavepower.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-地熱水力海洋能):** **5 links** *(Category running count / 分類累計: 62 / 358)*

### 5.4 Taiwan Supply Chain - Technical & Marine Services / 台灣供應鏈-服務 (25 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 63 | 1 | 德唯特 DWT Global | [https://www.dwtglobal.com/](https://www.dwtglobal.com/) | Indexed Portal 🔍 | 工程與技術服務 |
| 64 | 2 | ABL Group | [https://abl-group.com/](https://abl-group.com/) | Indexed Portal 🔍 | 海事顧問、工程、驗船及風險管理 |
| 65 | 3 | CWind Taiwan | [https://www.cwind.global/](https://www.cwind.global/) | Indexed Portal 🔍 | 離岸風電維運、海事支援 |
| 66 | 4 | Deutsche Windtechnik | [https://www.deutsche-windtechnik.com/](https://www.deutsche-windtechnik.com/) | Indexed Portal 🔍 | 風機維修與技術服務 |
| 67 | 5 | DNV | [https://www.dnv.com/](https://www.dnv.com/) | Indexed Portal 🔍 | 技術驗證、工程顧問、認證 |
| 68 | 6 | Eunika Underwater Engineering Services | [https://tw.linkedin.com/company/eunika?utm_source=chatgpt.com](https://tw.linkedin.com/company/eunika?utm_source=chatgpt.com) | Indexed Portal 🔍 | 水下工程、商業潛水服務 |
| 69 | 7 | FairWind | [https://www.fairwind.com/](https://www.fairwind.com/) | Indexed Portal 🔍 | 風機安裝、維修及技術人員 |
| 70 | 8 | GPP | [https://www.gppglobal.com.tw/](https://www.gppglobal.com.tw/) | Indexed Portal 🔍 | 海事及技術支援；公司網址待確認 |
| 71 | 9 | James Fisher | [https://www.james-fisher.com/](https://www.james-fisher.com/) | Indexed Portal 🔍 | 海事工程、水下及維運服務 |
| 72 | 10 | Maxlines Offshore Services | [https://www.linkedin.com/company/maxlines-offshore-services-inc/?utm_source=chatgpt.com](https://www.linkedin.com/company/maxlines-offshore-services-inc/?utm_source=chatgpt.com) | Indexed Portal 🔍 | 離岸風電維運及海事服務 |
| 73 | 11 | IOG | [https://iog-tw.com/zh-TW](https://iog-tw.com/zh-TW) | Indexed Portal 🔍 | 離岸風電維運及海事服務 |
| 74 | 12 | PEAK Wind | [https://www.peak-wind.com/](https://www.peak-wind.com/) | Indexed Portal 🔍 | 風場資產管理、技術顧問 |
| 75 | 13 | SGS Taiwan | [https://www.sgs.com/zh-tw](https://www.sgs.com/zh-tw) | Indexed Portal 🔍 | 檢驗、測試、驗證 |
| 76 | 14 | Star Energy 星能電力 | [https://www.starenergy.com.tw/](https://www.starenergy.com.tw/) | Indexed Portal 🔍 | 電力及能源工程服務 |
| 77 | 15 | Swire Renewable Energy | [https://www.swire-renewable-energy.com/](https://www.swire-renewable-energy.com/) | Indexed Portal 🔍 | 風機維修、葉片維護 |
| 78 | 16 | Taiwan Offshore Wind Farm Services | [https://www.linkedin.com/company/towsc/?utm_source=chatgpt.com](https://www.linkedin.com/company/towsc/?utm_source=chatgpt.com) | Indexed Portal 🔍 | 台灣離岸風場維運服務 |
| 79 | 17 | TÜV Rheinland | [https://www.tuv.com/](https://www.tuv.com/) | Indexed Portal 🔍 | 認證、檢驗及技術驗證 |
| 80 | 18 | Vento Energy Support | [https://www.ventoenergy.com/](https://www.ventoenergy.com/) | Indexed Portal 🔍 | 風場技術及維運支援 |
| 81 | 19 | 海洋科技產業創新專區 MTIC | [https://www.mtic.org.tw/](https://www.mtic.org.tw/) | Indexed Portal 🔍 | 海洋科技研發、離岸工程測試、海事人才培訓及國際認證課程。 |
| 82 | 20 | 海洋科技工程人才培訓及認證中心 | [https://www.mtic.org.tw/](https://www.mtic.org.tw/) | Indexed Portal 🔍 | GWO、OPITO、NI、DNV 等訓練及海事工程專業人才培育。 |
| 83 | 21 | 臺灣風能訓練股份有限公司 TIWTC | [https://www.tiwtc.com/](https://www.tiwtc.com/) | Indexed Portal 🔍 | GWO 安全訓練、技術訓練、DP 船員訓練及葉片維修。 |
| 84 | 22 | 國立高雄科技大學海事人員訓練處 | [https://www.nkust.edu.tw/](https://www.nkust.edu.tw/) | Indexed Portal 🔍 | 海事人員及離岸風電相關訓練；網站首頁可進一步查詢訓練單位資訊。 |
| 85 | 23 | 能源教育資源總中心 | [https://learnenergy.tw/](https://learnenergy.tw/) | Indexed Portal 🔍 | 能源產業教育、風電人才培訓及相關專業文章。 |
| 86 | 24 | 海碩能源 Great Sea Energy | [https://www.greatsea.com.tw/en/services](https://www.greatsea.com.tw/en/services) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電 O&M 倉儲、海事工程、船舶／港口／重吊／水下作業整合、海氣象預測及 GWO 培訓。 |
| 87 | 25 | Nautic Energy | [https://nauticenergy.co.uk/](https://nauticenergy.co.uk/) | Indexed Portal 🔍 | 【新增-待審閱】具台灣業務據點的離岸風電海事及場址管理服務商；提供 marine coordination、HSE、survey、weather forecasting 及現場支援。 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-服務):** **25 links** *(Category running count / 分類累計: 87 / 358)*

### 5.5 Taiwan Supply Chain - Financial & Market Platforms / 台灣供應鏈-金融平台 (37 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 88 | 1 | 中國信託 | [https://www.ctbcbank.com/](https://www.ctbcbank.com/) | Indexed Portal 🔍 | 企業金融及綠能融資 |
| 89 | 2 | 公開資訊觀測站 MOPS | [https://mops.twse.com.tw/](https://mops.twse.com.tw/) | Indexed Portal 🔍 | 上市櫃公司公告、財報 |
| 90 | 3 | 公開資訊觀測站重大訊息 | [https://mops.twse.com.tw/](https://mops.twse.com.tw/) | Indexed Portal 🔍 | 重大訊息及公司公告 |
| 91 | 4 | 台灣銀行 | [https://www.bot.com.tw/](https://www.bot.com.tw/) | Indexed Portal 🔍 | 專案融資及企業金融 |
| 92 | 5 | 台灣證券交易所 TWSE | [https://www.twse.com.tw/](https://www.twse.com.tw/) | Indexed Portal 🔍 | 上市公司、股價及市場資訊 |
| 93 | 6 | 玉山銀行 | [https://www.esunbank.com/](https://www.esunbank.com/) | Indexed Portal 🔍 | 企業金融及綠能融資 |
| 94 | 7 | 財報狗 | [https://statementdog.com/](https://statementdog.com/) | Indexed Portal 🔍 | 財報、營收及財務分析 |
| 95 | 8 | 國泰世華銀行 | [https://www.cathaybk.com.tw/](https://www.cathaybk.com.tw/) | Indexed Portal 🔍 | 企業金融及綠能融資 |
| 96 | 9 | 鉅亨網 | [https://www.cnyes.com/](https://www.cnyes.com/) | Indexed Portal 🔍 | 財經、股市及企業新聞 |
| 97 | 10 | 證券櫃檯買賣中心 TPEx | [https://www.tpex.org.tw/](https://www.tpex.org.tw/) | Indexed Portal 🔍 | 上櫃公司資訊 |
| 98 | 11 | Aon | [https://www.aon.com/](https://www.aon.com/) | Indexed Portal 🔍 | 工程保險、風險及保險經紀 |
| 99 | 12 | Bloomberg | [https://www.bloomberg.com/](https://www.bloomberg.com/) | Indexed Portal 🔍 | 國際企業、金融及市場資訊 |
| 100 | 13 | Bloomberg | [https://www.bloomberg.com/](https://www.bloomberg.com/) | Indexed Portal 🔍 | 國際企業、金融及能源市場 |
| 101 | 14 | BNP Paribas | [https://group.bnpparibas/en/](https://group.bnpparibas/en/) | Indexed Portal 🔍 | 國際專案融資及能源金融 |
| 102 | 15 | CMoney 理財寶 | [https://www.cmoney.tw/](https://www.cmoney.tw/) | Indexed Portal 🔍 | 股市及公司財務資訊 |
| 103 | 16 | CompaniesMarketCap | [https://companiesmarketcap.com/](https://companiesmarketcap.com/) | Indexed Portal 🔍 | 全球上市公司市值及財務資料 |
| 104 | 17 | CompaniesMarketCap | [https://companiesmarketcap.com/](https://companiesmarketcap.com/) | Indexed Portal 🔍 | 上市公司市值及財務指標 |
| 105 | 18 | Crédit Agricole CIB | [https://www.ca-cib.com/](https://www.ca-cib.com/) | Indexed Portal 🔍 | 能源專案融資及投資銀行 |
| 106 | 19 | Goodinfo! 台灣股市資訊網 | [https://goodinfo.tw/](https://goodinfo.tw/) | Indexed Portal 🔍 | 財務、股利及股價資訊 |
| 107 | 20 | KPMG Taiwan | [https://kpmg.com/tw/zh/home.html](https://kpmg.com/tw/zh/home.html) | Indexed Portal 🔍 | 財務顧問、稅務及交易諮詢 |
| 108 | 21 | LSEG | [https://www.lseg.com/](https://www.lseg.com/) | Indexed Portal 🔍 | 公司財務、交易及市場資料 |
| 109 | 22 | Marsh | [https://www.marsh.com/](https://www.marsh.com/) | Indexed Portal 🔍 | 專案保險及風險管理 |
| 110 | 23 | MoneyDJ | [https://www.moneydj.com/](https://www.moneydj.com/) | Indexed Portal 🔍 | 公司營運、產業及市場資訊 |
| 111 | 24 | MoneyDJ 理財網 | [https://www.moneydj.com/](https://www.moneydj.com/) | Indexed Portal 🔍 | 股價、產業及財經新聞 |
| 112 | 25 | S&P Global | [https://www.spglobal.com/](https://www.spglobal.com/) | Indexed Portal 🔍 | 企業、能源及產業資料 |
| 113 | 26 | S&P Global | [https://www.spglobal.com/](https://www.spglobal.com/) | Indexed Portal 🔍 | 企業、產業、能源及信用資料 |
| 114 | 27 | TEJ 台灣經濟新報 | [https://www.tejwin.com/](https://www.tejwin.com/) | Indexed Portal 🔍 | 財務資料、產業及公司資訊 |
| 115 | 28 | TradingView | [https://www.tradingview.com/](https://www.tradingview.com/) | Indexed Portal 🔍 | 股價圖表及市場資訊 |
| 116 | 29 | 金融監督管理委員會 | [https://www.fsc.gov.tw/](https://www.fsc.gov.tw/) | Indexed Portal 🔍 | 金融監理、金融機構、保險及資本市場政策。 |
| 117 | 30 | 保險事業發展中心 | [https://www.tii.org.tw/](https://www.tii.org.tw/) | Indexed Portal 🔍 | 保險市場、保險統計及產業資訊。 |
| 118 | 31 | 台灣集中保管結算所 | [https://www.tdcc.com.tw/](https://www.tdcc.com.tw/) | Indexed Portal 🔍 | 股權、股東及集保相關資訊。 |
| 119 | 32 | 公開資訊觀測站－重大訊息及財報 | [https://mops.twse.com.tw/](https://mops.twse.com.tw/) | Indexed Portal 🔍 | 你已有收錄，這裡特別列為供應鏈公司財務追蹤的主要資料來源。 |
| 120 | 33 | 中央銀行 | [https://cbc.gov.tw/](https://cbc.gov.tw/) | Indexed Portal 🔍 | — |
| 121 | 34 | 中華民國銀行商業同業公會全國聯合會 | [https://ba.org.tw/](https://ba.org.tw/) | Indexed Portal 🔍 | — |
| 122 | 35 | 中華民國產物保險商業同業公會 | [https://nlia.org.tw/](https://nlia.org.tw/) | Indexed Portal 🔍 | — |
| 123 | 36 | 臺灣金融研訓院 | [https://tabf.org.tw/](https://tabf.org.tw/) | Indexed Portal 🔍 | — |
| 124 | 37 | Yahoo 奇摩股市 | [https://tw.stock.yahoo.com/rss](https://tw.stock.yahoo.com/rss) | Direct Feed ✅ | RSS 訂閱源 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-金融平台):** **37 links** *(Category running count / 分類累計: 124 / 358)*

### 5.6 Taiwan Supply Chain - Wind Turbines & Components / 台灣供應鏈-風機 (21 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 125 | 1 | 天力離岸風電 | [https://www.tienli.com.tw/](https://www.tienli.com.tw/) | Indexed Portal 🔍 | 風機葉片 |
| 126 | 2 | CS WIND | [https://www.cswind.com/](https://www.cswind.com/) | Indexed Portal 🔍 | 風機塔架 |
| 127 | 3 | Enercon | [https://www.enercon.de/en/](https://www.enercon.de/en/) | Indexed Portal 🔍 | 風力機 |
| 128 | 4 | Envision Energy 遠景能源 | [https://www.envision-group.com/](https://www.envision-group.com/) | Indexed Portal 🔍 | 風力機及能源系統 |
| 129 | 5 | Flender | [https://www.flender.com/](https://www.flender.com/) | Indexed Portal 🔍 | 齒輪箱及傳動系統 |
| 130 | 6 | GE Vernova | [https://www.gevernova.com/](https://www.gevernova.com/) | Indexed Portal 🔍 | 風力機及能源設備 |
| 131 | 7 | Goldwind 金風科技 | [https://www.goldwind.com/](https://www.goldwind.com/) | Indexed Portal 🔍 | 風力機 |
| 132 | 8 | Gurit | [https://www.gurit.com/](https://www.gurit.com/) | Indexed Portal 🔍 | 風機複合材料 |
| 133 | 9 | KK Wind Solutions | [https://www.kkwindsolutions.com/](https://www.kkwindsolutions.com/) | Indexed Portal 🔍 | 風機電控及電力系統 |
| 134 | 10 | LM Wind Power | [https://www.lmwindpower.com/](https://www.lmwindpower.com/) | Indexed Portal 🔍 | 風機葉片 |
| 135 | 11 | Mingyang 明陽智能 | [https://www.myse.com.cn/](https://www.myse.com.cn/) | Indexed Portal 🔍 | 風力機 |
| 136 | 12 | Nordex | [https://www.nordex-online.com/](https://www.nordex-online.com/) | Indexed Portal 🔍 | 風力機 |
| 137 | 13 | SANY Renewable Energy | [https://www.sanyre.com/](https://www.sanyre.com/) | Indexed Portal 🔍 | 風力機 |
| 138 | 14 | Schaeffler | [https://www.schaeffler.com/](https://www.schaeffler.com/) | Indexed Portal 🔍 | 軸承及傳動系統 |
| 139 | 15 | Siemens Gamesa | [https://www.siemensgamesa.com/](https://www.siemensgamesa.com/) | Indexed Portal 🔍 | 離岸風機 |
| 140 | 16 | SKF | [https://www.skf.com/](https://www.skf.com/) | Indexed Portal 🔍 | 軸承及傳動系統 |
| 141 | 17 | Swancor 上緯 | [https://www.swancor.com/](https://www.swancor.com/) | Indexed Portal 🔍 | 複合材料、風機材料 |
| 142 | 18 | TPI Composites | [https://www.tpicomposites.com/](https://www.tpicomposites.com/) | Indexed Portal 🔍 | 風機葉片及複合材料 |
| 143 | 19 | Vestas | [https://www.vestas.com/](https://www.vestas.com/) | Indexed Portal 🔍 | 風力機 |
| 144 | 20 | Yeong Guan Energy 永冠能源 | [https://www.ygg.com.tw/](https://www.ygg.com.tw/) | Indexed Portal 🔍 | 風機鑄件 |
| 145 | 21 | ZF Wind Power | [https://www.zf.com/](https://www.zf.com/) | Indexed Portal 🔍 | 風機傳動系統 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-風機):** **21 links** *(Category running count / 分類累計: 145 / 358)*

### 5.7 Taiwan Supply Chain - Subsea & Power Cables / 台灣供應鏈-海纜 (21 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 146 | 1 | 士林電機 | [https://www.seec.com.tw/](https://www.seec.com.tw/) | Indexed Portal 🔍 | 電力設備、變壓器 |
| 147 | 2 | 大同公司 | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 電力及電線電纜 |
| 148 | 3 | 大亞電線電纜 | [https://www.tewc.com.tw/](https://www.tewc.com.tw/) | Indexed Portal 🔍 | 電線電纜 |
| 149 | 4 | 大東電業 | [https://www.tai-i.com.tw/](https://www.tai-i.com.tw/) | Indexed Portal 🔍 | 電線電纜 |
| 150 | 5 | 中興電工 | [https://www.chem.com.tw/](https://www.chem.com.tw/) | Indexed Portal 🔍 | 電力設備及變電工程 |
| 151 | 6 | 太平洋電線電纜 | [https://www.pewc.com.tw/](https://www.pewc.com.tw/) | Indexed Portal 🔍 | 電線電纜 |
| 152 | 7 | 台達電子 | [https://www.deltaww.com/](https://www.deltaww.com/) | Indexed Portal 🔍 | 電力電子及電源系統 |
| 153 | 8 | 台電電網韌性建設專區 | [https://www.taipower.com.tw/](https://www.taipower.com.tw/) | Indexed Portal 🔍 | 電網建設及輸配電 |
| 154 | 9 | 東元電機 | [https://www.teco.com.tw/](https://www.teco.com.tw/) | Indexed Portal 🔍 | 電機及電力設備 |
| 155 | 10 | 華城電機 | [https://www.fortune.com.tw/](https://www.fortune.com.tw/) | Indexed Portal 🔍 | 變壓器及電力設備 |
| 156 | 11 | 華新電纜系統 WECS | [https://www.walsinenergy.com/](https://www.walsinenergy.com/) | Indexed Portal 🔍 | 海底電纜 |
| 157 | 12 | 華新麗華 | [https://www.walsin.com/](https://www.walsin.com/) | Indexed Portal 🔍 | 電線電纜 |
| 158 | 13 | Hellenic Cables | [https://www.hellenic-cables.com/](https://www.hellenic-cables.com/) | Indexed Portal 🔍 | 海底電纜 |
| 159 | 14 | JDR Cable Systems | [https://www.jdrcables.com/](https://www.jdrcables.com/) | Indexed Portal 🔍 | 海底電纜及陣列電纜 |
| 160 | 15 | LS Cable & System | [https://www.lscns.com/](https://www.lscns.com/) | Indexed Portal 🔍 | 海底電纜及電力電纜 |
| 161 | 16 | Nexans | [https://www.nexans.com/](https://www.nexans.com/) | Indexed Portal 🔍 | 海底電纜 |
| 162 | 17 | NKT Submarine Cable | [https://www.nkt.com/](https://www.nkt.com/) | Indexed Portal 🔍 | 海底電纜及配件 |
| 163 | 18 | Prysmian Group | [https://www.prysmian.com/](https://www.prysmian.com/) | Indexed Portal 🔍 | 海底電纜及電力傳輸 |
| 164 | 19 | Sumitomo Electric | [https://global-sei.com/](https://global-sei.com/) | Indexed Portal 🔍 | 電力及海底電纜 |
| 165 | 20 | Tekmar Group | [https://www.tekmargroup.com/](https://www.tekmargroup.com/) | Indexed Portal 🔍 | 海纜保護系統 |
| 166 | 21 | ATE Energy International（ATE 能源） | [https://www.ateenergy.com.tw/](https://www.ateenergy.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】台灣能源與海洋工程公司；設有離岸風電海纜佈設及維運業務，並投入 OCEANUS 1 鋪纜船作業。 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-海纜):** **21 links** *(Category running count / 分類累計: 166 / 358)*

### 5.8 Taiwan Supply Chain - Project & Quality Management / 台灣供應鏈-專業管理 (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 167 | 1 | Baker McKenzie | [https://www.bakermckenzie.com/](https://www.bakermckenzie.com/) | Indexed Portal 🔍 | 法律顧問及專案合約 |
| 168 | 2 | ERM | [https://www.erm.com/](https://www.erm.com/) | Indexed Portal 🔍 | 環境、ESG、環評及許可顧問 |
| 169 | 3 | Lee and Li 理律法律事務所 | [https://www.leeandli.com/](https://www.leeandli.com/) | Indexed Portal 🔍 | 能源法規、融資及商務合約 |
| 170 | 4 | RPS | [https://www.rpsgroup.com/](https://www.rpsgroup.com/) | Indexed Portal 🔍 | 環境調查、許可及工程顧問 |
| 171 | 5 | TÜV SÜD | [https://www.tuvsud.com/](https://www.tuvsud.com/) | Indexed Portal 🔍 | 檢驗、認證及技術驗證 |
| 172 | 6 | Xodus | [https://xodusgroup.com/](https://xodusgroup.com/) | Indexed Portal 🔍 | 海洋能源、工程及技術顧問 |
| 173 | 7 | 工程產業全球化平台 | [https://www.pcc.gov.tw/](https://www.pcc.gov.tw/) | Indexed Portal 🔍 | 可從工程會網站查找工程產業及國際化相關資訊。 |
| 174 | 8 | Offshore Wind Consultants（OWC） | [https://owcltd.com/](https://owcltd.com/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電獨立工程顧問；市場研究涵蓋台灣，服務包括供應鏈研究、場址評估、電網、O&M 策略及技術評估。 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-專業管理):** **8 links** *(Category running count / 分類累計: 174 / 358)*

### 5.9 Taiwan Supply Chain - Hydrogen & Fuel Cells / 台灣供應鏈-氫能與燃料電池 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 175 | 1 | Nel Hydrogen | [https://nelhydrogen.com/](https://nelhydrogen.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 176 | 2 | ITM Power | [https://itm-power.com/](https://itm-power.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 177 | 3 | Plug Power | [https://www.plugpower.com/](https://www.plugpower.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 178 | 4 | Bloom Energy | [https://www.bloomenergy.com/](https://www.bloomenergy.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 179 | 5 | Ballard Power Systems | [https://www.ballard.com/](https://www.ballard.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 180 | 6 | Air Liquide | [https://www.airliquide.com/](https://www.airliquide.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 181 | 7 | Linde | [https://www.linde.com/](https://www.linde.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-氫能與燃料電池):** **7 links** *(Category running count / 分類累計: 181 / 358)*

### 5.10 Taiwan Supply Chain - Industry Platforms & Training / 台灣供應鏈-產業平台 (29 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 182 | 1 | 4C Offshore | [https://www.4coffshore.com/](https://www.4coffshore.com/) | Indexed Portal 🔍 | 風場、船舶、供應商及專案資料 |
| 183 | 2 | 台灣離岸風電產業協會 TOWIA | [https://www.towia.org/](https://www.towia.org/) | Indexed Portal 🔍 | 開發商會員、產業活動、政策及產業消息。 |
| 184 | 3 | 英國政府 UK Offshore Wind Supply Chain Directory | [https://www.business.gov.uk/campaign/uk-offshore-wind-supply-chain-directory/?lang=en-gb](https://www.business.gov.uk/campaign/uk-offshore-wind-supply-chain-directory/?lang=en-gb) | Indexed Portal 🔍 | 62 家活躍於亞太市場的供應商資料，含服務能力、實績、認證及聯絡資訊 |
| 185 | 4 | Asia Wind Energy Association | [https://www.asiawind.org/membership/meet-our-members/](https://www.asiawind.org/membership/meet-our-members/) | Indexed Portal 🔍 | 亞洲風能企業會員名錄，可尋找工程顧問、開發商及供應商。 |
| 186 | 5 | BCCT Taiwan Offshore Wind Supply Chain Report | [https://www.bcctaipei.com/sites/default/files/2022-03/Taiwan%20Offshore%20Wind%20Supply%20Chain%20Report%200322.pdf](https://www.bcctaipei.com/sites/default/files/2022-03/Taiwan%20Offshore%20Wind%20Supply%20Chain%20Report%200322.pdf) | Indexed Portal 🔍 | 台灣供應鏈歷史基礎名單，包含開發管理、工程、風機、船舶、金融及保險等。報告較早，適合當作公司搜尋起點。 |
| 187 | 6 | British Chamber of Commerce in Taipei | [https://www.bcctaipei.com/](https://www.bcctaipei.com/) | Indexed Portal 🔍 | 台灣離岸風電供應鏈研究報告 |
| 188 | 7 | Dutch Offshore Wind Guide | [https://english.rvo.nl/sites/default/files/2021/10/Dutch%20Offshore%20Wind%20Guide%202022.pdf](https://english.rvo.nl/sites/default/files/2021/10/Dutch%20Offshore%20Wind%20Guide%202022.pdf) | Indexed Portal 🔍 | 荷蘭離岸風電企業及服務供應商名錄，涵蓋融資、專案管理、調查及工程。 |
| 189 | 8 | Energy Taiwan | [https://www.energytaiwan.com.tw/](https://www.energytaiwan.com.tw/) | Indexed Portal 🔍 | 能源展覽及參展廠商 |
| 190 | 9 | Global Offshore Wind | [https://www.globaloffshorewind.com/](https://www.globaloffshorewind.com/) | Indexed Portal 🔍 | 國際離岸風電產業活動 |
| 191 | 10 | Global Wind Energy Council（GWEC） | [https://www.gwec.net/](https://www.gwec.net/) | Direct RSS / Site ✅ | 全球風電市場及產業資料 |
| 192 | 11 | Guide to a Floating Offshore Wind Farm | [https://asia.guidetofloatingoffshorewind.com/supply-chain/](https://asia.guidetofloatingoffshorewind.com/supply-chain/) | Indexed Portal 🔍 | 浮式風電供應鏈分類及國際供應商名錄。 |
| 193 | 12 | IACS | [https://iacs.org.uk/](https://iacs.org.uk/) | Indexed Portal 🔍 | 船級社及船舶技術規範 |
| 194 | 13 | IHO | [https://iho.int/](https://iho.int/) | Indexed Portal 🔍 | 水道測量及海洋測繪標準 |
| 195 | 14 | IMCA | [https://www.imca-int.com/](https://www.imca-int.com/) | Indexed Portal 🔍 | 海事承包商及海洋工程產業資訊 |
| 196 | 15 | OffshoreWIND.biz | [https://www.offshorewind.biz/](https://www.offshorewind.biz/) | Direct RSS / Site ✅ | 國際離岸風電新聞及企業資訊 |
| 197 | 16 | RenewableUK | [https://www.renewableuk.com/](https://www.renewableuk.com/) | Indexed Portal 🔍 | 風電產業及供應鏈資訊 |
| 198 | 17 | SEMI GESA 風能產業委員會 | [https://www.semi.org/en/communities/taiwan-committees/wind-energy-committee](https://www.semi.org/en/communities/taiwan-committees/wind-energy-committee) | Indexed Portal 🔍 | 台灣風能產業委員及企業代表名單。 |
| 199 | 18 | Taiwan International Wind Energy Conference | [https://www.taiwanwindenergy.com/](https://www.taiwanwindenergy.com/) | Indexed Portal 🔍 | 風電產業活動及參展企業 |
| 200 | 19 | WindEurope | [https://windeurope.org/](https://windeurope.org/) | Direct RSS / Site ✅ | 歐洲風電產業及企業名錄 |
| 201 | 20 | WindTAIWAN | [https://www.windtaiwan.com/](https://www.windtaiwan.com/) | Direct RSS / Site ✅ | 產業資訊及供應鏈新聞 |
| 202 | 21 | 台灣國際造船公司－投資人專區 | [https://www.csbcnet.com.tw/](https://www.csbcnet.com.tw/) | Indexed Portal 🔍 | 船舶建造、營運及財務資訊。 |
| 203 | 22 | 台灣港務公司－投資人專區及業務資訊 | [https://www.twport.com.tw/](https://www.twport.com.tw/) | Indexed Portal 🔍 | 港口投資、港埠業務及相關子公司資訊。 |
| 204 | 23 | OceanPulse 台灣離岸風電供應鏈名錄 | [https://oceanpulse.com.tw/en/suppliers.html](https://oceanpulse.com.tw/en/suppliers.html) | Indexed Portal 🔍 | 【新增-待審閱】台灣供應商名錄，按開發、施工、船舶建造、水下基礎、海事工程、O&M 等能力分類；適合發掘新公司。 |
| 205 | 24 | Westwood MarineLogix | [https://www.westwoodenergy.com/sectors/offshore-energy-services/marinelogix](https://www.westwoodenergy.com/sectors/offshore-energy-services/marinelogix) | Indexed Portal 🔍 | 【新增-待審閱】全球海事支援、服務及風電船隊情報；船舶、船東、船隊活動及利用率資料。 |
| 206 | 25 | Spinergie Vessel Intelligence | [https://www.spinergie.com/market-intelligence/vessel-intelligence](https://www.spinergie.com/market-intelligence/vessel-intelligence) | Indexed Portal 🔍 | 【新增-待審閱】船舶規格、能力、WTIV／重吊船篩選及船舶績效情報，可補足 AIS 船位平台。 |
| 207 | 26 | Sea Impact Offshore Wind Market Intelligence | [https://sea-impact.com/](https://sea-impact.com/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電物流及船舶市場情報，涵蓋安裝船、調查船及 SOV 的歷史活動與專案角色。 |
| 208 | 27 | Pelergy Wind Fleet Live | [https://pelergy.com/tools/wind-fleet](https://pelergy.com/tools/wind-fleet) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電船隊 AIS 地圖，追蹤 WTIV、HLV、CLV、SOV、CSOV、CTV、調查船及風場活動。 |
| 209 | 28 | Taiwan Trade 台灣經貿網（外貿協會 B2B） | [https://www.taiwantrade.com/](https://www.taiwantrade.com/) | Indexed Portal 🔍 | 【新增-待審閱】台灣供應商 B2B 搜尋平台 |
| 210 | 29 | 外貿協會 TAITRA | [https://www.taitra.org.tw/](https://www.taitra.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】台灣國際智慧能源週主辦單位之一 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-產業平台):** **29 links** *(Category running count / 分類累計: 210 / 358)*

### 5.11 Taiwan Supply Chain - Maritime & Vessels / 台灣供應鏈-船舶 (53 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 211 | 1 | 中信造船 | [https://www.jongshyn.com.tw/](https://www.jongshyn.com.tw/) | Indexed Portal 🔍 | 船舶建造 |
| 212 | 2 | 台船環海 CDWE | [https://www.cdwe.com.tw/](https://www.cdwe.com.tw/) | Indexed Portal 🔍 | 離岸風電海事工程 |
| 213 | 3 | 台灣國際造船 CSBC | [https://www.csbcnet.com.tw/](https://www.csbcnet.com.tw/) | Indexed Portal 🔍 | 船舶建造及修造 |
| 214 | 4 | 台灣港務公司 | [https://www.twport.com.tw/](https://www.twport.com.tw/) | Indexed Portal 🔍 | 港口及碼頭 |
| 215 | 5 | 交通部航港局 | [https://www.motcmpb.gov.tw/](https://www.motcmpb.gov.tw/) | Direct RSS / Site ✅ | 船舶管理及航政資訊 |
| 216 | 6 | 東方風能 | [https://www.dfo.com.tw/](https://www.dfo.com.tw/) | Indexed Portal 🔍 | 離岸風電船舶及海事服務 |
| 217 | 7 | 財團法人驗船中心 CR | [https://www.crclass.org/](https://www.crclass.org/) | Indexed Portal 🔍 | 船舶檢驗及船級 |
| 218 | 8 | 國際海事組織 IMO | [https://www.imo.org/](https://www.imo.org/) | Indexed Portal 🔍 | 國際海事規範 |
| 219 | 9 | 國際海洋 IOG | [https://www.iog-tw.com/](https://www.iog-tw.com/) | Indexed Portal 🔍 | 離岸風電海事服務及船隊 |
| 220 | 10 | Allseas | [https://allseas.com/](https://allseas.com/) | Indexed Portal 🔍 | 海事工程及重型運輸 |
| 221 | 11 | Allseas | [https://allseas.com/](https://allseas.com/) | Indexed Portal 🔍 | 海洋工程及海底施工 |
| 222 | 12 | Boskalis | [https://boskalis.com/](https://boskalis.com/) | Indexed Portal 🔍 | 海事工程、海纜施工 |
| 223 | 13 | Cadeler | [https://www.cadeler.com/](https://www.cadeler.com/) | Indexed Portal 🔍 | 風機安裝船 |
| 224 | 14 | Clarksons Research | [https://www.clarksons.com/](https://www.clarksons.com/) | Indexed Portal 🔍 | 船舶及航運市場資料 |
| 225 | 15 | DEME | [https://www.deme-group.com/](https://www.deme-group.com/) | Indexed Portal 🔍 | 海事工程及風場施工 |
| 226 | 16 | Equasis | [https://www.equasis.org/](https://www.equasis.org/) | Indexed Portal 🔍 | 船舶及船東資料 |
| 227 | 17 | Fred. Olsen Windcarrier | [https://www.fredolsenwindcarrier.com/](https://www.fredolsenwindcarrier.com/) | Indexed Portal 🔍 | 風機安裝船 |
| 228 | 18 | Heerema Marine Contractors | [https://www.heerema.com/](https://www.heerema.com/) | Indexed Portal 🔍 | 重型起重及海事工程 |
| 229 | 19 | Jan De Nul | [https://www.jandenul.com/](https://www.jandenul.com/) | Indexed Portal 🔍 | 海事工程、海纜及風場施工 |
| 230 | 20 | MarineTraffic | [https://www.marinetraffic.com/](https://www.marinetraffic.com/) | Indexed Portal 🔍 | 船舶動態及 AIS |
| 231 | 21 | McDermott | [https://www.mcdermott.com/](https://www.mcdermott.com/) | Indexed Portal 🔍 | 海洋工程及施工 |
| 232 | 22 | MMA Offshore | [https://www.mmaoffshore.com/](https://www.mmaoffshore.com/) | Indexed Portal 🔍 | 海事船隊、ROV及海洋調查 |
| 233 | 23 | Saipem | [https://www.saipem.com/](https://www.saipem.com/) | Indexed Portal 🔍 | 海事工程及安裝船 |
| 234 | 24 | Seaway7 | [https://www.seaway7.com/](https://www.seaway7.com/) | Indexed Portal 🔍 | 海事工程及海纜施工 |
| 235 | 25 | Ship Technology | [https://www.ship-technology.com/](https://www.ship-technology.com/) | Indexed Portal 🔍 | 船舶技術及產業新聞 |
| 236 | 26 | Splash247 | [https://splash247.com/](https://splash247.com/) | Direct RSS / Site ✅ | 航運及船舶新聞 |
| 237 | 27 | Swire Pacific Offshore | [https://www.swire.com/](https://www.swire.com/) | Indexed Portal 🔍 | 海事服務及船舶相關資訊 |
| 238 | 28 | Van Oord | [https://www.vanoord.com/](https://www.vanoord.com/) | Indexed Portal 🔍 | 海事工程及風場施工 |
| 239 | 29 | VesselFinder | [https://www.vesselfinder.com/](https://www.vesselfinder.com/) | Indexed Portal 🔍 | 船舶動態及 AIS |
| 240 | 30 | VesselsValue | [https://www.vesselsvalue.com/](https://www.vesselsvalue.com/) | Indexed Portal 🔍 | 船舶估值及船隊資料 |
| 241 | 31 | 交通部航港局 | [https://www.motcmpb.gov.tw/](https://www.motcmpb.gov.tw/) | Direct RSS / Site ✅ | 船舶管理、船員資格、外籍工作船申請、風場航道及海事管理。 |
| 242 | 32 | 交通部運輸研究所 | [https://www.iot.gov.tw/](https://www.iot.gov.tw/) | Indexed Portal 🔍 | 船舶 AIS、船舶交通流量、彰化風場航道及海事安全研究。 |
| 243 | 33 | 國家海洋資料庫及共享平台－GIS | [https://nodass.namr.gov.tw/gis/](https://nodass.namr.gov.tw/gis/) | Indexed Portal 🔍 | 可查詢船舶分布、船舶類型、海流、波浪、潮汐及海洋觀測資料。 |
| 244 | 34 | 財政部關務署－船舶資料查詢 | [https://portal.sw.nat.gov.tw/APGQ/GB339](https://portal.sw.nat.gov.tw/APGQ/GB339) | Indexed Portal 🔍 | 可依船名、船舶呼號及船公司代碼查詢船舶資料。 |
| 245 | 35 | 內政部多維度海域資訊服務平台 | [https://ocean.moi.gov.tw/](https://ocean.moi.gov.tw/) | Indexed Portal 🔍 | 海域空間資訊及海域圖資。 |
| 246 | 36 | 台灣電子航行圖中心 | [https://ocean.moi.gov.tw/TENCC/](https://ocean.moi.gov.tw/TENCC/) | Indexed Portal 🔍 | 官方電子航行圖、海域測繪及航行安全資訊。 |
| 247 | 37 | 大三商航運 Ta San Shang Marine | [https://www.tasanshang.com/](https://www.tasanshang.com/) | Indexed Portal 🔍 | 【新增-待審閱】台灣大統海運與商船三井合資；營運 SOV，並投入 CSOV，支援台灣離岸風場建置及運維。 |
| 248 | 38 | 風盛航運 Prosperous Wind Shipping | [https://www.prosperouswind.com/](https://www.prosperouswind.com/) | Indexed Portal 🔍 | 【新增-待審閱】台灣 CTV 船東／營運商；提供人員與貨物轉運、ROV、潛水支援、海床調查、海纜警戒及待命船服務。 |
| 249 | 39 | U-Ming Marine Offshore（裕民海運海事服務） | [https://www.umo.com.tw/en/home/index.aspx](https://www.umo.com.tw/en/home/index.aspx) | Indexed Portal 🔍 | 【新增-待審閱】裕民海運與 World Marine Offshore 合資；營運 CTV，支援人員／貨物運輸、調查、ROV、救援待命及警戒任務。 |
| 250 | 40 | 屹海風電 Yi Hai Offshore Technology | [https://www.yihaioffshore.com/en/](https://www.yihaioffshore.com/en/) | Indexed Portal 🔍 | 【新增-待審閱】台灣船東／船舶營運商；服務包括 WTIV 與多用途支援船，涵蓋施工、安裝及 O&M。 |
| 251 | 41 | Damen Shipyards Group | [https://www.damen.com/](https://www.damen.com/) | Indexed Portal 🔍 | 【新增-待審閱】船舶設計建造商；已交付 TSS Cruiser CSOV 給大三商航運，直接連結台灣離岸風電船隊。 |
| 252 | 42 | ESVAGT | [https://esvagt.com/](https://esvagt.com/) | Indexed Portal 🔍 | 【新增-待審閱】國際 SOV、風場服務船、緊急應變救援船及船員轉運船營運商；可追蹤船隊及新船。 |
| 253 | 43 | North Star | [https://www.north-star.co.uk/](https://www.north-star.co.uk/) | Indexed Portal 🔍 | 【新增-待審閱】英國海上能源支援船營運商；提供 offshore wind support、ERRV 及多用途支援船。 |
| 254 | 44 | PKR Offshore（嘉時航運） | [https://www.pkroffshore.com/](https://www.pkroffshore.com/) | Indexed Portal 🔍 | 【新增-待審閱】台灣離岸風電船東／船隊營運商；提供 AHT、AHTS、CTV、CSOV 等船舶，服務開發、施工、試運轉及 O&M。 |
| 255 | 45 | Njord Offshore | [https://njordoffshore.com/](https://njordoffshore.com/) | Indexed Portal 🔍 | 【新增-待審閱】CTV 船隊營運及管理商；官方船隊頁列有台灣船隊與 Ventus 系列船舶，可追蹤台灣 CTV 船隊、船員及租船動態。 |
| 256 | 46 | PSA Marine | [https://www.psamarine.com/](https://www.psamarine.com/) | Indexed Portal 🔍 | 【新增-待審閱】新加坡海事服務及船舶營運商；與台灣大同海運成立 Ventus Marine 合資公司，投入台灣離岸風電 CTV／SATV 服務。 |
| 257 | 47 | Synergy Marine Group | [https://www.synergymarinegroup.com/](https://www.synergymarinegroup.com/) | Indexed Portal 🔍 | 【新增-待審閱】船舶技術管理、船員管理及海事服務商；為 ATE Energy 的 OCEANUS 1 鋪纜船提供船舶管理，與台灣海纜工程有直接連結。 |
| 258 | 48 | VARD | [https://www.vard.com/](https://www.vard.com/) | Indexed Portal 🔍 | 【新增-待審閱】專業船舶設計與建造商；承接台灣東方風能 DFO 新一代 CSOV 設計建造合約，亦建造多型離岸風電支援船。 |
| 259 | 49 | Ulstein Group | [https://ulstein.com/](https://ulstein.com/) | Indexed Portal 🔍 | 【新增-待審閱】專業船舶設計、造船及海事技術公司；提供 SOV／CSOV／W2W 船型設計，適合追蹤新船設計、船東訂單及交付。 |
| 260 | 50 | Strategic Marine | [https://www.strategicmarine.com/](https://www.strategicmarine.com/) | Indexed Portal 🔍 | 【新增-待審閱】鋁合金船舶建造商；曾交付 CTV 給台灣離岸風電客戶及 Ventus Marine，適合追蹤 CTV 新造船、船東及船廠訂單。 |
| 261 | 51 | 交通部航港局－離岸風場航行安全 RSS | [https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094](https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 262 | 52 | 交通部航港局－礙航公告 RSS | [https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483](https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 263 | 53 | 臺灣港務公司－臺中港離岸風電專區 | [https://tc.twport.com.tw/theme/Articles?a=851](https://tc.twport.com.tw/theme/Articles?a=851) | Indexed Portal 🔍 | 【新增-待審閱】臺中港離岸風電相關公告（RSS feed Used） |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-船舶):** **53 links** *(Category running count / 分類累計: 263 / 358)*

### 5.12 Taiwan Supply Chain - Steel & Offshore Structures / 台灣供應鏈-結構 (19 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 264 | 1 | 中鋼 | [https://www.csc.com.tw/](https://www.csc.com.tw/) | Indexed Portal 🔍 | 鋼材及材料 |
| 265 | 2 | 中鋼機械 | [https://www.csmc.com.tw/](https://www.csmc.com.tw/) | Indexed Portal 🔍 | 重型機械及鋼構 |
| 266 | 3 | 世紀風電 | [https://www.centurywind.com.tw/](https://www.centurywind.com.tw/) | Indexed Portal 🔍 | 水下基礎及鋼構 |
| 267 | 4 | 世紀鋼 | [https://www.century.com.tw/](https://www.century.com.tw/) | Indexed Portal 🔍 | 鋼構及離岸風電基礎 |
| 268 | 5 | 台朔重工 | [https://www.fhi.com.tw/](https://www.fhi.com.tw/) | Indexed Portal 🔍 | 重型鋼構及設備製造 |
| 269 | 6 | 台灣鋼鐵 | [https://www.taiwansteel.com.tw/](https://www.taiwansteel.com.tw/) | Indexed Portal 🔍 | 鋼鐵材料 |
| 270 | 7 | 泰興工程 | [https://www.pecl.com.tw/](https://www.pecl.com.tw/) | Indexed Portal 🔍 | 鋼構及基礎製造；官方網址待確認 |
| 271 | 8 | 興達海洋 | [https://www.sdms.com.tw/](https://www.sdms.com.tw/) | Indexed Portal 🔍 | 水下基礎及鋼構；官方網址待確認 |
| 272 | 9 | 龍德造船 | [https://www.lungteh.com/](https://www.lungteh.com/) | Indexed Portal 🔍 | 船舶及鋼構製造 |
| 273 | 10 | Bladt Industries | [https://www.bladt.dk/](https://www.bladt.dk/) | Indexed Portal 🔍 | 離岸風電基礎及變電站鋼構 |
| 274 | 11 | CS Wind | [https://www.cswind.com/](https://www.cswind.com/) | Indexed Portal 🔍 | 塔架及大型鋼構 |
| 275 | 12 | EEW Group | [https://www.eew-group.com/](https://www.eew-group.com/) | Indexed Portal 🔍 | 單樁及大型鋼管 |
| 276 | 13 | IWE | [https://www.iwegroup.com.tw/](https://www.iwegroup.com.tw/) | Indexed Portal 🔍 | 水下基礎製造；公司及網址待確認 |
| 277 | 14 | Sif Group | [https://sif-group.com/](https://sif-group.com/) | Indexed Portal 🔍 | 單樁及水下基礎 |
| 278 | 15 | Smulders | [https://www.smulders.com/](https://www.smulders.com/) | Indexed Portal 🔍 | 水下基礎及海上變電站鋼構 |
| 279 | 16 | Tai-Shing Engineering | [https://www.ts-ec.com/](https://www.ts-ec.com/) | Indexed Portal 🔍 | 鋼構及水下基礎製造；官方網址待確認 |
| 280 | 17 | Welcon | [https://www.welcon.dk/](https://www.welcon.dk/) | Indexed Portal 🔍 | 風機塔架及鋼構 |
| 281 | 18 | 金屬工業研究發展中心 MIRDC | [https://www.mirdc.org.tw/](https://www.mirdc.org.tw/) | Indexed Portal 🔍 | 金屬材料、製造技術、加工、檢測及離岸風電產業技術發展。 |
| 282 | 19 | 世紀能源／世紀離岸風電 Century Wind Power | [https://www.cwptw.com/](https://www.cwptw.com/) | Indexed Portal 🔍 | 【新增-待審閱】風力塔架／離岸風電供應商（RSS feed Used） |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-結構):** **19 links** *(Category running count / 分類累計: 282 / 358)*

### 5.13 Taiwan Supply Chain - Electrical Equipment & Substations / 台灣供應鏈-電力設備 (35 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 283 | 1 | 大同公司 | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 電力設備 |
| 284 | 2 | 大同電線電纜 | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 電線電纜 |
| 285 | 3 | 大東電業 | [https://www.tai-i.com.tw/](https://www.tai-i.com.tw/) | Indexed Portal 🔍 | 電線電纜 |
| 286 | 4 | 太平洋電線電纜 | [https://www.pewc.com.tw/](https://www.pewc.com.tw/) | Indexed Portal 🔍 | 電線電纜 |
| 287 | 5 | 台達電 | [https://www.deltaww.com/](https://www.deltaww.com/) | Indexed Portal 🔍 | 電力電子及電源系統 |
| 288 | 6 | 台灣世曦工程顧問 | [https://www.ceci.com.tw/](https://www.ceci.com.tw/) | Indexed Portal 🔍 | 工程顧問 |
| 289 | 7 | 光宇工程顧問 | [https://www.kunitech.com.tw/](https://www.kunitech.com.tw/) | Indexed Portal 🔍 | 工程顧問；官方網址待確認 |
| 290 | 8 | 亞力電機 | [https://www.allis.com.tw/](https://www.allis.com.tw/) | Indexed Portal 🔍 | 電力設備 |
| 291 | 9 | 東芝能源系統 | [https://www.global.toshiba/ww/products-solutions/energy.html](https://www.global.toshiba/ww/products-solutions/energy.html) | Indexed Portal 🔍 | 電力系統及變電設備 |
| 292 | 10 | 施耐德電機 | [https://www.se.com/](https://www.se.com/) | Indexed Portal 🔍 | 電力管理及自動化 |
| 293 | 11 | 星能電力 | [https://www.starenergy.com.tw/](https://www.starenergy.com.tw/) | Indexed Portal 🔍 | 電力工程 |
| 294 | 12 | 富士電機 | [https://www.fujielectric.com/](https://www.fujielectric.com/) | Indexed Portal 🔍 | 電力設備 |
| 295 | 13 | 華新電纜系統 | [https://www.walsinenergy.com/](https://www.walsinenergy.com/) | Indexed Portal 🔍 | 海底電纜 |
| 296 | 14 | 潤弘精密工程 | [https://www.ruentex.com.tw/](https://www.ruentex.com.tw/) | Indexed Portal 🔍 | 工程承包 |
| 297 | 15 | ABB | [https://global.abb/](https://global.abb/) | Indexed Portal 🔍 | 電力設備及自動化 |
| 298 | 16 | CG Power | [https://www.cgglobal.com/](https://www.cgglobal.com/) | Indexed Portal 🔍 | 變壓器及電力設備 |
| 299 | 17 | COWI | [https://www.cowi.com/](https://www.cowi.com/) | Indexed Portal 🔍 | 海事及電力工程顧問 |
| 300 | 18 | CTCI 中鼎工程 | [https://www.ctci.com/](https://www.ctci.com/) | Indexed Portal 🔍 | EPC及工程承包 |
| 301 | 19 | CTCI Machinery | [https://www.ctci.com/](https://www.ctci.com/) | Indexed Portal 🔍 | 機械及工程設備 |
| 302 | 20 | Eaton | [https://www.eaton.com/](https://www.eaton.com/) | Indexed Portal 🔍 | 電力管理設備 |
| 303 | 21 | HD Hyundai Electric | [https://www.hyundai-electric.com/](https://www.hyundai-electric.com/) | Indexed Portal 🔍 | 變壓器及電力設備 |
| 304 | 22 | Hitachi Energy | [https://www.hitachienergy.com/](https://www.hitachienergy.com/) | Indexed Portal 🔍 | 電網及電力設備 |
| 305 | 23 | Hitachi Industrial Equipment Systems | [https://www.hitachi-ies.com/](https://www.hitachi-ies.com/) | Indexed Portal 🔍 | 工業及電力設備 |
| 306 | 24 | K2 Management | [https://www.k2management.com/](https://www.k2management.com/) | Indexed Portal 🔍 | 風場工程及專案顧問 |
| 307 | 25 | LS Electric | [https://www.ls-electric.com/](https://www.ls-electric.com/) | Indexed Portal 🔍 | 電力設備及自動化 |
| 308 | 26 | Marketech International 朋億 | [https://www.marketech.com.tw/](https://www.marketech.com.tw/) | Indexed Portal 🔍 | 工程及設備整合 |
| 309 | 27 | Mitsubishi Electric | [https://www.mitsubishielectric.com/](https://www.mitsubishielectric.com/) | Indexed Portal 🔍 | 電力設備及控制系統 |
| 310 | 28 | NIRAS | [https://www.niras.com/](https://www.niras.com/) | Indexed Portal 🔍 | 工程顧問及專案管理 |
| 311 | 29 | NKT | [https://www.nkt.com/](https://www.nkt.com/) | Indexed Portal 🔍 | 電纜 |
| 312 | 30 | Ramboll | [https://www.ramboll.com/](https://www.ramboll.com/) | Indexed Portal 🔍 | 能源及工程顧問 |
| 313 | 31 | RSEA 榮工工程 | [https://www.rsea.com.tw/](https://www.rsea.com.tw/) | Indexed Portal 🔍 | 工程承包 |
| 314 | 32 | SGB-SMIT Group | [https://www.sgb-smit.com/](https://www.sgb-smit.com/) | Indexed Portal 🔍 | 電力變壓器 |
| 315 | 33 | Siemens Energy | [https://www.siemens-energy.com/](https://www.siemens-energy.com/) | Indexed Portal 🔍 | 電力系統及變電站 |
| 316 | 34 | SinoTech Engineering Consultants 中興工程 | [https://www.sinotech.com.tw/](https://www.sinotech.com.tw/) | Indexed Portal 🔍 | 工程顧問 |
| 317 | 35 | T.Y. Lin International | [https://www.tylin.com/](https://www.tylin.com/) | Indexed Portal 🔍 | 工程設計及顧問 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-電力設備):** **35 links** *(Category running count / 分類累計: 317 / 358)*

### 5.14 Taiwan Supply Chain - Energy Storage / 台灣供應鏈-儲能 (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 318 | 1 | 新普 Simplo Technology | [https://www.simplo.com.tw/](https://www.simplo.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 319 | 2 | 台塑集團 Formosa Plastics Group | [https://www.fpg.com.tw/](https://www.fpg.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 320 | 3 | Fluence Energy | [https://fluenceenergy.com/](https://fluenceenergy.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 321 | 4 | Wärtsilä | [https://www.wartsila.com/](https://www.wartsila.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 322 | 5 | 陽光電源 Sungrow | [https://www.sungrowpower.com/](https://www.sungrowpower.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 323 | 6 | 寧德時代 CATL | [https://www.catl.com/](https://www.catl.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 324 | 7 | LG Energy Solution | [https://www.lgensol.com/](https://www.lgensol.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 325 | 8 | Samsung SDI | [https://www.samsungsdi.com/](https://www.samsungsdi.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-儲能):** **8 links** *(Category running count / 分類累計: 325 / 358)*

### 5.15 Taiwan Supply Chain - EPC & Engineering Contractors / 台灣供應鏈-EPC (33 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 326 | 1 | 中興工程 | [https://www.sinotech.com.tw/](https://www.sinotech.com.tw/) | Indexed Portal 🔍 | 工程顧問及設計 |
| 327 | 2 | 台船環海 CDWE | [https://www.cdwe.com.tw/](https://www.cdwe.com.tw/) | Indexed Portal 🔍 | 海事施工及安裝 |
| 328 | 3 | 台灣世曦工程顧問 | [https://www.ceci.com.tw/](https://www.ceci.com.tw/) | Indexed Portal 🔍 | 工程設計及專案管理 |
| 329 | 4 | 宏華營造 | [https://www.hung-hua.com.tw/](https://www.hung-hua.com.tw/) | Indexed Portal 🔍 | 海事及營造工程 |
| 330 | 5 | 東方風能 | [https://www.dfo.com.tw/](https://www.dfo.com.tw/) | Indexed Portal 🔍 | 海事工程及船舶服務 |
| 331 | 6 | 國際海洋 IOG | [https://www.iog-tw.com/](https://www.iog-tw.com/) | Indexed Portal 🔍 | 海事工程及風場服務 |
| 332 | 7 | Allseas | [https://allseas.com/](https://allseas.com/) | Indexed Portal 🔍 | 海事工程及安裝 |
| 333 | 8 | Arup | [https://www.arup.com/](https://www.arup.com/) | Indexed Portal 🔍 | 工程設計、基礎設施及顧問服務 |
| 334 | 9 | Boskalis | [https://boskalis.com/](https://boskalis.com/) | Indexed Portal 🔍 | 海事工程、海纜安裝 |
| 335 | 10 | Cadeler | [https://www.cadeler.com/](https://www.cadeler.com/) | Indexed Portal 🔍 | 風機安裝 |
| 336 | 11 | COWI | [https://www.cowi.com/](https://www.cowi.com/) | Indexed Portal 🔍 | 水下基礎、海事及工程設計 |
| 337 | 12 | CTCI 中鼎工程 | [https://www.ctci.com/](https://www.ctci.com/) | Indexed Portal 🔍 | EPC及能源工程 |
| 338 | 13 | DEME | [https://www.deme-group.com/](https://www.deme-group.com/) | Indexed Portal 🔍 | 海事施工、海纜安裝 |
| 339 | 14 | Fred. Olsen Windcarrier | [https://www.fredolsenwindcarrier.com/](https://www.fredolsenwindcarrier.com/) | Indexed Portal 🔍 | 風機安裝 |
| 340 | 15 | Heerema Marine Contractors | [https://www.heerema.com/](https://www.heerema.com/) | Indexed Portal 🔍 | 重型吊裝及海事工程 |
| 341 | 16 | High Tien Offshore | [https://www.htoffshore.com/](https://www.htoffshore.com/) | Indexed Portal 🔍 | 海事工程 |
| 342 | 17 | Jan De Nul | [https://www.jandenul.com/](https://www.jandenul.com/) | Indexed Portal 🔍 | 海事施工及安裝 |
| 343 | 18 | Jumbo Offshore | [https://www.jumbomaritime.nl/](https://www.jumbomaritime.nl/) | Indexed Portal 🔍 | 重型海事運輸及安裝 |
| 344 | 19 | K2 Management | [https://www.k2management.com/](https://www.k2management.com/) | Indexed Portal 🔍 | 風場開發、工程管理、採購及維運顧問 |
| 345 | 20 | McDermott | [https://www.mcdermott.com/](https://www.mcdermott.com/) | Indexed Portal 🔍 | 海洋工程及EPC |
| 346 | 21 | Mott MacDonald | [https://www.mottmac.com/](https://www.mottmac.com/) | Indexed Portal 🔍 | 工程顧問、專案管理及技術服務 |
| 347 | 22 | NIRAS | [https://www.niras.com/](https://www.niras.com/) | Indexed Portal 🔍 | 工程設計、環境及專案管理 |
| 348 | 23 | PTSC M&C | [https://www.ptsc.com.vn/](https://www.ptsc.com.vn/) | Indexed Portal 🔍 | 海上工程及鋼構 |
| 349 | 24 | Ramboll | [https://www.ramboll.com/](https://www.ramboll.com/) | Indexed Portal 🔍 | 離岸風電工程設計及專案顧問 |
| 350 | 25 | Saipem | [https://www.saipem.com/](https://www.saipem.com/) | Indexed Portal 🔍 | 海事及能源工程 |
| 351 | 26 | Sapura Energy | [https://www.sapuraenergy.com/](https://www.sapuraenergy.com/) | Indexed Portal 🔍 | 海事工程及能源工程 |
| 352 | 27 | Seaway7 | [https://www.seaway7.com/](https://www.seaway7.com/) | Indexed Portal 🔍 | 海底電纜及風場施工 |
| 353 | 28 | Semco Maritime | [https://www.semcomaritime.com/](https://www.semcomaritime.com/) | Indexed Portal 🔍 | 海上變電站及能源工程 |
| 354 | 29 | Subsea7 | [https://www.subsea7.com/](https://www.subsea7.com/) | Indexed Portal 🔍 | 水下工程 |
| 355 | 30 | TechnipFMC | [https://www.technipfmc.com/](https://www.technipfmc.com/) | Indexed Portal 🔍 | 海底工程及設備 |
| 356 | 31 | Turner & Townsend | [https://www.turnerandtownsend.com/](https://www.turnerandtownsend.com/) | Indexed Portal 🔍 | 成本管理、工程管理及專案交付 |
| 357 | 32 | Van Oord | [https://www.vanoord.com/](https://www.vanoord.com/) | Indexed Portal 🔍 | 海事工程及安裝 |
| 358 | 33 | Wood Thilsted | [https://woodthilsted.com/](https://woodthilsted.com/) | Indexed Portal 🔍 | 離岸風電水下基礎及結構工程設計 |

> **Subcategory Subtotal / 子分類小計 (台灣供應鏈-EPC):** **33 links** *(Category running count / 分類累計: 358 / 358)*

## 6. Taiwan Associations, Government & Think Tanks / 台灣協會政府智庫 — 69 links (60 unique URLs)

### 6.1 Taiwan Renewable Energy Associations / 台灣再生能源協會 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 台灣智慧電網產業協會 | [https://www.smartgrid.org.tw/](https://www.smartgrid.org.tw/) | Indexed Portal 🔍 | — |
| 2 | 2 | 台灣太陽光電產業協會 TPVIA | [https://www.tpvia.org.tw/](https://www.tpvia.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】太陽光電產業協會（網址請確認） |

> **Subcategory Subtotal / 子分類小計 (台灣再生能源協會):** **2 links** *(Category running count / 分類累計: 2 / 69)*

### 6.2 Taiwan Government Agencies / 台灣政府單位 (33 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 3 | 1 | 台灣港埠協會 | [https://www.twport.com.tw/](https://www.twport.com.tw/) | Indexed Portal 🔍 | — |
| 4 | 2 | 海洋委員會海洋保育署 - 離岸風電環境監測 | [https://www.oca.gov.tw/ch/home.jsp?id=517&parentpath=0,295,505](https://www.oca.gov.tw/ch/home.jsp?id=517&parentpath=0,295,505) | Indexed Portal 🔍 | — |
| 5 | 3 | 經濟部能源署 | [https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1](https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1) | Direct Feed ✅ | — |
| 6 | 4 | 經濟部標準檢驗局 (BSMI) | [https://www.bsmi.gov.tw/wSite/mp?mp=1](https://www.bsmi.gov.tw/wSite/mp?mp=1) | Indexed Portal 🔍 | — |
| 7 | 5 | 環境部- EIA System (環境部環評書件查詢系統) | [https://eiadoc.moenv.gov.tw/eiaweb/](https://eiadoc.moenv.gov.tw/eiaweb/) | Indexed Portal 🔍 | — |
| 8 | 6 | 離岸風電地質與環境感知系統 (地礦中心) | [https://windpower.geologycloud.tw/](https://windpower.geologycloud.tw/) | Indexed Portal 🔍 | — |
| 9 | 7 | 風力發電單一服務窗口（經濟部能源署） | [https://ea01.moeaea.gov.tw/d0107/News](https://ea01.moeaea.gov.tw/d0107/News) | Direct Feed ✅ | — |
| 10 | 8 | 政府資料開放平臺－再生能源發電量資料集 | [https://data.gov.tw/dataset/163720](https://data.gov.tw/dataset/163720) | Indexed Portal 🔍 | — |
| 11 | 9 | 政府資料開放平臺－每月電力供需資料集 | [https://data.gov.tw/dataset/112650](https://data.gov.tw/dataset/112650) | Indexed Portal 🔍 | — |
| 12 | 10 | 經濟部綠能科技產業推動中心 | [https://service.moea.gov.tw/EE514/tw/geipc](https://service.moea.gov.tw/EE514/tw/geipc) | Indexed Portal 🔍 | — |
| 13 | 11 | 經濟部能源署－公布欄 RSS | [https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3](https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |
| 14 | 12 | 經濟部能源署－新聞稿列表 | [https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41](https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41) | Direct Feed ✅ | 【新增-待審閱】新聞稿列表（RSS feed Used） |
| 15 | 13 | 經濟部 | [https://www.moea.gov.tw/](https://www.moea.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 16 | 14 | 國家發展委員會 | [https://www.ndc.gov.tw/](https://www.ndc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 17 | 15 | 海洋委員會 | [https://www.oac.gov.tw/](https://www.oac.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 18 | 16 | 農業部 | [https://www.moa.gov.tw/](https://www.moa.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 19 | 17 | 中央氣象署 | [https://www.cwa.gov.tw/](https://www.cwa.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 20 | 18 | 國家科學及技術委員會 | [https://www.nstc.gov.tw/](https://www.nstc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 21 | 19 | 交通部 | [https://www.motc.gov.tw/](https://www.motc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 22 | 20 | 經濟部水利署 | [https://www.wra.gov.tw/](https://www.wra.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 23 | 21 | 內政部 | [https://www.moi.gov.tw/](https://www.moi.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 24 | 22 | 金融監督管理委員會銀行局 | [https://www.banking.gov.tw/](https://www.banking.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 25 | 23 | 公平交易委員會 | [https://www.ftc.gov.tw/](https://www.ftc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 26 | 24 | 環境部 環評書件查詢系統 | [https://eiadoc.moenv.gov.tw/eiaweb/](https://eiadoc.moenv.gov.tw/eiaweb/) | Indexed Portal 🔍 | 【新增-待審閱】環評書件、審查結論、環差（已見於：台灣協會/政府/智庫、RSS feed Used、2026/11/30新增） |
| 27 | 25 | 環評開發論壇 | [https://eiadoc.moenv.gov.tw/eiaforum](https://eiadoc.moenv.gov.tw/eiaforum) | Indexed Portal 🔍 | 【新增-待審閱】環評審查會議與開發案討論（已見於：台灣協會/政府/智庫、RSS feed Used、2026/11/30新增） |
| 28 | 26 | 海洋委員會海洋保育署 | [https://www.oca.gov.tw/](https://www.oca.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鯨豚、海洋生態保育及離岸風電環境監測（已見於：台灣協會/政府/智庫、RSS feed Used） |
| 29 | 27 | 農業部漁業署 | [https://www.fa.gov.tw/](https://www.fa.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】漁業補償、作業漁場與風場漁業協調（已見於：台灣協會/政府/智庫、RSS feed Used、2026/11/30新增） |
| 30 | 28 | 國家海洋研究院 | [https://www.namr.gov.tw/](https://www.namr.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海洋研究、海洋空間資料（已見於：台灣供應鏈、台灣協會/政府/智庫、RSS feed Used） |
| 31 | 29 | 國家海洋資料庫及共享平台 NODASS | [https://nodass.namr.gov.tw/](https://nodass.namr.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海洋觀測、生態及環境資料（已見於：台灣供應鏈、台灣協會/政府/智庫、RSS feed Used） |
| 32 | 30 | 環境部環境資料開放平台 | [https://env.moenv.gov.tw/](https://env.moenv.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】環境監測資料（已見於：台灣協會/政府/智庫） |
| 33 | 31 | 中央氣象署 | [https://www.cwa.gov.tw/](https://www.cwa.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海象、氣象及颱風資料（已見於：台灣協會/政府/智庫） |
| 34 | 32 | 中央研究院生物多樣性研究中心 | [https://www.biodiv.sinica.edu.tw/](https://www.biodiv.sinica.edu.tw/) | Indexed Portal 🔍 | 【新增-待審閱】生物多樣性與生態研究（網址請確認） |
| 35 | 33 | 台灣生物多樣性資訊機構 TaiBIF | [https://portal.taibif.tw/](https://portal.taibif.tw/) | Indexed Portal 🔍 | 【新增-待審閱】物種分布與生物多樣性資料（網址請確認） |

> **Subcategory Subtotal / 子分類小計 (台灣政府單位):** **33 links** *(Category running count / 分類累計: 35 / 69)*

### 6.3 Taiwan Maritime Engineering Associations / 台灣海事工程協會 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 36 | 1 | 國際水文組織 IHO | [https://iho.int/](https://iho.int/) | Indexed Portal 🔍 | — |
| 37 | 2 | 國際海洋工程學會 ISOPE | [https://www.isope.org/](https://www.isope.org/) | Indexed Portal 🔍 | — |
| 38 | 3 | 國際測量師聯合會 FIG | [https://www.fig.net/](https://www.fig.net/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣海事工程協會):** **3 links** *(Category running count / 分類累計: 38 / 69)*

### 6.4 Taiwan Think Tanks & Research Institutes / 台灣智庫 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 39 | 1 | 工業技術研究院（ITRI） | [https://www.itri.org.tw/](https://www.itri.org.tw/) | Indexed Portal 🔍 | https://www.linkedin.com/company/itri |
| 40 | 2 | 中華經濟研究院（CIER） | [https://www.cier.edu.tw/](https://www.cier.edu.tw/) | Indexed Portal 🔍 | — |
| 41 | 3 | 台大風險社會與政策研究中心（RSPRC） | [https://rsprc.ntu.edu.tw/](https://rsprc.ntu.edu.tw/) | Indexed Portal 🔍 | — |
| 42 | 4 | 台灣經濟研究院（TIER） | [https://www.tier.org.tw/](https://www.tier.org.tw/) | Indexed Portal 🔍 | — |
| 43 | 5 | 台灣綜合研究院（TRI） | [https://www.tri.org.tw/](https://www.tri.org.tw/) | Indexed Portal 🔍 | — |
| 44 | 6 | 金屬工業研究發展中心（MIRDC） | [https://www.mirdc.org.tw/](https://www.mirdc.org.tw/) | Indexed Portal 🔍 | — |
| 45 | 7 | 第二期能源國家型科技計畫（NEP-II） | [https://www.nepii.tw/](https://www.nepii.tw/) | Indexed Portal 🔍 | — |
| 46 | 8 | 台灣永續能源研究基金會 TAISE | [https://www.taise.org.tw/](https://www.taise.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】能源與永續政策智庫（網址請確認） |
| 47 | 9 | 中央研究院環境變遷研究中心 RCEC | [https://www.rcec.sinica.edu.tw/](https://www.rcec.sinica.edu.tw/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (台灣智庫):** **9 links** *(Category running count / 分類累計: 47 / 69)*

### 6.5 Taiwan Electrical & Machinery Associations / 台灣電機機械協會 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 48 | 1 | 中華民國船舶運送商業同業公會 | [https://www.ntou.edu.tw/](https://www.ntou.edu.tw/) | Indexed Portal 🔍 | — |
| 49 | 2 | 台灣區電機電子工業同業公會 TEEMA | [https://www.teema.org.tw/](https://www.teema.org.tw/) | Indexed Portal 🔍 | — |
| 50 | 3 | 台灣區機器工業同業公會 TAMI | [https://www.tami.org.tw/](https://www.tami.org.tw/) | Indexed Portal 🔍 | — |
| 51 | 4 | 台灣區鋼鐵工業同業公會 | [https://www.tsiia.org.tw/](https://www.tsiia.org.tw/) | Indexed Portal 🔍 | — |
| 52 | 5 | 台灣造船工業同業公會 | [https://www.csbcnet.com.tw/](https://www.csbcnet.com.tw/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣電機機械協會):** **5 links** *(Category running count / 分類累計: 52 / 69)*

### 6.6 Taiwan Environmental Impact Assessment (EIA) / 台灣環評 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 53 | 1 | 中央氣象署氣象資料開放平台 | [https://opendata.cwa.gov.tw/](https://opendata.cwa.gov.tw/) | Indexed Portal 🔍 | — |
| 54 | 2 | 海洋委員會海洋保育署 | [https://www.oca.gov.tw/](https://www.oca.gov.tw/) | Indexed Portal 🔍 | — |
| 55 | 3 | 國家海洋研究院 | [https://www.namr.gov.tw/](https://www.namr.gov.tw/) | Indexed Portal 🔍 | — |
| 56 | 4 | 國家海洋資料庫及共享平台（NODASS） | [https://nodass.namr.gov.tw/](https://nodass.namr.gov.tw/) | Indexed Portal 🔍 | — |
| 57 | 5 | 農業部漁業署 | [https://www.fa.gov.tw/](https://www.fa.gov.tw/) | Indexed Portal 🔍 | — |
| 58 | 6 | 環評開發論壇 | [https://eiadoc.moenv.gov.tw/eiaforum](https://eiadoc.moenv.gov.tw/eiaforum) | Indexed Portal 🔍 | — |
| 59 | 7 | 環境部環境資料開放平台 | [https://env.moenv.gov.tw/](https://env.moenv.gov.tw/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣環評):** **7 links** *(Category running count / 分類累計: 59 / 69)*

### 6.7 Taiwan EIA - Civic & Environmental NGOs / 台灣環評-民間團體 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 60 | 1 | 中華鯨豚協會 | [https://www.cetaceans.org.tw/](https://www.cetaceans.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】中華白海豚與鯨豚保育（網址請確認） |
| 61 | 2 | 中華民國野鳥學會 | [https://www.bird.org.tw/](https://www.bird.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鳥類與風場影響（網址請確認） |
| 62 | 3 | 台北市野鳥學會 | [https://www.wbst.org.tw/](https://www.wbst.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鳥類調查與保育（網址請確認） |
| 63 | 4 | 環境資訊中心 | [https://e-info.org.tw/](https://e-info.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電、環評、生態及漁業報導（已見於：台灣媒體/刊物、RSS feed Used） |
| 64 | 5 | 綠色和平 台灣 | [https://www.greenpeace.org/taiwan/](https://www.greenpeace.org/taiwan/) | Indexed Portal 🔍 | 【新增-待審閱】能源轉型與離岸風電倡議（已見於：台灣媒體/刊物） |

> **Subcategory Subtotal / 子分類小計 (台灣環評-民間團體):** **5 links** *(Category running count / 分類累計: 64 / 69)*

### 6.8 Taiwan Offshore Wind Industry Associations / 台灣離岸風電協會 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 65 | 1 | 台灣離岸風電產業協會 TOWIA | [https://www.towia.org/](https://www.towia.org/) | Indexed Portal 🔍 | 【新增-待審閱】社會溝通、漁業協調及產業立場（已見於：台灣供應鏈、台灣協會/政府/智庫、RSS feed Used） |
| 66 | 2 | 台灣風能協會 | [https://www.twnwea.org.tw/](https://www.twnwea.org.tw/) | Indexed Portal 🔍 | — |
| 67 | 3 | 台灣離岸風電產業協會 TOWIA | [https://www.towia.org/](https://www.towia.org/) | Indexed Portal 🔍 | — |
| 68 | 4 | 綠能暨永續發展聯盟 GESA | [https://www.gesa.org.tw/](https://www.gesa.org.tw/) | Indexed Portal 🔍 | — |
| 69 | 5 | 臺灣離岸風機基礎暨海事工程協會 | [https://twindma.com/](https://twindma.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣離岸風電協會):** **5 links** *(Category running count / 分類累計: 69 / 69)*

## 7. Taiwan PPA / CPPA & Green Power / 台灣 PPA / CPPA 綠電交易 — 72 links (60 unique URLs)

### 7.1 Taiwan CPPA/PPA - Renewable Developers / 台灣CPPA/PPA-再生能源開發商 (10 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 天泰能源 | [https://www.taiwan-tta.com/](https://www.taiwan-tta.com/) | Indexed Portal 🔍 | — |
| 2 | 2 | Vena Energy | [https://www.venaenergy.com/](https://www.venaenergy.com/) | Indexed Portal 🔍 | — |
| 3 | 3 | 雲豹能源 | [https://www.jv-holding.com/](https://www.jv-holding.com/) | Indexed Portal 🔍 | — |
| 4 | 4 | 新綠能源 New Green Power | [https://www.new-greenpower.com/](https://www.new-greenpower.com/) | Indexed Portal 🔍 | — |
| 5 | 5 | CIP／哥本哈根基礎建設基金 | [https://www.cip.com/](https://www.cip.com/) | Indexed Portal 🔍 | — |
| 6 | 6 | Ørsted | [https://orsted.tw/](https://orsted.tw/) | Indexed Portal 🔍 | — |
| 7 | 7 | Synera Renewable Energy（SRE） | [https://www.synererenewable.com/](https://www.synererenewable.com/) | Indexed Portal 🔍 | — |
| 8 | 8 | Skyborn Renewables | [https://www.skybornrenewables.com/](https://www.skybornrenewables.com/) | Indexed Portal 🔍 | — |
| 9 | 9 | Aquila Clean Energy APAC | [https://www.aquila-clean-energy-apac.com/](https://www.aquila-clean-energy-apac.com/) | Indexed Portal 🔍 | — |
| 10 | 10 | Baseload Capital | [https://www.baseloadcap.com/](https://www.baseloadcap.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣CPPA/PPA-再生能源開發商):** **10 links** *(Category running count / 分類累計: 10 / 72)*

### 7.2 Taiwan CPPA/PPA - Government & Registry / 台灣CPPA/PPA-政府 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 11 | 1 | 台灣再生能源憑證交易平台 | [https://www.trec.org.tw/](https://www.trec.org.tw/) | Direct RSS / Site ✅ | — |
| 12 | 2 | 台灣電力交易平台 | [https://etp.taipower.com.tw/](https://etp.taipower.com.tw/) | Indexed Portal 🔍 | — |
| 13 | 3 | 再生能源電能躉購制度（FIT） | [https://www.moeaea.gov.tw/](https://www.moeaea.gov.tw/) | Direct RSS / Site ✅ | — |
| 14 | 4 | 國家再生能源憑證中心 T-REC | [https://www.trec.org.tw/](https://www.trec.org.tw/) | Direct RSS / Site ✅ | — |
| 15 | 5 | 綠電交易及再生能源憑證（T-REC） | [https://www.trec.org.tw/](https://www.trec.org.tw/) | Direct RSS / Site ✅ | — |

> **Subcategory Subtotal / 子分類小計 (台灣CPPA/PPA-政府):** **5 links** *(Category running count / 分類累計: 15 / 72)*

### 7.3 Taiwan CPPA/PPA - Power Retailers / 台灣CPPA/PPA-售電業 (32 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 16 | 1 | 中租能源 | [https://www.chailease.com.tw/](https://www.chailease.com.tw/) | Indexed Portal 🔍 | — |
| 17 | 2 | 台汽電綠能 | [https://www.tccg.com.tw/](https://www.tccg.com.tw/) | Indexed Portal 🔍 | — |
| 18 | 3 | 台灣智慧電能（TSEE） | [https://www.tsee.com.tw/](https://www.tsee.com.tw/) | Indexed Portal 🔍 | — |
| 19 | 4 | 泓德能源（HD Renewable Energy） | [https://www.hdrenewables.com/](https://www.hdrenewables.com/) | Indexed Portal 🔍 | — |
| 20 | 5 | 星星電力 | [https://www.startrade.com.tw/](https://www.startrade.com.tw/) | Indexed Portal 🔍 | — |
| 21 | 6 | 富威電力 | [https://www.fwenergy.com.tw/](https://www.fwenergy.com.tw/) | Indexed Portal 🔍 | — |
| 22 | 7 | 雲豹能源 | [https://www.jv-holding.com/](https://www.jv-holding.com/) | Indexed Portal 🔍 | — |
| 23 | 8 | 森崴能源 | [https://www.shinfox.com.tw/](https://www.shinfox.com.tw/) | Indexed Portal 🔍 | — |
| 24 | 9 | 大亞綠能 | [https://www.taya.com.tw/](https://www.taya.com.tw/) | Indexed Portal 🔍 | — |
| 25 | 10 | 台泥綠能 | [https://www.tccg.com.tw/](https://www.tccg.com.tw/) | Indexed Portal 🔍 | — |
| 26 | 11 | 旭東環保科技／綠電相關事業 | [https://www.sutong.com.tw/](https://www.sutong.com.tw/) | Indexed Portal 🔍 | — |
| 27 | 12 | 豐藝電子綠電相關事業 | [https://www.promate.com.tw/](https://www.promate.com.tw/) | Indexed Portal 🔍 | — |
| 28 | 13 | 永豐餘能源 | [https://www.yfy.com/](https://www.yfy.com/) | Indexed Portal 🔍 | — |
| 29 | 14 | 台灣綠電交易相關業者：泓德能源 | [https://www.hdrenewables.com/](https://www.hdrenewables.com/) | Indexed Portal 🔍 | — |
| 30 | 15 | 陽光伏特家電力 | [https://www.sunnyfounder.com/](https://www.sunnyfounder.com/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 31 | 16 | 南方電力 | [https://www.southpower.com.tw/](https://www.southpower.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 32 | 17 | 花蓮綠能 | [https://www.hualiengreenenergy.com.tw/](https://www.hualiengreenenergy.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 33 | 18 | 石門山新電力 | [https://www.shimenshan.com.tw/](https://www.shimenshan.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 34 | 19 | 奇異果新能源 | [https://www.kiwienergy.com.tw/](https://www.kiwienergy.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 35 | 20 | 首美綠能 | [https://www.sunnyrich.com.tw/](https://www.sunnyrich.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 36 | 21 | 三地怪獸電力 | [https://www.sdmonster.com.tw/](https://www.sdmonster.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 37 | 22 | 天能綠電 | [https://www.tienengreen.com.tw/](https://www.tienengreen.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 38 | 23 | 開陽電力 | [https://www.kyec.com.tw/](https://www.kyec.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 39 | 24 | 大同智能 | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 40 | 25 | 台塑綠電 | [https://www.fpg.com.tw/](https://www.fpg.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 41 | 26 | 和潤電力 | [https://www.hotaimotor.com.tw/](https://www.hotaimotor.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 42 | 27 | 台達能源 | [https://www.deltaww.com/](https://www.deltaww.com/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 43 | 28 | 怡和綠電超商 | [https://www.jardines.com/](https://www.jardines.com/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 44 | 29 | 台灣碳資產電業 | [https://www.twcarbon.com.tw/](https://www.twcarbon.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 45 | 30 | 大猩猩電能交易 | [https://www.gorilla-energy.com.tw/](https://www.gorilla-energy.com.tw/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 46 | 31 | 台灣碳電交易 | [https://www.taiwancarbon.com/](https://www.taiwancarbon.com/) | Indexed Portal 🔍 | 能源署售電業名單所列業者 |
| 47 | 32 | 新綠能源（New Green Power, NGP） | [https://www.new-greenpower.com/](https://www.new-greenpower.com/) | Indexed Portal 🔍 | 【新增-待審閱】台灣太陽能開發商及綠電服務商；已與 Google 簽署 CPPA，提供企業綠電及相關能源服務。 |

> **Subcategory Subtotal / 子分類小計 (台灣CPPA/PPA-售電業):** **32 links** *(Category running count / 分類累計: 47 / 72)*

### 7.4 Taiwan CPPA/PPA - Information Platforms / 台灣CPPA/PPA-資訊平台 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 48 | 1 | 瓦特先生 Mr. Watt | [https://www.mrwatt.tw/](https://www.mrwatt.tw/) | Indexed Portal 🔍 | — |
| 49 | 2 | Grid Elf | [https://www.gridelf.com/taiwan](https://www.gridelf.com/taiwan) | Indexed Portal 🔍 | — |
| 50 | 3 | POXA Info | [https://info.poxa.io/](https://info.poxa.io/) | Direct Feed ✅ | — |
| 51 | 4 | The Lantau Group | [https://www.lantaugroup.com/](https://www.lantaugroup.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣CPPA/PPA-資訊平台):** **4 links** *(Category running count / 分類累計: 51 / 72)*

### 7.5 Taiwan CPPA/PPA - Green Power Traders / 台灣CPPA/PPA-綠電交易商 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 52 | 1 | Star Trade 星星電力 | [https://www.startrade.com.tw/](https://www.startrade.com.tw/) | Indexed Portal 🔍 | 與 Lightsource bp 簽署 Budai 115MWp 太陽能案 PPA，承接案場電力並銷售。 |
| 53 | 2 | 台灣智慧電能 TSEE | [https://www.tsee.com.tw/](https://www.tsee.com.tw/) | Indexed Portal 🔍 | 與 SRE 簽署 Formosa 4 長期 CPPA，負責將部分風場電力透過平台銷售給企業。 |
| 54 | 3 | 續興能源 SES | [https://sas-ses.energy/](https://sas-ses.energy/) | Indexed Portal 🔍 | 與華邦電子簽署長期綠電採購協議，涉及離岸風電及太陽能。 |
| 55 | 4 | 奇異果新能源 KiWi | [https://www.kiwienergy.com.tw/](https://www.kiwienergy.com.tw/) | Indexed Portal 🔍 | 參與台灣浮動式太陽能案場企業 PPA 電力銷售。 |
| 56 | 5 | 大同永續能源 | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 與 Air Products San Fu 簽署太陽能 PPA。 |
| 57 | 6 | 中美矽晶集團／SES | [https://www.saswafer.com/](https://www.saswafer.com/) | Indexed Portal 🔍 | 除綠電買家角色外，也透過能源子公司參與綠電供應及交易。 |

> **Subcategory Subtotal / 子分類小計 (台灣CPPA/PPA-綠電交易商):** **6 links** *(Category running count / 分類累計: 57 / 72)*

### 7.6 Taiwan CPPA/PPA - Corporate Buyers (RE100) / 台灣CPPA/PPA-綠電買家 (15 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 58 | 1 | 中美矽晶 | [https://www.saswafer.com/](https://www.saswafer.com/) | Indexed Portal 🔍 | — |
| 59 | 2 | 日月光投控（ASE） | [https://www.aseglobal.com/](https://www.aseglobal.com/) | Indexed Portal 🔍 | — |
| 60 | 3 | 台達電子 | [https://www.deltaww.com/](https://www.deltaww.com/) | Indexed Portal 🔍 | — |
| 61 | 4 | 台灣積體電路製造（TSMC） | [https://www.tsmc.com/](https://www.tsmc.com/) | Indexed Portal 🔍 | — |
| 62 | 5 | 遠傳電信 | [https://www.fetnet.net/](https://www.fetnet.net/) | Indexed Portal 🔍 | — |
| 63 | 6 | 聯發科技（MediaTek） | [https://www.mediatek.com/](https://www.mediatek.com/) | Indexed Portal 🔍 | — |
| 64 | 7 | 聯華電子（UMC） | [https://www.umc.com/](https://www.umc.com/) | Indexed Portal 🔍 | — |
| 65 | 8 | 台灣大哥大 | [https://www.taiwanmobile.com/](https://www.taiwanmobile.com/) | Indexed Portal 🔍 | Fengmiao 1 離岸風電 CPPA 買家。 |
| 66 | 9 | 華邦電子 Winbond | [https://www.winbond.com/](https://www.winbond.com/) | Indexed Portal 🔍 | 與續興能源 SES 簽署 30 年綠電採購協議，包含離岸風電及太陽能。 |
| 67 | 10 | 南亞科技 Nanya Technology | [https://www.nanya.com/](https://www.nanya.com/) | Indexed Portal 🔍 | 與 Formosa Solar 簽署 10 年太陽能 PPA。 |
| 68 | 11 | Air Products San Fu | [https://www.airproducts.com/](https://www.airproducts.com/) | Indexed Portal 🔍 | 與大同永續能源簽署 10 年太陽能 PPA。 |
| 69 | 12 | 美國運通台灣 | [https://www.americanexpress.com/](https://www.americanexpress.com/) | Indexed Portal 🔍 | T-REC 憑證交易紀錄可追蹤其再生能源採購。注意：憑證交易不等同 CPPA。 |
| 70 | 13 | 永光化學 | [https://www.ecic.com/](https://www.ecic.com/) | Indexed Portal 🔍 | 可列為企業綠電採購及憑證使用追蹤對象，實際 PPA 紀錄待確認。 |
| 71 | 14 | 大立光 | [https://www.largan.com.tw/](https://www.largan.com.tw/) | Indexed Portal 🔍 | T-REC 交易紀錄可追蹤其憑證採購；不應直接視為 CPPA。 |
| 72 | 15 | Google（台灣再生能源採購） | [https://blog.google/](https://blog.google/) | Indexed Portal 🔍 | 【新增-待審閱】已簽署台灣太陽能、離岸風電及地熱企業 PPA；可追蹤大型科技企業綠電採購及新型能源交易。 |

> **Subcategory Subtotal / 子分類小計 (台灣CPPA/PPA-綠電買家):** **15 links** *(Category running count / 分類累計: 72 / 72)*

## 8. Taiwan Wind Farms, Developers & Shareholders / 台灣風場開發商與股東 — 52 links (48 unique URLs)

### 8.1 Developers & Equity Shareholders / 風場-開發商及股東 (35 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 中鋼 CSC | [https://www.csc.com.tw/](https://www.csc.com.tw/) | Indexed Portal 🔍 | — |
| 2 | 2 | 台亞風能 Taiya Renewable Energy | [https://www.taiya.com.tw/](https://www.taiya.com.tw/) | Indexed Portal 🔍 | — |
| 3 | 3 | 台泥 | [https://www.tccgroupholdings.com/](https://www.tccgroupholdings.com/) | Indexed Portal 🔍 | — |
| 4 | 4 | 台灣人壽 | [https://www.taiwanlife.com/](https://www.taiwanlife.com/) | Indexed Portal 🔍 | — |
| 5 | 5 | 台灣中油 | [https://www.cpc.com.tw/](https://www.cpc.com.tw/) | Indexed Portal 🔍 | — |
| 6 | 6 | 台灣電力公司 | [https://www.taipower.com.tw/](https://www.taipower.com.tw/) | Indexed Portal 🔍 | — |
| 7 | 7 | 全球人壽 | [https://www.transglobe.com.tw/](https://www.transglobe.com.tw/) | Indexed Portal 🔍 | — |
| 8 | 8 | 亞洲水泥 | [https://www.acl.com.tw/](https://www.acl.com.tw/) | Indexed Portal 🔍 | — |
| 9 | 9 | 風睿能源 Synera Renewable Energy | [https://www.sre.com.tw/](https://www.sre.com.tw/) | Indexed Portal 🔍 | — |
| 10 | 10 | 風睿能源 Synera Renewable Energy 總部網站 | [https://sreglobal.com/](https://sreglobal.com/) | Indexed Portal 🔍 | — |
| 11 | 11 | 國泰金控 | [https://www.cathayholdings.com/](https://www.cathayholdings.com/) | Indexed Portal 🔍 | — |
| 12 | 12 | 森崴能源 Shinfox Energy | [https://www.shinfox.com.tw/](https://www.shinfox.com.tw/) | Indexed Portal 🔍 | — |
| 13 | 13 | CDPQ | [https://www.cdpq.com/](https://www.cdpq.com/) | Indexed Portal 🔍 | — |
| 14 | 14 | CIP（哥本哈根基礎建設基金） | [https://www.cip.com.tw/](https://www.cip.com.tw/) | Indexed Portal 🔍 | — |
| 15 | 15 | CIP（哥本哈根基礎建設基金）總部網站 | [https://cip.dk/](https://cip.dk/) | Indexed Portal 🔍 | — |
| 16 | 16 | Copenhagen Offshore Partners | [https://www.cop.dk/](https://www.cop.dk/) | Indexed Portal 🔍 | — |
| 17 | 17 | Corio Generation | [https://www.corio.com/](https://www.corio.com/) | Indexed Portal 🔍 | — |
| 18 | 18 | EDF Renewables | [https://www.edf-re.com/](https://www.edf-re.com/) | Indexed Portal 🔍 | — |
| 19 | 19 | EGCO Group | [https://www.egco.com/](https://www.egco.com/) | Indexed Portal 🔍 | — |
| 20 | 20 | Enervest | [https://www.enervest.eu/](https://www.enervest.eu/) | Indexed Portal 🔍 | — |
| 21 | 21 | Flotation Energy | [https://www.flotationenergy.com/](https://www.flotationenergy.com/) | Indexed Portal 🔍 | — |
| 22 | 22 | Gentari | [https://www.gentari.com/](https://www.gentari.com/) | Indexed Portal 🔍 | — |
| 23 | 23 | GPSC | [https://www.gpscgroup.com/](https://www.gpscgroup.com/) | Indexed Portal 🔍 | — |
| 24 | 24 | Iberdrola | [https://www.iberdrola.com/](https://www.iberdrola.com/) | Indexed Portal 🔍 | — |
| 25 | 25 | IX Renewables | [https://www.ixrenewables.com/](https://www.ixrenewables.com/) | Indexed Portal 🔍 | — |
| 26 | 26 | JERA Nex bp | [https://www.jera-nexbp.com/](https://www.jera-nexbp.com/) | Indexed Portal 🔍 | — |
| 27 | 27 | Mitsui & Co. 三井物產 | [https://www.mitsui.com/](https://www.mitsui.com/) | Indexed Portal 🔍 | — |
| 28 | 28 | Northland Power | [https://www.northlandpower.com/](https://www.northlandpower.com/) | Indexed Portal 🔍 | — |
| 29 | 29 | Ørsted（沃旭能源） | [https://orsted.tw/](https://orsted.tw/) | Indexed Portal 🔍 | — |
| 30 | 30 | RWE Renewables | [https://www.rwe.com/en/](https://www.rwe.com/en/) | Indexed Portal 🔍 | — |
| 31 | 31 | Skyborn Renewables | [https://www.skybornrenewables.com/](https://www.skybornrenewables.com/) | Indexed Portal 🔍 | — |
| 32 | 32 | Sojitz 双日 | [https://www.sojitz.com/](https://www.sojitz.com/) | Indexed Portal 🔍 | — |
| 33 | 33 | Stonepeak | [https://stonepeak.com/](https://stonepeak.com/) | Indexed Portal 🔍 | — |
| 34 | 34 | TotalEnergies | [https://totalenergies.com/](https://totalenergies.com/) | Indexed Portal 🔍 | — |
| 35 | 35 | Vena Energy | [https://www.venaenergy.com/](https://www.venaenergy.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (風場-開發商及股東):** **35 links** *(Category running count / 分類累計: 35 / 52)*

### 8.2 Taiwan Offshore Wind Farm Projects / 台灣離岸風場 (17 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 36 | 1 | Vena Group／Vena Energy 韋能能源 | [https://venagroup.com/](https://venagroup.com/) | Indexed Portal 🔍 | — |
| 37 | 2 | BlueFloat Energy | [https://www.bluefloat.com/](https://www.bluefloat.com/) | Indexed Portal 🔍 | — |
| 38 | 3 | Macquarie 麥格理 | [https://www.macquarie.com/](https://www.macquarie.com/) | Indexed Portal 🔍 | — |
| 39 | 4 | wpd 達德能源 | [https://www.wpd.de/](https://www.wpd.de/) | Indexed Portal 🔍 | — |
| 40 | 5 | 又德風場 | [https://ydwp.com.tw/](https://ydwp.com.tw/) | Indexed Portal 🔍 | — |
| 41 | 6 | 大彰化風場 | [https://orsted.tw/zh/renewable-energy-solutions/offshore-wind/our-projects](https://orsted.tw/zh/renewable-energy-solutions/offshore-wind/our-projects) | Indexed Portal 🔍 | — |
| 42 | 7 | 中能風場 | [https://znwp.com.tw/](https://znwp.com.tw/) | Indexed Portal 🔍 | — |
| 43 | 8 | 台電二期風場 | [https://tpc-offshorewind-p2.tw/](https://tpc-offshorewind-p2.tw/) | Indexed Portal 🔍 | — |
| 44 | 9 | 韋龍、偉娜等風場 | [https://www.venaenergy.com/](https://www.venaenergy.com/) | Indexed Portal 🔍 | — |
| 45 | 10 | 海洋風場 Formosa 1 | [https://formosa1windpower.com/](https://formosa1windpower.com/) | Indexed Portal 🔍 | — |
| 46 | 11 | 海能風場 Formosa 2 | [https://www.jera.com.tw/formosa-2/](https://www.jera.com.tw/formosa-2/) | Indexed Portal 🔍 | — |
| 47 | 12 | 海鼎風場 | [https://www.corio.com/](https://www.corio.com/) | Indexed Portal 🔍 | — |
| 48 | 13 | 海廣、海盛等風場 | [https://www.sre.com.tw/](https://www.sre.com.tw/) | Indexed Portal 🔍 | — |
| 49 | 14 | 海龍風場 | [https://hailongoffshorewind.com/tw/](https://hailongoffshorewind.com/tw/) | Indexed Portal 🔍 | — |
| 50 | 15 | 渢妙風場 | [https://www.cip.com.tw/](https://www.cip.com.tw/) | Indexed Portal 🔍 | — |
| 51 | 16 | 雲林風場 | [https://www.yunlin-offshore.com/tw/](https://www.yunlin-offshore.com/tw/) | Indexed Portal 🔍 | — |
| 52 | 17 | 彰芳暨西島風場 | [https://www.cfxd.com.tw/](https://www.cfxd.com.tw/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (台灣離岸風場):** **17 links** *(Category running count / 分類累計: 52 / 52)*

## 9. Taiwan Tenders & Procurement / 台灣標案採購 — 6 links (6 unique URLs)

### 9.1 Taiwan Offshore Wind Tenders & Procurement Portals / 台灣標案採購 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 台灣電力公司採購資訊 | [https://www.taipower.com.tw/](https://www.taipower.com.tw/) | Indexed Portal 🔍 | — |
| 2 | 2 | 行政院公共工程委員會 | [https://www.pcc.gov.tw/](https://www.pcc.gov.tw/) | Indexed Portal 🔍 | — |
| 3 | 3 | 政府電子採購網 | [https://web.pcc.gov.tw/](https://web.pcc.gov.tw/) | Indexed Portal 🔍 | — |
| 4 | 4 | 標案智庫 | [https://tenders.insightarise.com/](https://tenders.insightarise.com/) | Indexed Portal 🔍 | — |
| 5 | 5 | Ørsted Procurement Portal | [https://www.orstedprocurement.com/web/login.html](https://www.orstedprocurement.com/web/login.html) | Indexed Portal 🔍 | 【新增-待審閱】Ørsted 全球供應商註冊、電子採購及公開招標平台；供應商需註冊後才可參與部分招標。 |
| 6 | 6 | 台灣港務股份有限公司招標公告 | [https://www.twport.com.tw/News/Announcement?a=104](https://www.twport.com.tw/News/Announcement?a=104) | Indexed Portal 🔍 | 【新增-待審閱】台灣港務公司招標公告入口；可追蹤港口機電、維護、工程、物流及港區設施採購案。 |

> **Subcategory Subtotal / 子分類小計 (台灣標案採購):** **6 links** *(Category running count / 分類累計: 6 / 6)*

## 10. Taiwan Power Grid & Transmission / 台灣電網輸電 — 23 links (23 unique URLs)

### 10.1 Taiwan Grid - Government & Utility / 台灣電網-官方 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 台灣電力公司 | [https://www.taipower.com.tw/](https://www.taipower.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】輸配電、併網、電網強韌建設、電力供需公告（已見於：台灣供應鏈、台灣ppa/cppa、台灣風場/開發商/股東、台灣標案採購） |
| 2 | 2 | 經濟部能源署 | [https://www.moeaea.gov.tw/](https://www.moeaea.gov.tw/) | Direct RSS / Site ✅ | 【新增-待審閱】電業政策、電網規劃、再生能源併網規則（已見於：台灣協會/政府/智庫、台灣ppa/cppa、RSS feed Used、2026/11/30新增） |
| 3 | 3 | 經濟部 | [https://www.moea.gov.tw/](https://www.moea.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】電力政策與重大電力建設（已見於：台灣協會/政府/智庫） |

> **Subcategory Subtotal / 子分類小計 (台灣電網-官方):** **3 links** *(Category running count / 分類累計: 3 / 23)*

### 10.2 Taiwan Grid - Associations & Research / 台灣電網-協會研究 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 4 | 1 | 台灣智慧電網產業協會 | [https://www.smartgrid.org.tw/](https://www.smartgrid.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】智慧電網、電力數位化、產業活動（已見於：台灣協會/政府/智庫） |
| 5 | 2 | 台灣區電機電子工業同業公會 TEEMA | [https://www.teema.org.tw/](https://www.teema.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】電力設備產業動態與會員資訊（已見於：台灣協會/政府/智庫） |
| 6 | 3 | 工業技術研究院 ITRI | [https://www.itri.org.tw/](https://www.itri.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】電網技術、智慧電網與電力系統研究（已見於：台灣媒體/刊物、台灣協會/政府/智庫） |

> **Subcategory Subtotal / 子分類小計 (台灣電網-協會研究):** **3 links** *(Category running count / 分類累計: 6 / 23)*

### 10.3 Taiwan Grid - Electrical Equipment Suppliers / 台灣電網-電力設備 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 7 | 1 | 華城電機 | [https://www.fortune.com.tw/](https://www.fortune.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】變壓器；電網與離岸風電變電站設備（已見於：台灣供應鏈） |
| 8 | 2 | 中興電工 | [https://www.chem.com.tw/](https://www.chem.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】開關設備、變電站、離岸風電併網設備（已見於：台灣供應鏈） |
| 9 | 3 | 士林電機 | [https://www.seec.com.tw/](https://www.seec.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】配電、開關及電力設備（已見於：台灣供應鏈） |
| 10 | 4 | 亞力電機 | [https://www.allis.com.tw/](https://www.allis.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】變壓器、配電設備（已見於：台灣供應鏈） |
| 11 | 5 | 東元電機 | [https://www.teco.com.tw/](https://www.teco.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】電力設備及電機系統（已見於：台灣供應鏈） |
| 12 | 6 | 台達電子 | [https://www.deltaww.com/](https://www.deltaww.com/) | Indexed Portal 🔍 | 【新增-待審閱】電力電子、儲能及電網設備（已見於：台灣供應鏈、台灣ppa/cppa） |

> **Subcategory Subtotal / 子分類小計 (台灣電網-電力設備):** **6 links** *(Category running count / 分類累計: 12 / 23)*

### 10.4 International Grid - OEM & HVDC Suppliers / 國際電網-設備商 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 13 | 1 | Hitachi Energy | [https://www.hitachienergy.com/](https://www.hitachienergy.com/) | Indexed Portal 🔍 | 【新增-待審閱】HVDC、變電站及電網技術（已見於：台灣供應鏈） |
| 14 | 2 | Siemens Energy | [https://www.siemens-energy.com/](https://www.siemens-energy.com/) | Indexed Portal 🔍 | 【新增-待審閱】HVDC、海上換流站及電網設備（已見於：台灣供應鏈） |
| 15 | 3 | GE Vernova | [https://www.gevernova.com/](https://www.gevernova.com/) | Indexed Portal 🔍 | 【新增-待審閱】電網設備、HVDC及風機（已見於：台灣供應鏈） |
| 16 | 4 | NKT | [https://www.nkt.com/](https://www.nkt.com/) | Indexed Portal 🔍 | 【新增-待審閱】高壓海纜、HVDC電纜（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (國際電網-設備商):** **4 links** *(Category running count / 分類累計: 16 / 23)*

### 10.5 International Grid - Trade Media / 國際電網-媒體 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | T&D World | [https://www.tdworld.com/](https://www.tdworld.com/) | Direct RSS / Site ✅ | 【新增-待審閱】輸配電、HVDC、變電站新聞（已見於：國際媒體、RSS feed Used、2026/11/30新增） |
| 18 | 2 | Utility Dive | [https://www.utilitydive.com/](https://www.utilitydive.com/) | Direct RSS / Site ✅ | 【新增-待審閱】電力市場、併網與電網互連新聞（已見於：國際媒體、RSS feed Used、2026/11/30新增） |
| 19 | 3 | RTO Insider | [https://www.rtoinsider.com/](https://www.rtoinsider.com/) | Direct RSS / Site ✅ | 【新增-待審閱】電網調度機構與電力市場動態（已見於：國際媒體） |

> **Subcategory Subtotal / 子分類小計 (國際電網-媒體):** **3 links** *(Category running count / 分類累計: 19 / 23)*

### 10.6 International Grid - System Operators & Institutions / 國際電網-機構 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 20 | 1 | NESO（英國國家能源系統營運商） | [https://www.neso.energy/](https://www.neso.energy/) | Indexed Portal 🔍 | 【新增-待審閱】英國併網排隊、電網規劃及離岸輸電 |
| 21 | 2 | ENTSO-E | [https://www.entsoe.eu/](https://www.entsoe.eu/) | Indexed Portal 🔍 | 【新增-待審閱】歐洲輸電網路、互連線及電網規劃（已見於：國際協會） |
| 22 | 3 | CIGRE | [https://www.cigre.org/](https://www.cigre.org/) | Indexed Portal 🔍 | 【新增-待審閱】國際大電網研究：HVDC、海纜、電網穩定 |
| 23 | 4 | IEA 電網專題 | [https://www.iea.org/energy-system/electricity/grids-and-infrastructure](https://www.iea.org/energy-system/electricity/grids-and-infrastructure) | Indexed Portal 🔍 | 【新增-待審閱】全球電網投資與政策分析（已見於：國際協會） |

> **Subcategory Subtotal / 子分類小計 (國際電網-機構):** **4 links** *(Category running count / 分類累計: 23 / 23)*

## 11. Taiwan Energy Storage & Dispatch / 台灣儲能調度 — 57 links (57 unique URLs)

### 11.1 Taiwan Storage - Market Platforms / 台灣儲能-市場平台 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 台灣智慧電能 TSEE（台智電） | [https://www.tsee.com.tw/](https://www.tsee.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】綠電集合與調度、虛擬電廠相關（已見於：台灣ppa/cppa） |
| 2 | 2 | EnergyTrend 集邦新能源 | [https://www.energytrend.com.tw/](https://www.energytrend.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】儲能與電池價格、市場資訊（已見於：台灣媒體/刊物、RSS feed Used、2026/11/30新增） |
| 3 | 3 | POXA Energy 璐克斯能源 | [https://info.poxa.io/](https://info.poxa.io/) | Direct Feed ✅ | 【新增-待審閱】電力交易、E-dReg、輔助服務價格週報（已見於：台灣ppa/cppa、RSS feed Used、2026/11/30新增） |
| 4 | 4 | 櫃買中心能源元件產業鏈 | [https://ic.tpex.org.tw/introduce.php?ic=E000](https://ic.tpex.org.tw/introduce.php?ic=E000) | Indexed Portal 🔍 | 【新增】電池材料、電池芯、電池模組及相關上市櫃公司。 |

> **Subcategory Subtotal / 子分類小計 (台灣儲能-市場平台):** **4 links** *(Category running count / 分類累計: 4 / 57)*

### 11.2 Taiwan Storage - Associations & Research / 台灣儲能-協會研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 5 | 1 | 工業技術研究院 ITRI | [https://www.itri.org.tw/](https://www.itri.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】儲能系統、電池及能源管理技術（已見於：台灣媒體/刊物、台灣協會/政府/智庫） |
| 6 | 2 | 台灣智慧電網產業協會 | [https://www.smartgrid.org.tw/](https://www.smartgrid.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】儲能、需量反應、虛擬電廠（已見於：台灣協會/政府/智庫） |

> **Subcategory Subtotal / 子分類小計 (台灣儲能-協會研究):** **2 links** *(Category running count / 分類累計: 6 / 57)*

### 11.3 Taiwan Storage - Government & Taipower / 台灣儲能-政府 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 7 | 1 | 台灣電力公司 | [https://www.taipower.com.tw/](https://www.taipower.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】輔助服務、E-dReg、儲能及抽蓄水力（已見於：台灣供應鏈、台灣ppa/cppa、台灣風場/開發商/股東、台灣標案採購） |
| 8 | 2 | 經濟部水利署 | [https://www.wra.gov.tw/](https://www.wra.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】水力及抽蓄水力相關水資源規劃（已見於：台灣供應鏈、台灣協會/政府/智庫） |
| 9 | 3 | 公開資訊觀測站 | [https://mops.twse.com.tw/](https://mops.twse.com.tw/) | Indexed Portal 🔍 | 【新增】上市櫃儲能公司營收、財報、資本支出及重大訊息。 |
| 10 | 4 | 台電電力交易平台 | [https://etp.taipower.com.tw/](https://etp.taipower.com.tw/) | Indexed Portal 🔍 | 【原名單】輔助服務、交易規則、參與業者及市場資訊。 |
| 11 | 5 | 政府電子採購網 | [https://web.pcc.gov.tw/](https://web.pcc.gov.tw/) | Indexed Portal 🔍 | 【新增】台電及政府儲能系統標案、得標廠商及採購金額。 |
| 12 | 6 | 經濟部產業發展署 | [https://www.ida.gov.tw/](https://www.ida.gov.tw/) | Indexed Portal 🔍 | 【新增】儲能產業政策、產業補助及製造業投資資訊。 |

> **Subcategory Subtotal / 子分類小計 (台灣儲能-政府):** **6 links** *(Category running count / 分類累計: 12 / 57)*

### 11.4 Taiwan Storage - Regulatory Authority (MOEA EA) / 台灣儲能-官方 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 13 | 1 | 經濟部能源署 | [https://www.moeaea.gov.tw/](https://www.moeaea.gov.tw/) | Direct RSS / Site ✅ | 【新增-待審閱】儲能政策、補助、電力調度規則（已見於：台灣協會/政府/智庫、台灣ppa/cppa、RSS feed Used、2026/11/30新增） |

> **Subcategory Subtotal / 子分類小計 (台灣儲能-官方):** **1 links** *(Category running count / 分類累計: 13 / 57)*

### 11.5 Taiwan Storage - Project Developers / 台灣儲能-開發商 (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 14 | 1 | 大亞集團 | [https://www.taya.com.tw/](https://www.taya.com.tw/) | Indexed Portal 🔍 | 【新增】再生能源及能源資產投資。 |
| 15 | 2 | 中租控股 | [https://www.chailease.com.tw/](https://www.chailease.com.tw/) | Indexed Portal 🔍 | 【新增】能源資產投資、融資及太陽能／儲能相關業務。 |
| 16 | 3 | 台汽電 | [https://www.tccg.com.tw/](https://www.tccg.com.tw/) | Indexed Portal 🔍 | 【新增】再生能源及電力事業投資。 |
| 17 | 4 | 台泥 TCC | [https://www.tccgroupholdings.com/](https://www.tccgroupholdings.com/) | Indexed Portal 🔍 | 【新增】透過 NHOA Energy 布局儲能系統及能源轉型。 |
| 18 | 5 | 泓德能源 | [https://www.hdrenewables.com/](https://www.hdrenewables.com/) | Indexed Portal 🔍 | 【新增】儲能投資、案場開發及能源交易。 |
| 19 | 6 | 森崴能源 | [https://www.shinfox.com.tw/](https://www.shinfox.com.tw/) | Indexed Portal 🔍 | 【新增】再生能源及儲能投資、工程建置。 |
| 20 | 7 | 雲豹能源 | [https://www.jv-holding.com/](https://www.jv-holding.com/) | Indexed Portal 🔍 | 【新增】儲能案場開發及能源投資。 |
| 21 | 8 | 聯合再生能源 | [https://www.urecorp.com/](https://www.urecorp.com/) | Indexed Portal 🔍 | 【新增】光儲整合及儲能相關投資。 |

> **Subcategory Subtotal / 子分類小計 (台灣儲能-開發商):** **8 links** *(Category running count / 分類累計: 21 / 57)*

### 11.6 Taiwan Storage - Battery & System Vendors / 台灣儲能-廠商 (29 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 22 | 1 | 三元能源科技 | [https://www.syen.com.tw/](https://www.syen.com.tw/) | Indexed Portal 🔍 | 【新增-待核實】鋰電池及電池芯製造相關業務，建議確認官方網站及現行產能。 |
| 23 | 2 | 士林電機 | [https://www.seec.com.tw/](https://www.seec.com.tw/) | Indexed Portal 🔍 | 【新增】變壓器、配電設備及電力系統工程。 |
| 24 | 3 | 大同 TATUNG | [https://www.tatung.com/](https://www.tatung.com/) | Indexed Portal 🔍 | 【新增】儲能系統、電力設備及能源管理。 |
| 25 | 4 | 中碳 | [https://www.csc.com.tw/](https://www.csc.com.tw/) | Indexed Portal 🔍 | 【新增】碳材料及電池負極材料相關布局。 |
| 26 | 5 | 中興電工 | [https://www.chem.com.tw/](https://www.chem.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】儲能系統整合、調頻備轉案場（已見於：台灣供應鏈） |
| 27 | 6 | 台普威能源 Recharge Power | [https://www.rechargepower.com.tw/](https://www.rechargepower.com.tw/) | Indexed Portal 🔍 | 【新增】電網級 BESS 系統整合、EPC、維運及電力交易代操。 |
| 28 | 7 | 台塑新智能 | [https://www.fpg.com.tw/](https://www.fpg.com.tw/) | Indexed Portal 🔍 | 【新增】台塑集團電池及儲能事業，建議追蹤電池產能與投資。 |
| 29 | 8 | 台達電子 | [https://www.deltaww.com/](https://www.deltaww.com/) | Indexed Portal 🔍 | 【新增-待審閱】儲能系統與能源管理系統（已見於：台灣供應鏈、台灣ppa/cppa） |
| 30 | 9 | 立凱電能科技 | [https://www.lithium-energy.com/](https://www.lithium-energy.com/) | Indexed Portal 🔍 | 【新增】磷酸鋰鐵正極材料及電池材料技術。 |
| 31 | 10 | 光寶科技 | [https://www.liteon.com/](https://www.liteon.com/) | Indexed Portal 🔍 | 【新增】電源管理、電力電子及能源解決方案。 |
| 32 | 11 | 全漢企業 | [https://www.fsp-group.com/](https://www.fsp-group.com/) | Indexed Portal 🔍 | 【新增】電源設備及儲能相關電力電子產品。 |
| 33 | 12 | 有量科技 | [https://www.yulonenergy.com.tw/](https://www.yulonenergy.com.tw/) | Indexed Portal 🔍 | 【新增-待核實】電池及能源相關業務，需再確認公司專屬網站。 |
| 34 | 13 | 亞力電機 | [https://www.aleees.com/](https://www.aleees.com/) | Indexed Portal 🔍 | 【新增】電力設備、配電系統及儲能相關工程。 |
| 35 | 14 | 來穎科技 RITWIN | [https://www.ritwin.com.tw/](https://www.ritwin.com.tw/) | Indexed Portal 🔍 | 【新增】電池模組、BESS、EMS、微電網及儲能系統整合。 |
| 36 | 15 | 明基材料 | [https://www.benqmaterials.com/](https://www.benqmaterials.com/) | Indexed Portal 🔍 | 【新增】電池隔離膜及相關材料。 |
| 37 | 16 | 東元電機 | [https://www.teco.com.tw/](https://www.teco.com.tw/) | Indexed Portal 🔍 | 【新增】電力設備、電力轉換及儲能系統。 |
| 38 | 17 | 長園科技 | [https://www.longenergy.com.tw/](https://www.longenergy.com.tw/) | Indexed Portal 🔍 | 【新增-待核實】電池材料及電池模組相關業務，需確認官網。 |
| 39 | 18 | 盈正豫順 | [https://www.ginlong.com.tw/](https://www.ginlong.com.tw/) | Indexed Portal 🔍 | 【新增-待核實】電力轉換、電源設備及儲能相關產品，需確認官網。 |
| 40 | 19 | 致茂電子 | [https://www.chromaate.com/](https://www.chromaate.com/) | Indexed Portal 🔍 | 【新增】電池測試、電力電子測試及能源設備測試。 |
| 41 | 20 | 格斯科技 GUS Technology | [https://www.gustech.com.tw/](https://www.gustech.com.tw/) | Indexed Portal 🔍 | 【新增】鋰電池芯及電池技術，涉及儲能應用。 |
| 42 | 21 | 能元科技 Enertech | [https://www.enetek.com.tw/](https://www.enetek.com.tw/) | Indexed Portal 🔍 | 【新增】鋰電池芯及電池製造。 |
| 43 | 22 | 康普材料科技 | [https://www.concords.com.tw/](https://www.concords.com.tw/) | Indexed Portal 🔍 | 【新增】電池材料、正極材料及化學材料。 |
| 44 | 23 | 康舒科技 | [https://www.acbel.com/](https://www.acbel.com/) | Indexed Portal 🔍 | 【新增】電源轉換、電力電子及儲能相關解決方案。 |
| 45 | 24 | 華城電機 | [https://www.fortune.com.tw/](https://www.fortune.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】儲能與電力設備（已見於：台灣供應鏈） |
| 46 | 25 | 新進能源 Advance Technology Energy | [https://atenergy.com.tw/](https://atenergy.com.tw/) | Indexed Portal 🔍 | 【新增】儲能系統整合、PCS、EPC、O&M；代理 Power Electronics。 |
| 47 | 26 | 榮炭科技 | [https://www.rongcarbon.com/](https://www.rongcarbon.com/) | Indexed Portal 🔍 | 【新增】鋰電池負極材料。 |
| 48 | 27 | 熙特爾新能源 Seetel Energy | [https://www.seetel-energy.com/](https://www.seetel-energy.com/) | Indexed Portal 🔍 | 【新增】儲能系統整合、EMS、案場開發、EPC 及維運。 |
| 49 | 28 | 聚恆科技 HENGS | [https://www.hengs.com/](https://www.hengs.com/) | Indexed Portal 🔍 | 【新增】再生能源工程、儲能及系統建置。 |
| 50 | 29 | 聚磊智慧能源 GREAT | [https://grtek.com.tw/](https://grtek.com.tw/) | Indexed Portal 🔍 | 【新增】電池模組、BMS、EMS、儲能系統整合及維運。 |

> **Subcategory Subtotal / 子分類小計 (台灣儲能-廠商):** **29 links** *(Category running count / 分類累計: 50 / 57)*

### 11.7 International Storage - Associations / 國際儲能-協會 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 51 | 1 | 國際水力發電協會 IHA | [https://www.hydropower.org/](https://www.hydropower.org/) | Indexed Portal 🔍 | 【新增-待審閱】抽蓄水力與水力發電政策、統計（已見於：國際協會） |
| 52 | 2 | EASE（歐洲儲能協會） | [https://ease-storage.eu/](https://ease-storage.eu/) | Indexed Portal 🔍 | 【新增-待審閱】歐洲儲能政策與市場資訊（已見於：國際協會） |
| 53 | 3 | LDES Council | [https://www.ldescouncil.com/](https://www.ldescouncil.com/) | Indexed Portal 🔍 | 【新增-待審閱】長時儲能產業協會與報告（已見於：國際協會） |

> **Subcategory Subtotal / 子分類小計 (國際儲能-協會):** **3 links** *(Category running count / 分類累計: 53 / 57)*

### 11.8 International Storage - Research & Pricing / 國際儲能-研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 54 | 1 | Benchmark Mineral Intelligence | [https://www.benchmarkminerals.com/](https://www.benchmarkminerals.com/) | Indexed Portal 🔍 | 【新增-待審閱】電池材料、製造與回收市場情報 |
| 55 | 2 | BloombergNEF | [https://about.bnef.com/](https://about.bnef.com/) | Direct RSS / Site ✅ | 【新增-待審閱】儲能成本、電池價格與市場展望（已見於：國際協會） |

> **Subcategory Subtotal / 子分類小計 (國際儲能-研究):** **2 links** *(Category running count / 分類累計: 55 / 57)*

### 11.9 International Storage - Trade Media / 國際儲能-媒體 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 56 | 1 | Energy-Storage.News | [https://www.energy-storage.news/](https://www.energy-storage.news/) | Direct RSS / Site ✅ | 【新增-待審閱】BESS、長時儲能、市場與政策新聞（已見於：國際媒體、RSS feed Used、2026/11/30新增） |
| 57 | 2 | Latitude Media | [https://www.latitudemedia.com/](https://www.latitudemedia.com/) | Direct RSS / Site ✅ | 【新增-待審閱】儲能、VPP與電網靈活性報導（已見於：國際媒體） |

> **Subcategory Subtotal / 子分類小計 (國際儲能-媒體):** **2 links** *(Category running count / 分類累計: 57 / 57)*

## 12. Taiwan Project Finance & Investment / 台灣專案融資投資 — 98 links (95 unique URLs)

### 12.1 Taiwan Finance - Banking Associations & Training / 台灣融資-公會研訓 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 中華民國銀行商業同業公會全國聯合會 | [https://www.ba.org.tw/](https://www.ba.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】銀行公會、聯貸與綠色融資資訊（已見於：台灣供應鏈） |
| 2 | 2 | 台灣金融研訓院 TABF | [https://www.tabf.org.tw/](https://www.tabf.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】綠色金融與永續金融研究、培訓（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (台灣融資-公會研訓):** **2 links** *(Category running count / 分類累計: 2 / 98)*

### 12.2 Taiwan Finance - Insurance Institutional Investors / 台灣融資-保險投資 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 3 | 1 | 國泰金控（國泰人壽） | [https://www.cathayholdings.com/](https://www.cathayholdings.com/) | Indexed Portal 🔍 | 【新增-待審閱】壽險資金投資離岸風電、股權及融資（已見於：台灣風場/開發商/股東） |
| 4 | 2 | 台灣人壽 | [https://www.taiwanlife.com/](https://www.taiwanlife.com/) | Indexed Portal 🔍 | 【新增-待審閱】壽險資金投資綠能專案（已見於：台灣風場/開發商/股東） |
| 5 | 3 | 全球人壽 | [https://www.transglobe.com.tw/](https://www.transglobe.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】壽險資金投資綠能專案（已見於：台灣風場/開發商/股東） |

> **Subcategory Subtotal / 子分類小計 (台灣融資-保險投資):** **3 links** *(Category running count / 分類累計: 5 / 98)*

### 12.3 Taiwan Finance - Financial Media / 台灣融資-媒體 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 6 | 1 | 中央社 CNA | [https://www.cna.com.tw/](https://www.cna.com.tw/) | Indexed Portal 🔍 | 【新增】銀行聯貸、風場融資到位、綠能投資新聞 |
| 7 | 2 | 經濟日報 | [https://money.udn.com/](https://money.udn.com/) | Direct RSS / Site ✅ | 【新增】金融市場、聯貸及能源專案融資 |
| 8 | 3 | 工商時報 | [https://www.ctee.com.tw/](https://www.ctee.com.tw/) | Indexed Portal 🔍 | 【新增】銀行、企業融資及能源產業交易 |
| 9 | 4 | 財訊 | [https://www.wealth.com.tw/](https://www.wealth.com.tw/) | Indexed Portal 🔍 | 【新增】企業投資、能源基金及金融市場 |
| 10 | 5 | 金融研訓院金融市場資訊 | [https://www.tabf.org.tw/](https://www.tabf.org.tw/) | Indexed Portal 🔍 | 【新增補充】金融政策、授信及永續金融研究 |

> **Subcategory Subtotal / 子分類小計 (台灣融資-媒體):** **5 links** *(Category running count / 分類累計: 10 / 98)*

### 12.4 Taiwan Finance - Capital Markets & Exchanges / 台灣融資-資本市場 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 11 | 1 | 公開資訊觀測站 MOPS | [https://mops.twse.com.tw/](https://mops.twse.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】上市櫃公司財報、重大訊息（融資、併購、下市）（已見於：台灣供應鏈、RSS feed Used、2026/11/30新增） |
| 12 | 2 | 臺灣證券交易所 | [https://www.twse.com.tw/](https://www.twse.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】上市公司公告與市場資訊（已見於：台灣供應鏈、RSS feed Used、工作表3、2026/11/30新增） |
| 13 | 3 | 證券櫃檯買賣中心 TPEx | [https://www.tpex.org.tw/](https://www.tpex.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】櫃買市場、綠色債券與永續債券（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (台灣融資-資本市場):** **3 links** *(Category running count / 分類累計: 13 / 98)*

### 12.5 Taiwan Finance - Financial Regulators / 台灣融資-監理機關 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 14 | 1 | 金融監督管理委員會 | [https://www.fsc.gov.tw/](https://www.fsc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】綠色金融、融資與保險監理政策（已見於：台灣供應鏈） |
| 15 | 2 | 金融監督管理委員會銀行局 | [https://www.banking.gov.tw/](https://www.banking.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】銀行業綠能放款、聯貸相關政策（已見於：台灣協會/政府/智庫） |
| 16 | 3 | 中央銀行 | [https://www.cbc.gov.tw/](https://www.cbc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】金融與利率政策（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (台灣融資-監理機關):** **3 links** *(Category running count / 分類累計: 16 / 98)*

### 12.6 Taiwan Finance - Domestic & Syndication Banks / 台灣融資-銀行 (19 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | 台灣銀行 | [https://www.bot.com.tw/](https://www.bot.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電專案融資及聯貸（已見於：台灣供應鏈） |
| 18 | 2 | 中國信託 | [https://www.ctbcbank.com/](https://www.ctbcbank.com/) | Indexed Portal 🔍 | 【新增-待審閱】企業金融及綠能融資（已見於：台灣供應鏈） |
| 19 | 3 | 兆豐銀行 | [https://www.megabank.com.tw/](https://www.megabank.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】公股銀行，綠能聯貸主辦／參貸 |
| 20 | 4 | 第一銀行 | [https://www.firstbank.com.tw/](https://www.firstbank.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】公股銀行，綠能聯貸主辦／參貸 |
| 21 | 5 | 華南銀行 | [https://www.hncb.com.tw/](https://www.hncb.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】公股銀行，綠能聯貸主辦／參貸 |
| 22 | 6 | 合作金庫銀行 | [https://www.tcb-bank.com.tw/](https://www.tcb-bank.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】公股銀行，綠能聯貸主辦／參貸 |
| 23 | 7 | 彰化銀行 | [https://www.bankchb.com/](https://www.bankchb.com/) | Indexed Portal 🔍 | 【新增-待審閱】公股銀行，綠能聯貸主辦／參貸 |
| 24 | 8 | 臺灣土地銀行 | [https://www.landbank.com.tw/](https://www.landbank.com.tw/) | Indexed Portal 🔍 | 【新增】海能、海龍聯貸參貸；離岸風電專案融資 |
| 25 | 9 | 臺灣中小企業銀行 | [https://www.tbb.com.tw/](https://www.tbb.com.tw/) | Indexed Portal 🔍 | 【新增】海能再融資共同主辦；海龍增額融資參貸 |
| 26 | 10 | 上海商業儲蓄銀行 | [https://www.scsb.com.tw/](https://www.scsb.com.tw/) | Indexed Portal 🔍 | 【新增】政府彙整之再生能源授信意願銀行 |
| 27 | 11 | 台新銀行 | [https://www.taishinbank.com.tw/](https://www.taishinbank.com.tw/) | Indexed Portal 🔍 | 【新增】海能聯貸參貸 |
| 28 | 12 | 凱基銀行 | [https://www.kgibank.com/](https://www.kgibank.com/) | Indexed Portal 🔍 | 【新增】海能聯貸參貸 |
| 29 | 13 | 京城銀行 | [https://www.ktb.com.tw/](https://www.ktb.com.tw/) | Indexed Portal 🔍 | 【新增】海龍增額融資參貸；海能聯貸參貸 |
| 30 | 14 | 台中銀行 | [https://www.tcbbank.com.tw/](https://www.tcbbank.com.tw/) | Indexed Portal 🔍 | 【新增】海能、海龍聯貸參貸 |
| 31 | 15 | 安泰銀行 | [https://www.entiebank.com.tw/](https://www.entiebank.com.tw/) | Indexed Portal 🔍 | 【新增】海能、海龍聯貸參貸 |
| 32 | 16 | 板信銀行 | [https://www.bop.com.tw/](https://www.bop.com.tw/) | Indexed Portal 🔍 | 【新增】海龍增額融資參貸 |
| 33 | 17 | 新光銀行 | [https://www.skbank.com.tw/](https://www.skbank.com.tw/) | Indexed Portal 🔍 | 【新增】海能聯貸參貸 |
| 34 | 18 | 全國農業金庫 | [https://www.agribank.com.tw/](https://www.agribank.com.tw/) | Indexed Portal 🔍 | 【新增】政府彙整之再生能源授信意願金融機構 |
| 35 | 19 | 中國輸出入銀行 | [https://www.eximbank.com.tw/](https://www.eximbank.com.tw/) | Indexed Portal 🔍 | 【新增】海能、海龍融資參與；出口信貸及專案融資支援 |

> **Subcategory Subtotal / 子分類小計 (台灣融資-銀行):** **19 links** *(Category running count / 分類累計: 35 / 98)*

### 12.7 International Finance - Export Credit Agencies (ECAs) / 國際融資-出口信貸 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 36 | 1 | 韓國貿易保險公社 K-SURE | [https://www.ksure.or.kr/](https://www.ksure.or.kr/) | Indexed Portal 🔍 | 【新增】海能再融資原案 ECA 支持 |
| 37 | 2 | 比利時 Credendo | [https://www.credendo.com/](https://www.credendo.com/) | Indexed Portal 🔍 | 【新增】海能再融資原案 ECA 支持 |
| 38 | 3 | 丹麥出口與投資基金 EIFO | [https://www.eifo.dk/](https://www.eifo.dk/) | Indexed Portal 🔍 | 【新增】海能再融資原案 ECA 支持 |
| 39 | 4 | 英國出口融資署 UKEF | [https://www.ukexportfinance.gov.uk/](https://www.ukexportfinance.gov.uk/) | Indexed Portal 🔍 | 【新增】海能再融資原案 ECA 支持 |
| 40 | 5 | 日本貿易保險 NEXI | [https://www.nexi.go.jp/](https://www.nexi.go.jp/) | Indexed Portal 🔍 | 【新增】日本出口信貸及海外投資保險 |
| 41 | 6 | 日本國際協力銀行 JBIC | [https://www.jbic.go.jp/](https://www.jbic.go.jp/) | Indexed Portal 🔍 | 【新增】海龍原始融資參與；海外能源專案融資 |
| 42 | 7 | 韓國貿易保險機構 K-SURE | [https://www.ksure.or.kr/](https://www.ksure.or.kr/) | Indexed Portal 🔍 | 【新增】出口信用保險及保證 |
| 43 | 8 | 德國出口信貸保險 Euler Hermes | [https://www.eulerhermes.com/](https://www.eulerhermes.com/) | Indexed Portal 🔍 | 【新增】德國出口信貸保險；追蹤德國供應鏈融資 |
| 44 | 9 | 法國公共投資銀行 Bpifrance Assurance Export | [https://www.bpifrance.com/](https://www.bpifrance.com/) | Indexed Portal 🔍 | 【新增】法國出口信貸及海外專案支持 |

> **Subcategory Subtotal / 子分類小計 (國際融資-出口信貸):** **9 links** *(Category running count / 分類累計: 44 / 98)*

### 12.8 International Finance - Deal & Market Data / 國際融資-交易資料 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 45 | 1 | Inframation | [https://www.inframationnews.com/](https://www.inframationnews.com/) | Indexed Portal 🔍 | 【新增】基礎建設投資、併購及融資交易 |
| 46 | 2 | Proximo | [https://www.proximoinfra.com/](https://www.proximoinfra.com/) | Indexed Portal 🔍 | 【新增】專案融資、能源及基礎建設融資 |
| 47 | 3 | Project Finance International (PFI) | [https://www.pfie.com/](https://www.pfie.com/) | Indexed Portal 🔍 | 【新增】全球專案融資交易、銀行團及顧問資訊 |
| 48 | 4 | Global Trade Review (GTR) | [https://www.gtreview.com/](https://www.gtreview.com/) | Indexed Portal 🔍 | 【新增】出口信貸、貿易融資及 ECA 交易 |

> **Subcategory Subtotal / 子分類小計 (國際融資-交易資料):** **4 links** *(Category running count / 分類累計: 48 / 98)*

### 12.9 International Finance - Technical & Tax Advisors / 國際融資-技術顧問 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 49 | 1 | DNV | [https://www.dnv.com/](https://www.dnv.com/) | Indexed Portal 🔍 | 【新增】技術盡職調查、風險評估及專案可融資性評估 |
| 50 | 2 | Ramboll | [https://www.ramboll.com/](https://www.ramboll.com/) | Indexed Portal 🔍 | 【新增】離岸風電技術顧問、工程及融資盡職調查 |
| 51 | 3 | AFRY | [https://afry.com/](https://afry.com/) | Indexed Portal 🔍 | 【新增】能源專案技術及商業盡職調查 |
| 52 | 4 | KPMG | [https://kpmg.com/](https://kpmg.com/) | Indexed Portal 🔍 | 【新增】財務、稅務及交易盡職調查 |
| 53 | 5 | PwC | [https://www.pwc.com/](https://www.pwc.com/) | Indexed Portal 🔍 | 【新增】專案財務模型、交易及稅務顧問 |
| 54 | 6 | Deloitte | [https://www.deloitte.com/](https://www.deloitte.com/) | Indexed Portal 🔍 | 【新增】財務顧問、交易及風險評估 |

> **Subcategory Subtotal / 子分類小計 (國際融資-技術顧問):** **6 links** *(Category running count / 分類累計: 54 / 98)*

### 12.10 International Finance - Equity & Institutional Investors / 國際融資-投資人 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 55 | 1 | Copenhagen Infrastructure Partners | [https://www.cip.dk/](https://www.cip.dk/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電基金與股權投資（已見於：台灣風場/開發商/股東、RSS feed Used、2026/11/30新增） |
| 56 | 2 | Stonepeak | [https://www.stonepeak.com/](https://www.stonepeak.com/) | Indexed Portal 🔍 | 【新增-待審閱】基礎建設基金，離岸風電股權投資（已見於：台灣風場/開發商/股東） |
| 57 | 3 | CDPQ | [https://www.cdpq.com/](https://www.cdpq.com/) | Indexed Portal 🔍 | 【新增-待審閱】加拿大機構投資人，風電及基建投資（已見於：台灣風場/開發商/股東） |
| 58 | 4 | Macquarie | [https://www.macquarie.com/](https://www.macquarie.com/) | Indexed Portal 🔍 | 【新增-待審閱】基礎建設及綠能投資（已見於：台灣風場/開發商/股東） |

> **Subcategory Subtotal / 子分類小計 (國際融資-投資人):** **4 links** *(Category running count / 分類累計: 58 / 98)*

### 12.11 International Finance - Private Credit Funds / 國際融資-私人信貸 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 59 | 1 | Blackstone Credit & Insurance | [https://www.blackstone.com/](https://www.blackstone.com/) | Indexed Portal 🔍 | 【新增】私人信貸及基礎建設融資 |
| 60 | 2 | Ares Management | [https://www.aresmgmt.com/](https://www.aresmgmt.com/) | Indexed Portal 🔍 | 【新增】基礎建設債務及私人信貸 |
| 61 | 3 | Brookfield Asset Management | [https://www.brookfield.com/](https://www.brookfield.com/) | Indexed Portal 🔍 | 【新增】能源轉型、基礎建設及私人信貸 |
| 62 | 4 | Apollo Global Management | [https://www.apollo.com/](https://www.apollo.com/) | Indexed Portal 🔍 | 【新增】基礎建設及私人債務投資 |

> **Subcategory Subtotal / 子分類小計 (國際融資-私人信貸):** **4 links** *(Category running count / 分類累計: 62 / 98)*

### 12.12 International Finance - Legal Counsel / 國際融資-法律顧問 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 63 | 1 | Orrick | [https://www.orrick.com/](https://www.orrick.com/) | Indexed Portal 🔍 | 【新增】渢妙一融資交易法律顧問；追蹤貸款人及 ECA 交易公告 |
| 64 | 2 | Watson Farley & Williams | [https://www.wfw.com/](https://www.wfw.com/) | Indexed Portal 🔍 | 【新增】彰芳西島融資及離岸風電專案法律顧問 |
| 65 | 3 | Clifford Chance | [https://www.cliffordchance.com/](https://www.cliffordchance.com/) | Indexed Portal 🔍 | 【新增】海龍增額融資貸款人及 ECA 法律顧問 |
| 66 | 4 | Lee and Li 理律法律事務所 | [https://www.leeandli.com/](https://www.leeandli.com/) | Indexed Portal 🔍 | 【新增】台灣專案融資、能源及金融法律研究 |
| 67 | 5 | LCS & Partners 理律? | [https://www.lcs.com.tw/](https://www.lcs.com.tw/) | Indexed Portal 🔍 | 【新增】台灣專案融資法律實務及交易顧問 |
| 68 | 6 | Baker McKenzie | [https://www.bakermckenzie.com/](https://www.bakermckenzie.com/) | Indexed Portal 🔍 | 【新增】能源、基礎建設及融資交易法律服務 |
| 69 | 7 | Linklaters | [https://www.linklaters.com/](https://www.linklaters.com/) | Indexed Portal 🔍 | 【新增】國際專案融資及能源交易法律服務 |

> **Subcategory Subtotal / 子分類小計 (國際融資-法律顧問):** **7 links** *(Category running count / 分類累計: 69 / 98)*

### 12.13 International Finance - Underwriting & Insurance / 國際融資-保險 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 70 | 1 | GCube Insurance | [https://www.gcube-insurance.com/](https://www.gcube-insurance.com/) | Indexed Portal 🔍 | 【新增-待審閱】再生能源保險與風險管理 |

> **Subcategory Subtotal / 子分類小計 (國際融資-保險):** **1 links** *(Category running count / 分類累計: 70 / 98)*

### 12.14 International Finance - Financial Advisors / 國際融資-財務顧問 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 71 | 1 | MUFG Bank | [https://www.mufg.jp/](https://www.mufg.jp/) | Indexed Portal 🔍 | 【新增補充】彰芳西島專案財務顧問；亦為貸款銀行 |

> **Subcategory Subtotal / 子分類小計 (國際融資-財務顧問):** **1 links** *(Category running count / 分類累計: 71 / 98)*

### 12.15 International Finance - Infrastructure Funds / 國際融資-基礎建設基金 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 72 | 1 | Partners Group | [https://www.partnersgroup.com/](https://www.partnersgroup.com/) | Indexed Portal 🔍 | 【新增】全球私人市場及基礎建設投資 |
| 73 | 2 | BlackRock Infrastructure | [https://www.blackrock.com/](https://www.blackrock.com/) | Indexed Portal 🔍 | 【新增】基礎建設及能源轉型基金投資 |
| 74 | 3 | IFM Investors | [https://www.ifminvestors.com/](https://www.ifminvestors.com/) | Indexed Portal 🔍 | 【新增】基礎建設資產及能源投資 |
| 75 | 4 | Allianz Global Investors | [https://www.allianzgi.com/](https://www.allianzgi.com/) | Indexed Portal 🔍 | 【新增】基礎建設債務及能源轉型投資 |
| 76 | 5 | Copenhagen Infrastructure Partners – CI Energy Transition Fund | [https://www.cip.com/](https://www.cip.com/) | Indexed Portal 🔍 | 【新增補充】可追蹤基金層級的投資與資金募集資訊 |

> **Subcategory Subtotal / 子分類小計 (國際融資-基礎建設基金):** **5 links** *(Category running count / 分類累計: 76 / 98)*

### 12.16 International Finance - Project Finance Media / 國際融資-媒體 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 77 | 1 | Renewables Now | [https://renewablesnow.com/](https://renewablesnow.com/) | Indexed Portal 🔍 | 【新增】全球再生能源投資、融資及併購 |
| 78 | 2 | OffshoreWIND.biz | [https://www.offshorewind.biz/](https://www.offshorewind.biz/) | Direct RSS / Site ✅ | 【新增】離岸風電專案融資、開發及投資新聞 |
| 79 | 3 | Windpower Monthly | [https://www.windpowermonthly.com/](https://www.windpowermonthly.com/) | Direct RSS / Site ✅ | 【新增】風電市場、投資及融資消息 |

> **Subcategory Subtotal / 子分類小計 (國際融資-媒體):** **3 links** *(Category running count / 分類累計: 79 / 98)*

### 12.17 International Finance - Debt & Sustainability Platforms / 國際融資-資訊平台 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 80 | 1 | IJGlobal | [https://ijglobal.com/](https://ijglobal.com/) | Indexed Portal 🔍 | 【新增-待審閱】專案融資、聯貸與併購交易資料 |
| 81 | 2 | Climate Bonds Initiative | [https://www.climatebonds.net/](https://www.climatebonds.net/) | Indexed Portal 🔍 | 【新增-待審閱】綠色債券標準與市場資料 |

> **Subcategory Subtotal / 子分類小計 (國際融資-資訊平台):** **2 links** *(Category running count / 分類累計: 81 / 98)*

### 12.18 International Finance - International Project Finance Banks / 國際融資-銀行 (17 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 82 | 1 | 三井住友銀行 SMBC | [https://www.smbc.co.jp/](https://www.smbc.co.jp/) | Indexed Portal 🔍 | 【新增】海龍、彰芳西島等融資參貸 |
| 83 | 2 | 三菱日聯銀行 MUFG | [https://www.mufg.jp/](https://www.mufg.jp/) | Indexed Portal 🔍 | 【新增】彰芳西島融資財務顧問及參貸；多項台灣風場融資 |
| 84 | 3 | 瑞穗銀行 Mizuho | [https://www.mizuhogroup.com/](https://www.mizuhogroup.com/) | Indexed Portal 🔍 | 【新增】海龍、彰芳西島融資參貸 |
| 85 | 4 | 德意志銀行 Deutsche Bank | [https://www.db.com/](https://www.db.com/) | Indexed Portal 🔍 | 【新增】彰芳西島、海龍融資參貸 |
| 86 | 5 | 法國興業銀行 Société Générale | [https://www.societegenerale.com/](https://www.societegenerale.com/) | Indexed Portal 🔍 | 【新增】海龍增額融資參貸 |
| 87 | 6 | 法國東方匯理銀行 Crédit Agricole CIB | [https://www.ca-cib.com/](https://www.ca-cib.com/) | Indexed Portal 🔍 | 【新增】海龍融資重要參貸及文件銀行；已追蹤台灣多項離岸風電融資 |
| 88 | 7 | 荷蘭安智銀行 ABN AMRO | [https://www.abnamro.com/](https://www.abnamro.com/) | Indexed Portal 🔍 | 【新增】彰芳西島融資參貸 |
| 89 | 8 | 法國 Natixis | [https://natixis.com/](https://natixis.com/) | Indexed Portal 🔍 | 【新增】彰芳西島融資參貸 |
| 90 | 9 | 西班牙對外銀行 BBVA | [https://www.bbva.com/](https://www.bbva.com/) | Indexed Portal 🔍 | 【新增】海能再融資參貸 |
| 91 | 10 | 東亞銀行 Bank of East Asia | [https://www.hkbea.com/](https://www.hkbea.com/) | Indexed Portal 🔍 | 【新增】海能再融資參貸 |
| 92 | 11 | 新加坡華僑銀行 OCBC | [https://www.ocbc.com/](https://www.ocbc.com/) | Indexed Portal 🔍 | 【新增】海能再融資參貸 |
| 93 | 12 | 德國商業銀行 Commerzbank | [https://www.commerzbank.com/](https://www.commerzbank.com/) | Indexed Portal 🔍 | 【新增】海能再融資參貸 |
| 94 | 13 | 韓國產業銀行 KDB | [https://www.kdb.co.kr/](https://www.kdb.co.kr/) | Indexed Portal 🔍 | 【新增】彰芳西島、海能融資參貸 |
| 95 | 14 | 日本新生銀行 SBI Shinsei Bank | [https://www.sbishinseibank.co.jp/](https://www.sbishinseibank.co.jp/) | Indexed Portal 🔍 | 【新增】海龍原始專案融資參貸 |
| 96 | 15 | JPMorgan | [https://www.jpmorgan.com/](https://www.jpmorgan.com/) | Indexed Portal 🔍 | 【新增】彰芳西島融資參貸 |
| 97 | 16 | Santander | [https://www.santander.com/](https://www.santander.com/) | Indexed Portal 🔍 | 【新增】彰芳西島融資參貸 |
| 98 | 17 | KfW IPEX-Bank | [https://www.kfw-ipex-bank.de/](https://www.kfw-ipex-bank.de/) | Indexed Portal 🔍 | 【新增】彰芳西島融資參貸；基礎建設及出口融資 |

> **Subcategory Subtotal / 子分類小計 (國際融資-銀行):** **17 links** *(Category running count / 分類累計: 98 / 98)*

## 13. International Media / 國際媒體 — 142 links (139 unique URLs)

### 13.1 International Subsea Media - Hydrography / 國際水下工程媒體-水文 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | Hydro International | [https://www.hydro-international.com/](https://www.hydro-international.com/) | Direct RSS / Site ✅ | — |
| 2 | 2 | Marine Technology Reporter | [https://www.marinetechnologynews.com/](https://www.marinetechnologynews.com/) | Direct RSS / Site ✅ | — |

> **Subcategory Subtotal / 子分類小計 (國際水下工程媒體-水文):** **2 links** *(Category running count / 分類累計: 2 / 142)*

### 13.2 International Subsea Media - Offshore & Maritime / 國際水下工程媒體-海事 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 3 | 1 | Offshore Engineer | [https://www.oedigital.com/](https://www.oedigital.com/) | Direct RSS / Site ✅ | — |
| 4 | 2 | Offshore Magazine | [https://www.offshore-mag.com/](https://www.offshore-mag.com/) | Direct RSS / Site ✅ | — |
| 5 | 3 | Offshore Wind Journal | [https://www.rivieramm.com/offshore-wind-journal](https://www.rivieramm.com/offshore-wind-journal) | Indexed Portal 🔍 | — |
| 6 | 4 | Riviera Maritime Media | [https://www.rivieramm.com/](https://www.rivieramm.com/) | Indexed Portal 🔍 | — |
| 7 | 5 | The Maritime Executive | [https://maritime-executive.com/](https://maritime-executive.com/) | Direct RSS / Site ✅ | — |
| 8 | 6 | Lloyd's List | [https://www.lloydslist.com/](https://www.lloydslist.com/) | Indexed Portal 🔍 | — |
| 9 | 7 | Hellenic Shipping News | [https://www.hellenicshippingnews.com/](https://www.hellenicshippingnews.com/) | Indexed Portal 🔍 | — |
| 10 | 8 | Upstream Online | [https://www.upstreamonline.com/](https://www.upstreamonline.com/) | Indexed Portal 🔍 | — |
| 11 | 9 | World Maritime News | [https://worldmaritimenews.com/](https://worldmaritimenews.com/) | Indexed Portal 🔍 | RSS 訂閱源 |

> **Subcategory Subtotal / 子分類小計 (國際水下工程媒體-海事):** **9 links** *(Category running count / 分類累計: 11 / 142)*

### 13.3 International Subsea Media - Vessels & Shipping / 國際水下工程媒體-船舶 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 12 | 1 | MarineLink | [https://www.marinelink.com/](https://www.marinelink.com/) | Direct RSS / Site ✅ | — |
| 13 | 2 | Offshore Support Journal | [https://www.rivieramm.com/offshore-support-journal](https://www.rivieramm.com/offshore-support-journal) | Indexed Portal 🔍 | — |
| 14 | 3 | gCaptain | [https://gcaptain.com/feed/](https://gcaptain.com/feed/) | Direct Feed ✅ | — |
| 15 | 4 | ShipUniverse | [https://shipuniverse.com/feed/](https://shipuniverse.com/feed/) | Direct Feed ✅ | — |
| 16 | 5 | Splash247 RSS | [https://splash247.com/feed/](https://splash247.com/feed/) | Direct Feed ✅ | — |

> **Subcategory Subtotal / 子分類小計 (國際水下工程媒體-船舶):** **5 links** *(Category running count / 分類累計: 16 / 142)*

### 13.4 International Publications - Solar / 國際刊物-太陽能 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | pv magazine Global | [https://www.pv-magazine.com/](https://www.pv-magazine.com/) | Indexed Portal 🔍 | — |
| 18 | 2 | PV Tech | [https://www.pv-tech.org/](https://www.pv-tech.org/) | Indexed Portal 🔍 | — |
| 19 | 3 | TaiyangNews | [https://taiyangnews.info/](https://taiyangnews.info/) | Indexed Portal 🔍 | — |
| 20 | 4 | Solar Power Portal | [https://www.solarpowerportal.co.uk/](https://www.solarpowerportal.co.uk/) | Indexed Portal 🔍 | — |
| 21 | 5 | Solar Power World | [https://www.solarpowerworldonline.com/](https://www.solarpowerworldonline.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際刊物-太陽能):** **5 links** *(Category running count / 分類累計: 21 / 142)*

### 13.5 International Publications - Renewable Energy / 國際刊物-再生能源 (74 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 22 | 1 | 日刊工業新聞 | [https://www.nikkan.co.jp/](https://www.nikkan.co.jp/) | Indexed Portal 🔍 | — |
| 23 | 2 | 日經新聞 | [https://www.nikkei.com/](https://www.nikkei.com/) | Indexed Portal 🔍 | — |
| 24 | 3 | 電氣新聞（日本） | [https://www.denkishimbun.com/](https://www.denkishimbun.com/) | Indexed Portal 🔍 | — |
| 25 | 4 | Argus Media | [https://www.argusmedia.com/](https://www.argusmedia.com/) | Indexed Portal 🔍 | — |
| 26 | 5 | Associated Press 美聯社 | [https://apnews.com/](https://apnews.com/) | Indexed Portal 🔍 | — |
| 27 | 6 | BBC News | [https://www.bbc.com/news](https://www.bbc.com/news) | Indexed Portal 🔍 | — |
| 28 | 7 | Bloomberg 彭博 | [https://www.bloomberg.com/](https://www.bloomberg.com/) | Indexed Portal 🔍 | — |
| 29 | 8 | BusinessKorea | [https://www.businesskorea.co.kr/](https://www.businesskorea.co.kr/) | Direct RSS / Site ✅ | — |
| 30 | 9 | Clean Energy Wire | [https://www.cleanenergywire.org/](https://www.cleanenergywire.org/) | Direct RSS / Site ✅ | — |
| 31 | 10 | CNBC | [https://www.cnbc.com/](https://www.cnbc.com/) | Indexed Portal 🔍 | — |
| 32 | 11 | Energy Global | [https://www.energyglobal.com/](https://www.energyglobal.com/) | Indexed Portal 🔍 | — |
| 33 | 12 | Energy Monitor | [https://www.energymonitor.ai/](https://www.energymonitor.ai/) | Direct RSS / Site ✅ | — |
| 34 | 13 | Energy News Korea | [https://www.energy-news.co.kr/](https://www.energy-news.co.kr/) | Direct RSS / Site ✅ | — |
| 35 | 14 | Energy Voice | [https://www.energyvoice.com/](https://www.energyvoice.com/) | Indexed Portal 🔍 | — |
| 36 | 15 | Financial Times 金融時報 | [https://www.ft.com/](https://www.ft.com/) | Direct RSS / Site ✅ | — |
| 37 | 16 | FORESIGHT Climate & Energy | [https://foresightdk.com/](https://foresightdk.com/) | Indexed Portal 🔍 | — |
| 38 | 17 | Renewable Energy World | [https://www.renewableenergyworld.com/](https://www.renewableenergyworld.com/) | Direct RSS / Site ✅ | — |
| 39 | 18 | RenewableUK | [https://www.renewableuk.com/](https://www.renewableuk.com/) | Indexed Portal 🔍 | — |
| 40 | 19 | Renews | [https://renews.biz/](https://renews.biz/) | Indexed Portal 🔍 | — |
| 41 | 20 | reNEWS | [https://renews.biz/](https://renews.biz/) | Indexed Portal 🔍 | — |
| 42 | 21 | Reuters 路透社 | [https://www.reuters.com/](https://www.reuters.com/) | Indexed Portal 🔍 | — |
| 43 | 22 | S&P Global | [https://www.spglobal.com/](https://www.spglobal.com/) | Indexed Portal 🔍 | — |
| 44 | 23 | Seatrade Maritime News | [https://www.seatrade-maritime.com/](https://www.seatrade-maritime.com/) | Direct RSS / Site ✅ | — |
| 45 | 24 | Splash247 | [https://splash247.com/](https://splash247.com/) | Direct RSS / Site ✅ | — |
| 46 | 25 | The Business Times Singapore | [https://www.businesstimes.com.sg/](https://www.businesstimes.com.sg/) | Indexed Portal 🔍 | — |
| 47 | 26 | The Business Times（澳洲） | [https://www.businessnewsaustralia.com/](https://www.businessnewsaustralia.com/) | Indexed Portal 🔍 | — |
| 48 | 27 | The Guardian | [https://www.theguardian.com/](https://www.theguardian.com/) | Indexed Portal 🔍 | — |
| 49 | 28 | The Korea Economic Daily | [https://www.kedglobal.com/](https://www.kedglobal.com/) | Indexed Portal 🔍 | — |
| 50 | 29 | The Korea Herald | [https://www.koreaherald.com/](https://www.koreaherald.com/) | Direct RSS / Site ✅ | — |
| 51 | 30 | The Straits Times | [https://www.straitstimes.com/](https://www.straitstimes.com/) | Indexed Portal 🔍 | — |
| 52 | 31 | The Wall Street Journal | [https://www.wsj.com/](https://www.wsj.com/) | Indexed Portal 🔍 | — |
| 53 | 32 | Vietnam Investment Review | [https://vir.com.vn/](https://vir.com.vn/) | Indexed Portal 🔍 | — |
| 54 | 33 | CleanTechnica（Wind Energy） | [https://cleantechnica.com/category/clean-power/wind-energy/feed/](https://cleantechnica.com/category/clean-power/wind-energy/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 55 | 34 | EnergyConnects | [https://www.energyconnects.com/rss.xml](https://www.energyconnects.com/rss.xml) | Direct Feed ✅ | RSS 訂閱源 |
| 56 | 35 | NS Energy | [https://www.nsenergybusiness.com/feed/](https://www.nsenergybusiness.com/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 57 | 36 | Carbon Brief | [https://www.carbonbrief.org/feed/](https://www.carbonbrief.org/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 58 | 37 | Canary Media | [https://www.canarymedia.com/rss/](https://www.canarymedia.com/rss/) | Direct Feed ✅ | RSS 訂閱源 |
| 59 | 38 | Heatmap News | [https://heatmap.news/feeds/feed.rss](https://heatmap.news/feeds/feed.rss) | Direct Feed ✅ | RSS 訂閱源 |
| 60 | 39 | Inside Climate News（Offshore Wind） | [https://insideclimatenews.org/tags/offshore-wind/feed/](https://insideclimatenews.org/tags/offshore-wind/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 61 | 40 | The New York Times（Climate） | [https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml](https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml) | Direct Feed ✅ | RSS 訂閱源 |
| 62 | 41 | The Japan Times | [https://www.japantimes.co.jp/feed/](https://www.japantimes.co.jp/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 63 | 42 | Yonhap News 聯合通訊社（韓國） | [https://www.yna.co.kr/rss/news.xml](https://www.yna.co.kr/rss/news.xml) | Direct Feed ✅ | RSS 訂閱源 |
| 64 | 43 | Segye Ilbo 世界日報（韓國） | [https://www.segye.com/Articles/RSSList/segye_recent.xml](https://www.segye.com/Articles/RSSList/segye_recent.xml) | Direct Feed ✅ | RSS 訂閱源 |
| 65 | 44 | NHK News | [https://www3.nhk.or.jp/rss/news/cat0.xml](https://www3.nhk.or.jp/rss/news/cat0.xml) | Direct Feed ✅ | RSS 訂閱源 |
| 66 | 45 | 日経xTECH | [https://xtech.nikkei.com/rss/xtech-ene.rdf](https://xtech.nikkei.com/rss/xtech-ene.rdf) | Direct Feed ✅ | RSS 訂閱源 |
| 67 | 46 | ETNews 전자신문（韓國） | [https://rss.etnews.com/Section901.xml](https://rss.etnews.com/Section901.xml) | Direct Feed ✅ | RSS 訂閱源 |
| 68 | 47 | Hankyung 韓國經濟新聞 | [https://hankyung.com/feed/all-news](https://hankyung.com/feed/all-news) | Direct Feed ✅ | RSS 訂閱源 |
| 69 | 48 | Money Today（韓國） | [https://rss.mt.co.kr/mt_news.xml](https://rss.mt.co.kr/mt_news.xml) | Direct Feed ✅ | — |
| 70 | 49 | Electric Times（韓國） | [https://electimes.com/](https://electimes.com/) | Direct RSS / Site ✅ | RSS 訂閱源 |
| 71 | 50 | E2 News（韓國） | [https://e2news.com/](https://e2news.com/) | Direct RSS / Site ✅ | — |
| 72 | 51 | Energy Daily（韓國） | [https://cdn.energydaily.co.kr/](https://cdn.energydaily.co.kr/) | Direct RSS / Site ✅ | — |
| 73 | 52 | Latitude Media | [https://www.latitudemedia.com/feed/](https://www.latitudemedia.com/feed/) | Direct Feed ✅ | — |
| 74 | 53 | Smart Japan（スマートジャパン） | [https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml](https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml) | Direct Feed ✅ | — |
| 75 | 54 | 環境ビジネス online | [https://kankyo-business.jp/](https://kankyo-business.jp/) | Indexed Portal 🔍 | — |
| 76 | 55 | 에너지경제신문（Energy Economics News，韓國） | [https://ekn.kr/](https://ekn.kr/) | Indexed Portal 🔍 | — |
| 77 | 56 | 시사저널e（Sisa Journal-e，韓國） | [https://sidae.com/](https://sidae.com/) | Indexed Portal 🔍 | — |
| 78 | 57 | 뉴스타파（Newstapa，韓國） | [https://newstapa.org/](https://newstapa.org/) | Direct RSS / Site ✅ | — |
| 79 | 58 | Korea.kr（韓國政府政策簡報） | [https://korea.kr/](https://korea.kr/) | Indexed Portal 🔍 | — |
| 80 | 59 | Renewables Now | [https://renewablesnow.com/](https://renewablesnow.com/) | Indexed Portal 🔍 | — |
| 81 | 60 | BusinessGreen | [https://www.businessgreen.com/](https://www.businessgreen.com/) | Indexed Portal 🔍 | — |
| 82 | 61 | Energy Live News | [https://www.energylivenews.com/](https://www.energylivenews.com/) | Indexed Portal 🔍 | — |
| 83 | 62 | Electrek RSS | [https://electrek.co/feed/](https://electrek.co/feed/) | Direct Feed ✅ | — |
| 84 | 63 | Hydrogen Insight | [https://www.hydrogeninsight.com/](https://www.hydrogeninsight.com/) | Indexed Portal 🔍 | — |
| 85 | 64 | Renewable Energy Magazine | [https://www.renewableenergymagazine.com/](https://www.renewableenergymagazine.com/) | Indexed Portal 🔍 | — |
| 86 | 65 | The Energy Mix | [https://www.theenergymix.com/](https://www.theenergymix.com/) | Indexed Portal 🔍 | — |
| 87 | 66 | Today Energy 투데이에너지（韓國）RSS | [https://www.todayenergy.kr/rss/allArticle.xml](https://www.todayenergy.kr/rss/allArticle.xml) | Direct Feed ✅ | — |
| 88 | 67 | Energy News 에너지신문（韓國）RSS | [https://www.energy-news.co.kr/rss/allArticle.xml](https://www.energy-news.co.kr/rss/allArticle.xml) | Direct Feed ✅ | — |
| 89 | 68 | Electric Times 전기신문（韓國）RSS | [https://www.electimes.com/rss/allArticle.xml](https://www.electimes.com/rss/allArticle.xml) | Direct Feed ✅ | — |
| 90 | 69 | E2 News 이투뉴스（韓國）RSS | [https://www.e2news.com/rss/allArticle.xml](https://www.e2news.com/rss/allArticle.xml) | Direct Feed ✅ | — |
| 91 | 70 | Euractiv | [https://www.euractiv.com/](https://www.euractiv.com/) | Indexed Portal 🔍 | — |
| 92 | 71 | E&E News | [https://www.eenews.net/](https://www.eenews.net/) | Indexed Portal 🔍 | — |
| 93 | 72 | Grist | [https://grist.org/](https://grist.org/) | Indexed Portal 🔍 | — |
| 94 | 73 | Climate Home News | [https://www.climatechangenews.com/](https://www.climatechangenews.com/) | Indexed Portal 🔍 | — |
| 95 | 74 | edie | [https://www.edie.net/](https://www.edie.net/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際刊物-再生能源):** **74 links** *(Category running count / 分類累計: 95 / 142)*

### 13.6 International Publications - Marine Engineering / 國際刊物-海事工程刊物 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 96 | 1 | Ocean News & Technology | [https://www.oceannews.com/](https://www.oceannews.com/) | Direct RSS / Site ✅ | — |
| 97 | 2 | Offshore Energy | [https://www.offshore-energy.biz/](https://www.offshore-energy.biz/) | Indexed Portal 🔍 | — |
| 98 | 3 | ROV Planet | [https://www.rovplanet.com/](https://www.rovplanet.com/) | Indexed Portal 🔍 | — |
| 99 | 4 | TradeWinds | [https://www.tradewindsnews.com/](https://www.tradewindsnews.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際刊物-海事工程刊物):** **4 links** *(Category running count / 分類累計: 99 / 142)*

### 13.7 International Publications - Electrical & Power Engineering / 國際刊物-電機工程刊物 (14 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 100 | 1 | Global Energy Monitor | [https://globalenergymonitor.org/](https://globalenergymonitor.org/) | Indexed Portal 🔍 | — |
| 101 | 2 | Offshore Technology | [https://www.offshore-technology.com/](https://www.offshore-technology.com/) | Direct RSS / Site ✅ | — |
| 102 | 3 | Power Engineering International | [https://www.powerengineeringint.com/](https://www.powerengineeringint.com/) | Indexed Portal 🔍 | — |
| 103 | 4 | Subsea World News | [https://www.subseaworldnews.com/](https://www.subseaworldnews.com/) | Indexed Portal 🔍 | — |
| 104 | 5 | T&D World | [https://www.tdworld.com/](https://www.tdworld.com/) | Direct RSS / Site ✅ | — |
| 105 | 6 | World Pipelines | [https://www.worldpipelines.com/](https://www.worldpipelines.com/) | Indexed Portal 🔍 | RSS 訂閱源 |
| 106 | 7 | Power Technology | [https://www.power-technology.com/feed/](https://www.power-technology.com/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 107 | 8 | Utility Dive | [https://www.utilitydive.com/feeds/news/](https://www.utilitydive.com/feeds/news/) | Direct Feed ✅ | RSS 訂閱源 |
| 108 | 9 | Energy-Storage.News | [https://www.energy-storage.news/feed/](https://www.energy-storage.news/feed/) | Direct Feed ✅ | — |
| 109 | 10 | POWER Magazine | [https://www.powermag.com/feed/](https://www.powermag.com/feed/) | Direct Feed ✅ | — |
| 110 | 11 | RTO Insider | [https://www.rtoinsider.com/feed/](https://www.rtoinsider.com/feed/) | Direct Feed ✅ | — |
| 111 | 12 | T&D World RSS | [https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D](https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D) | Direct Feed ✅ | — |
| 112 | 13 | Energy Central | [https://energycentral.com/](https://energycentral.com/) | Indexed Portal 🔍 | — |
| 113 | 14 | Power Engineering | [https://www.power-eng.com/](https://www.power-eng.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際刊物-電機工程刊物):** **14 links** *(Category running count / 分類累計: 113 / 142)*

### 13.8 International Publications - Offshore Wind / 國際刊物-離岸風電 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 114 | 1 | A Word About Wind | [https://www.awordaboutwind.com/](https://www.awordaboutwind.com/) | Indexed Portal 🔍 | — |
| 115 | 2 | OffshoreWIND.biz | [https://www.offshorewind.biz/](https://www.offshorewind.biz/) | Direct RSS / Site ✅ | — |
| 116 | 3 | Windtech International | [https://www.windtech-international.com/](https://www.windtech-international.com/) | Indexed Portal 🔍 | RSS 訂閱源 |
| 117 | 4 | World Wind Technology | [https://www.windpower-international.com/](https://www.windpower-international.com/) | Indexed Portal 🔍 | RSS 訂閱源 |

> **Subcategory Subtotal / 子分類小計 (國際刊物-離岸風電):** **4 links** *(Category running count / 分類累計: 117 / 142)*

### 13.9 International Wind Media - Global / 國際風電媒體 (15 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 118 | 1 | 4C Offshore | [https://www.4coffshore.com/](https://www.4coffshore.com/) | Indexed Portal 🔍 | — |
| 119 | 2 | New Energy World | [https://knowledge.energyinst.org/new-energy-world](https://knowledge.energyinst.org/new-energy-world) | Indexed Portal 🔍 | — |
| 120 | 3 | Ocean Energy Resources | [https://ocean-energyresources.com/](https://ocean-energyresources.com/) | Direct RSS / Site ✅ | — |
| 121 | 4 | Offshore Wind | [https://www.offshorewind.biz/](https://www.offshorewind.biz/) | Direct RSS / Site ✅ | — |
| 122 | 5 | Recharge News | [https://www.rechargenews.com/](https://www.rechargenews.com/) | Direct RSS / Site ✅ | — |
| 123 | 6 | Windpower Monthly | [https://www.windpowermonthly.com/](https://www.windpowermonthly.com/) | Direct RSS / Site ✅ | RSS 訂閱源 |
| 124 | 7 | REVE（Wind Energy & EV Review） | [https://www.evwind.es/feed](https://www.evwind.es/feed) | Direct Feed ✅ | RSS 訂閱源 |
| 125 | 8 | Windpowernl | [https://windpowernl.com/feed/](https://windpowernl.com/feed/) | Direct Feed ✅ | RSS 訂閱源 |
| 126 | 9 | Korea Wind Intelligence | [https://www.koreawindintel.com/rss/](https://www.koreawindintel.com/rss/) | Direct Feed ✅ | RSS 訂閱源 |
| 127 | 10 | Windpower Engineering | [https://feeds.feedburner.com/WindpowerEngineering](https://feeds.feedburner.com/WindpowerEngineering) | Direct Feed ✅ | RSS 訂閱源 |
| 128 | 11 | Windfair | [https://w3.windfair.net/wind-energy/news.rss](https://w3.windfair.net/wind-energy/news.rss) | Direct Feed ✅ | — |
| 129 | 12 | 4C Offshore－Global Offshore Renewables Map | [https://map.tgs4c.com/offshorewind/](https://map.tgs4c.com/offshorewind/) | Indexed Portal 🔍 | — |
| 130 | 13 | Recharge News RSS | [https://services.rechargenews.com/api/feed/rss](https://services.rechargenews.com/api/feed/rss) | Direct Feed ✅ | — |
| 131 | 14 | Windpower Monthly RSS | [https://www.windpowermonthly.com/rss/news](https://www.windpowermonthly.com/rss/news) | Direct Feed ✅ | RSS 訂閱源 |
| 132 | 15 | OffshoreWIND.biz Feed | [https://www.offshorewind.biz/feed/](https://www.offshorewind.biz/feed/) | Direct Feed ✅ | RSS 訂閱源 |

> **Subcategory Subtotal / 子分類小計 (國際風電媒體):** **15 links** *(Category running count / 分類累計: 132 / 142)*

### 13.10 International Wind Media - Americas / 國際風電媒體-美洲 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 133 | 1 | North American Windpower | [https://www.nawindpower.com/](https://www.nawindpower.com/) | Indexed Portal 🔍 | — |
| 134 | 2 | Wind Systems Magazine | [https://www.windsystemsmag.com/](https://www.windsystemsmag.com/) | Indexed Portal 🔍 | — |
| 135 | 3 | BNamericas | [https://www.bnamericas.com/](https://www.bnamericas.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際風電媒體-美洲):** **3 links** *(Category running count / 分類累計: 135 / 142)*

### 13.11 International Wind Media - Europe / 國際風電媒體-歐洲 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 136 | 1 | WindEurope | [https://windeurope.org/](https://windeurope.org/) | Direct RSS / Site ✅ | — |
| 137 | 2 | Windkraft-Journal | [https://www.windkraft-journal.de/](https://www.windkraft-journal.de/) | Indexed Portal 🔍 | RSS 訂閱源 |
| 138 | 3 | Korea JoongAng Daily | [https://koreajoongangdaily.joins.com/](https://koreajoongangdaily.joins.com/) | Indexed Portal 🔍 | — |
| 139 | 4 | Maeil Business Newspaper | [https://www.mk.co.kr/](https://www.mk.co.kr/) | Indexed Portal 🔍 | — |
| 140 | 5 | Maritime Executive | [https://maritime-executive.com/](https://maritime-executive.com/) | Direct RSS / Site ✅ | — |
| 141 | 6 | Montel News | [https://montel.energy/](https://montel.energy/) | Indexed Portal 🔍 | — |
| 142 | 7 | Nikkei Asia 日經亞洲 | [https://asia.nikkei.com/](https://asia.nikkei.com/) | Direct RSS / Site ✅ | — |

> **Subcategory Subtotal / 子分類小計 (國際風電媒體-歐洲):** **7 links** *(Category running count / 分類累計: 142 / 142)*

## 14. International Associations & Research / 國際協會 — 112 links (108 unique URLs)

### 14.1 International Energy Market Research & Analysts / 國際市場研究機構-能源 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | Wood Mackenzie | [https://www.woodmac.com/](https://www.woodmac.com/) | Indexed Portal 🔍 | — |
| 2 | 2 | Rystad Energy | [https://www.rystadenergy.com/](https://www.rystadenergy.com/) | Indexed Portal 🔍 | — |
| 3 | 3 | BloombergNEF | [https://about.bnef.com/](https://about.bnef.com/) | Direct RSS / Site ✅ | — |
| 4 | 4 | Ember | [https://ember-energy.org/](https://ember-energy.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 5 | 5 | Aurora Energy Research | [https://auroraer.com/](https://auroraer.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 6 | 6 | Westwood Global Energy | [https://www.westwoodenergy.com/](https://www.westwoodenergy.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 7 | 7 | Carbon Tracker Initiative | [https://carbontracker.org/](https://carbontracker.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 8 | 8 | GlobalData | [https://www.globaldata.com/](https://www.globaldata.com/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 9 | 9 | Fraunhofer ISE | [https://www.ise.fraunhofer.de/](https://www.ise.fraunhofer.de/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (國際市場研究機構-能源):** **9 links** *(Category running count / 分類累計: 9 / 112)*

### 14.2 International Associations - Oceania / 國際協會-大洋洲 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 10 | 1 | Smart Energy Council | [https://smartenergy.org.au/](https://smartenergy.org.au/) | Indexed Portal 🔍 | — |
| 11 | 2 | Sustainable Energy Association of New Zealand（SEANZ） | [https://seanz.org.nz/](https://seanz.org.nz/) | Indexed Portal 🔍 | — |
| 12 | 3 | Clean Energy Council（CEC） | [https://cleanenergycouncil.org.au/](https://cleanenergycouncil.org.au/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-大洋洲):** **3 links** *(Category running count / 分類累計: 12 / 112)*

### 14.3 International Associations - North America / 國際協會-北美 (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 13 | 1 | Business Network for Offshore Wind | [https://www.offshorewindus.org/](https://www.offshorewindus.org/) | Indexed Portal 🔍 | — |
| 14 | 2 | Canadian Renewable Energy Association（CanREA） | [https://renewablesassociation.ca/](https://renewablesassociation.ca/) | Indexed Portal 🔍 | — |
| 15 | 3 | American Clean Power Association（ACP） | [https://cleanpower.org/](https://cleanpower.org/) | Indexed Portal 🔍 | — |
| 16 | 4 | American Council on Renewable Energy（ACORE） | [https://acore.org/](https://acore.org/) | Indexed Portal 🔍 | — |
| 17 | 5 | National Offshore Wind R&D Consortium | [https://nationaloffshorewind.org/](https://nationaloffshorewind.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 18 | 6 | Regional Wildlife Science Collaborative for Offshore Wind（RWSC） | [https://rwsc.org/](https://rwsc.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 19 | 7 | Bureau of Ocean Energy Management（BOEM） | [https://www.boem.gov/](https://www.boem.gov/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 20 | 8 | Solar Energy Industries Association（SEIA） | [https://seia.org/](https://seia.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 21 | 9 | Asociación Mexicana de Energía Eólica（AMDEE） | [https://amdee.org/](https://amdee.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (國際協會-北美):** **9 links** *(Category running count / 分類累計: 21 / 112)*

### 14.4 International Associations - Global Energy / 國際協會-全球 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 22 | 1 | International Windship Association（IWSA） | [https://www.wind-ship.org/](https://www.wind-ship.org/) | Indexed Portal 🔍 | — |
| 23 | 2 | 全球風能理事會（Global Wind Energy Council） | [https://www.gwec.net/](https://www.gwec.net/) | Direct RSS / Site ✅ | — |
| 24 | 3 | 國際風能組織（Global Wind Organisation） | [https://www.globalwindsafety.org/](https://www.globalwindsafety.org/) | Indexed Portal 🔍 | — |
| 25 | 4 | 世界風能協會（World Wind Energy Association） | [https://wwindea.org/](https://wwindea.org/) | Indexed Portal 🔍 | — |
| 26 | 5 | 歐洲風能協會（WindEurope） | [https://windeurope.org/](https://windeurope.org/) | Direct RSS / Site ✅ | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球):** **5 links** *(Category running count / 分類累計: 26 / 112)*

### 14.5 International Associations - Global Solar / 國際協會-全球太陽能 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 27 | 1 | SolarPower Europe | [https://www.solarpowereurope.org/](https://www.solarpowereurope.org/) | Indexed Portal 🔍 | — |
| 28 | 2 | Global Solar Council（GSC） | [https://www.globalsolarcouncil.org/](https://www.globalsolarcouncil.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球太陽能):** **2 links** *(Category running count / 分類累計: 28 / 112)*

### 14.6 International Associations - Global Hydropower / 國際協會-全球水力發電 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 29 | 1 | International Hydropower Association（IHA） | [https://www.hydropower.org/](https://www.hydropower.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球水力發電):** **1 links** *(Category running count / 分類累計: 29 / 112)*

### 14.7 International Associations - Global Renewables / 國際協會-全球再生能源 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 30 | 1 | REN21（Renewable Energy Policy Network for the 21st Century） | [https://www.ren21.net/](https://www.ren21.net/) | Indexed Portal 🔍 | — |
| 31 | 2 | International Renewable Energy Agency（IRENA） | [https://www.irena.org/](https://www.irena.org/) | Indexed Portal 🔍 | — |
| 32 | 3 | International Energy Agency（IEA） | [https://www.iea.org/](https://www.iea.org/) | Indexed Portal 🔍 | — |
| 33 | 4 | Global Renewables Alliance（GRA） | [https://globalrenewablesalliance.org/](https://globalrenewablesalliance.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球再生能源):** **4 links** *(Category running count / 分類累計: 33 / 112)*

### 14.8 International Associations - Global Geothermal / 國際協會-全球地熱能源 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 34 | 1 | International Geothermal Association（IGA） | [https://www.geothermal-energy.org/](https://www.geothermal-energy.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球地熱能源):** **1 links** *(Category running count / 分類累計: 34 / 112)*

### 14.9 International Associations - Global Wind / 國際協會-全球風能 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 35 | 1 | Global Wind Energy Council（GWEC） | [https://www.gwec.net/](https://www.gwec.net/) | Direct RSS / Site ✅ | — |
| 36 | 2 | GWEC 新聞 RSS | [https://www.gwec.net/gwec-news/rss.xml](https://www.gwec.net/gwec-news/rss.xml) | Direct Feed ✅ | 【新增-待審閱】RSS 訂閱源 |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球風能):** **2 links** *(Category running count / 分類累計: 36 / 112)*

### 14.10 International Associations - Global Floating Wind / 國際協會-全球浮式風電 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 37 | 1 | World Forum Offshore Wind－Floating Offshore Wind Committee | [https://wfo-global.org/](https://wfo-global.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球浮式風電):** **1 links** *(Category running count / 分類累計: 37 / 112)*

### 14.11 International Associations - Global Hydrogen / 國際協會-全球氫能 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 38 | 1 | Green Hydrogen Organisation（GH2） | [https://gh2.org/](https://gh2.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球氫能):** **1 links** *(Category running count / 分類累計: 38 / 112)*

### 14.12 International Associations - Global Energy Storage / 國際協會-全球儲能 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 39 | 1 | Long Duration Energy Storage Council（LDES Council） | [https://www.ldescouncil.com/](https://www.ldescouncil.com/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球儲能):** **1 links** *(Category running count / 分類累計: 39 / 112)*

### 14.13 International Associations - Global Offshore Wind / 國際協會-全球離岸風電 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 40 | 1 | World Forum Offshore Wind（WFO） | [https://wfo-global.org/](https://wfo-global.org/) | Indexed Portal 🔍 | — |
| 41 | 2 | Ocean Energy Pathway（OEP） | [https://oceanenergypathway.org/](https://oceanenergypathway.org/) | Indexed Portal 🔍 | — |
| 42 | 3 | Global Offshore Wind Alliance（GOWA） | [https://globaloffshorewindalliance.org/](https://globaloffshorewindalliance.org/) | Indexed Portal 🔍 | — |
| 43 | 4 | Global Offshore Wind Alliance（GOWA） | [https://gowa-energy.org/](https://gowa-energy.org/) | Indexed Portal 🔍 | 【新增-待審閱】IRENA／丹麥／GWEC 發起之全球離岸風電聯盟 |
| 44 | 5 | Ocean Energy Systems（IEA-OES） | [https://www.ocean-energy-systems.org/](https://www.ocean-energy-systems.org/) | Indexed Portal 🔍 | 【新增-待審閱】IEA 海洋能源系統技術合作計畫 |
| 45 | 6 | G+ Global Offshore Wind Health and Safety Organisation | [https://www.gplusoffshorewind.com/](https://www.gplusoffshorewind.com/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電健康安全組織（RSS feed Used） |
| 46 | 7 | Tethys（PNNL） | [https://tethys.pnnl.gov/](https://tethys.pnnl.gov/) | Indexed Portal 🔍 | 【新增-待審閱】風能與海洋能環境效應知識庫（RSS feed Used） |

> **Subcategory Subtotal / 子分類小計 (國際協會-全球離岸風電):** **7 links** *(Category running count / 分類累計: 46 / 112)*

### 14.14 International Associations - Asia / 國際協會-亞洲 (11 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 47 | 1 | 韓國風力產業協會（Korea Wind Energy Industry Association） | [https://www.kweia.or.kr/](https://www.kweia.or.kr/) | Indexed Portal 🔍 | — |
| 48 | 2 | Korea Offshore Wind Power Association（KOWPA） | [https://www.kowpa.or.kr/](https://www.kowpa.or.kr/) | Indexed Portal 🔍 | — |
| 49 | 3 | Japan Photovoltaic Energy Association（JPEA） | [https://www.jpea.gr.jp/](https://www.jpea.gr.jp/) | Indexed Portal 🔍 | — |
| 50 | 4 | Indian Wind Energy Association（InWEA） | [https://www.inwea.org/](https://www.inwea.org/) | Indexed Portal 🔍 | — |
| 51 | 5 | Indian Wind Turbine Manufacturers Association（IWTMA） | [https://www.indianwindpower.com/](https://www.indianwindpower.com/) | Indexed Portal 🔍 | — |
| 52 | 6 | 中國風能協會（China Wind Energy Association） | [https://www.cwea.org.cn/](https://www.cwea.org.cn/) | Indexed Portal 🔍 | — |
| 53 | 7 | Chinese Renewable Energy Industries Association（CREIA） | [https://www.creia.net/](https://www.creia.net/) | Indexed Portal 🔍 | — |
| 54 | 8 | 再生可能エネルギー研究所（Renewable Energy Institute） | [https://renewable-ei.org/](https://renewable-ei.org/) | Indexed Portal 🔍 | — |
| 55 | 9 | 日本風力發電協會（Japan Wind Power Association） | [https://jwpa.jp/en/](https://jwpa.jp/en/) | Indexed Portal 🔍 | — |
| 56 | 10 | 日本風能學會（Japan Wind Energy Association） | [https://jwea.or.jp/](https://jwea.or.jp/) | Indexed Portal 🔍 | — |
| 57 | 11 | 亞洲風能協會（Asia Wind Energy Association） | [https://asiawind.org/](https://asiawind.org/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-亞洲):** **11 links** *(Category running count / 分類累計: 57 / 112)*

### 14.15 International Associations - South America / 國際協會-南美 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 58 | 1 | ABEEólica（巴西風能協會） | [https://abeeolica.org.br/](https://abeeolica.org.br/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 59 | 2 | ACERA（智利再生能源協會） | [https://acera.cl/](https://acera.cl/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (國際協會-南美):** **2 links** *(Category running count / 分類累計: 59 / 112)*

### 14.16 International Associations - United Kingdom / 國際協會-英國 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 60 | 1 | RenewableUK | [https://www.renewableuk.com/](https://www.renewableuk.com/) | Indexed Portal 🔍 | — |
| 61 | 2 | Offshore Wind Industry Council（OWIC） | [https://www.owic.org.uk/](https://www.owic.org.uk/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 62 | 3 | Offshore Renewables Joint Industry Programme（ORJIP） | [https://www.orjip.org.uk/](https://www.orjip.org.uk/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 63 | 4 | Supergen Offshore Renewable Energy Hub | [https://www.supergen-ore.net/](https://www.supergen-ore.net/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 64 | 5 | Offshore Energies UK（OEUK） | [https://oeuk.org.uk/](https://oeuk.org.uk/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 65 | 6 | The Crown Estate | [https://www.thecrownestate.co.uk/](https://www.thecrownestate.co.uk/) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (國際協會-英國):** **6 links** *(Category running count / 分類累計: 65 / 112)*

### 14.17 International Associations - Maritime & Shipping / 國際協會-海事 (11 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 66 | 1 | International Ship Managers' Association（InterManager） | [https://www.intermanager.org/](https://www.intermanager.org/) | Indexed Portal 🔍 | — |
| 67 | 2 | 國際海事承包商協會(IMCA) | [https://www.imca-int.com/](https://www.imca-int.com/) | Indexed Portal 🔍 | — |
| 68 | 3 | The Institute of Marine Engineering, Science and Technology（IMarEST） | [https://www.imarest.org/](https://www.imarest.org/) | Indexed Portal 🔍 | — |
| 69 | 4 | International Chamber of Shipping（ICS） | [https://www.ics-shipping.org/](https://www.ics-shipping.org/) | Indexed Portal 🔍 | — |
| 70 | 5 | International Association of Ports and Harbors（IAPH） | [https://www.iaphworldports.org/](https://www.iaphworldports.org/) | Indexed Portal 🔍 | — |
| 71 | 6 | International Association of Marine Aids to Navigation and Lighthouse Authorities（IALA） | [https://www.iala-aism.org/](https://www.iala-aism.org/) | Indexed Portal 🔍 | — |
| 72 | 7 | International Marine Electronics Companies（CIRM） | [https://www.cirm.org/](https://www.cirm.org/) | Indexed Portal 🔍 | — |
| 73 | 8 | BIMCO | [https://www.bimco.org/](https://www.bimco.org/) | Indexed Portal 🔍 | — |
| 74 | 9 | Association for Materials Protection and Performance（AMPP） | [https://www.ampp.org/](https://www.ampp.org/) | Indexed Portal 🔍 | — |
| 75 | 10 | International Association of Drilling Contractors（IADC） | [https://iadc.org/](https://iadc.org/) | Indexed Portal 🔍 | — |
| 76 | 11 | International Association of Classification Societies（IACS） | [https://iacs.org.uk/](https://iacs.org.uk/) | Indexed Portal 🔍 | — |

> **Subcategory Subtotal / 子分類小計 (國際協會-海事):** **11 links** *(Category running count / 分類累計: 76 / 112)*

### 14.18 International Associations - Europe / 國際協會-歐洲 (31 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 77 | 1 | German Wind Energy Association | [https://www.wind-energie.de/](https://www.wind-energie.de/) | Indexed Portal 🔍 | — |
| 78 | 2 | Bundesverband Windenergie（BWE） | [https://www.wind-energie.de/](https://www.wind-energie.de/) | Indexed Portal 🔍 | — |
| 79 | 3 | Polish Wind Energy Association（PWEA） | [https://www.psew.pl/](https://www.psew.pl/) | Indexed Portal 🔍 | — |
| 80 | 4 | Netherlands Wind Energy Association | [https://www.nwea.nl/](https://www.nwea.nl/) | Indexed Portal 🔍 | — |
| 81 | 5 | Norwegian Energy Partners（NORWEP） | [https://www.norwep.com/](https://www.norwep.com/) | Indexed Portal 🔍 | — |
| 82 | 6 | Norwegian Offshore Wind | [https://www.norwegianoffshorewind.no/](https://www.norwegianoffshorewind.no/) | Indexed Portal 🔍 | — |
| 83 | 7 | NedZero（Netherlands Energy Association） | [https://www.nedzero.nl/](https://www.nedzero.nl/) | Indexed Portal 🔍 | — |
| 84 | 8 | France Renouvelables | [https://www.france-renouvelables.fr/](https://www.france-renouvelables.fr/) | Indexed Portal 🔍 | — |
| 85 | 9 | Fornybar Norge | [https://www.fornybarnorge.no/](https://www.fornybarnorge.no/) | Indexed Portal 🔍 | — |
| 86 | 10 | Associazione delle Energie Rinnovabili Offshore（AERO） | [https://www.associazioneaero.it/](https://www.associazioneaero.it/) | Indexed Portal 🔍 | — |
| 87 | 11 | Wind Energy Ireland | [https://windenergyireland.com/](https://windenergyireland.com/) | Indexed Portal 🔍 | — |
| 88 | 12 | Swedish Wind Energy Association | [https://svenskvindenergi.org/](https://svenskvindenergi.org/) | Indexed Portal 🔍 | — |
| 89 | 13 | Polish Offshore Wind Industry Chamber（PIMEW） | [https://pimew.pl/](https://pimew.pl/) | Indexed Portal 🔍 | — |
| 90 | 14 | Green Power Denmark | [https://greenpowerdenmark.dk/](https://greenpowerdenmark.dk/) | Indexed Portal 🔍 | — |
| 91 | 15 | Bundesverband der Windparkbetreiber Offshore（BWO） | [https://bwo-offshorewind.de/](https://bwo-offshorewind.de/) | Indexed Portal 🔍 | — |
| 92 | 16 | Ocean Energy Europe | [https://www.oceanenergy-europe.eu/](https://www.oceanenergy-europe.eu/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 93 | 17 | Offshore Coalition for Energy & Nature（OCEaN） | [https://offshore-coalition.eu/](https://offshore-coalition.eu/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 94 | 18 | German Offshore Wind Energy Foundation | [https://www.offshore-stiftung.de/en](https://www.offshore-stiftung.de/en) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 95 | 19 | VDMA（Power Systems） | [https://www.vdma.org/](https://www.vdma.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 96 | 20 | WAB e.V.（德國離岸風電產業網絡） | [https://www.wab.net/](https://www.wab.net/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 97 | 21 | ANEV（義大利風能協會） | [https://www.anev.org/](https://www.anev.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 98 | 22 | Elettricità Futura（義大利） | [https://www.elettricitafutura.it/](https://www.elettricitafutura.it/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 99 | 23 | Suisse Eole（瑞士風能協會） | [https://www.suisse-eole.ch/](https://www.suisse-eole.ch/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 100 | 24 | IG Windkraft（奧地利風能協會） | [https://www.igwindkraft.at/](https://www.igwindkraft.at/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 101 | 25 | Hellenic Wind Energy Association（希臘） | [https://eletaen.gr/](https://eletaen.gr/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 102 | 26 | Eurelectric | [https://www.eurelectric.org/](https://www.eurelectric.org/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 103 | 27 | ENTSO-E | [https://www.entsoe.eu/](https://www.entsoe.eu/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 104 | 28 | EASE（歐洲儲能協會） | [https://ease-storage.eu/](https://ease-storage.eu/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 105 | 29 | Hydrogen Europe | [https://hydrogeneurope.eu/](https://hydrogeneurope.eu/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 106 | 30 | 歐盟執委會能源總署 | [https://energy.ec.europa.eu/](https://energy.ec.europa.eu/) | Indexed Portal 🔍 | 【新增-待審閱】 |
| 107 | 31 | WavEC Offshore Renewables（葡萄牙） | [https://www.wavec.org/en](https://www.wavec.org/en) | Indexed Portal 🔍 | 【新增-待審閱】 |

> **Subcategory Subtotal / 子分類小計 (國際協會-歐洲):** **31 links** *(Category running count / 分類累計: 107 / 112)*

### 14.19 International Environment - Research Databases / 國際環境-研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 108 | 1 | ICES | [https://www.ices.dk/](https://www.ices.dk/) | Indexed Portal 🔍 | 【新增-待審閱】海洋生態與漁業科學建議 |
| 109 | 2 | Tethys（PNNL） | [https://tethys.pnnl.gov/](https://tethys.pnnl.gov/) | Indexed Portal 🔍 | 【新增-待審閱】風能與海洋能環境影響資料庫（已見於：國際協會、RSS feed Used） |

> **Subcategory Subtotal / 子分類小計 (國際環境-研究):** **2 links** *(Category running count / 分類累計: 109 / 112)*

### 14.20 International Environment - Conservation Organizations / 國際環境-組織 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 110 | 1 | Whale and Dolphin Conservation | [https://uk.whales.org/](https://uk.whales.org/) | Indexed Portal 🔍 | 【新增-待審閱】鯨豚保育與水下噪音 |
| 111 | 2 | BirdLife International | [https://www.birdlife.org/](https://www.birdlife.org/) | Indexed Portal 🔍 | 【新增-待審閱】鳥類保育與風電影響 |
| 112 | 3 | IUCN | [https://www.iucn.org/](https://www.iucn.org/) | Indexed Portal 🔍 | 【新增-待審閱】物種與生態保育資料 |

> **Subcategory Subtotal / 子分類小計 (國際環境-組織):** **3 links** *(Category running count / 分類累計: 112 / 112)*

## 15. Taiwan O&M & Asset Management / 台灣運維資產管理 — 22 links (22 unique URLs)

### 15.1 Taiwan O&M - Asset Owners & Operators / 台灣運維-業主營運 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | Ørsted 台灣 | [https://orsted.tw/](https://orsted.tw/) | Indexed Portal 🔍 | 【新增-待審閱】大彰化風場運維與安全更新（已見於：台灣ppa/cppa、台灣風場/開發商/股東、RSS feed Used、2026/11/30新增） |
| 2 | 2 | 海龍離岸風電 | [https://hailongoffshorewind.com/](https://hailongoffshorewind.com/) | Indexed Portal 🔍 | 【新增-待審閱】海龍風場建設與營運動態（已見於：台灣風場/開發商/股東、RSS feed Used、2026/11/30新增） |
| 3 | 3 | 允能離岸風場（雲林） | [https://www.yunlin-offshore.com/](https://www.yunlin-offshore.com/) | Indexed Portal 🔍 | 【新增-待審閱】雲林風場運維與安全更新（已見於：台灣風場/開發商/股東、RSS feed Used、2026/11/30新增） |
| 4 | 4 | 台電離岸風力發電第二期 | [https://tpc-offshorewind-p2.tw/](https://tpc-offshorewind-p2.tw/) | Indexed Portal 🔍 | 【新增-待審閱】台電二期專案進度與運維（已見於：台灣風場/開發商/股東、RSS feed Used、2026/11/30新增） |

> **Subcategory Subtotal / 子分類小計 (台灣運維-業主營運):** **4 links** *(Category running count / 分類累計: 4 / 22)*

### 15.2 Taiwan O&M - Service Providers / 台灣運維-服務商 (6 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 5 | 1 | Taiwan Offshore Wind Farm Services（TOWSC） | [https://www.linkedin.com/company/towsc/](https://www.linkedin.com/company/towsc/) | Indexed Portal 🔍 | 【新增-待審閱】台灣離岸風場運維服務（網址請確認）（已見於：台灣媒體/刊物、台灣供應鏈、台灣協會/政府/智庫） |
| 6 | 2 | CWind | [https://www.cwind.global/](https://www.cwind.global/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電運維、船舶支援（已見於：台灣供應鏈） |
| 7 | 3 | Deutsche Windtechnik | [https://www.deutsche-windtechnik.com/](https://www.deutsche-windtechnik.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機維修與技術服務（已見於：台灣供應鏈） |
| 8 | 4 | Swire Renewable Energy | [https://www.swire-renewable-energy.com/](https://www.swire-renewable-energy.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機維修、葉片維護（已見於：台灣供應鏈） |
| 9 | 5 | Vento Energy Support | [https://www.ventoenergy.com/](https://www.ventoenergy.com/) | Indexed Portal 🔍 | 【新增-待審閱】風場技術及維運支援（已見於：台灣供應鏈） |
| 10 | 6 | PEAK Wind | [https://www.peak-wind.com/](https://www.peak-wind.com/) | Indexed Portal 🔍 | 【新增-待審閱】資產管理與技術顧問（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (台灣運維-服務商):** **6 links** *(Category running count / 分類累計: 10 / 22)*

### 15.3 Taiwan O&M - Talent & Safety Training / 台灣運維-人才安全 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 11 | 1 | 臺灣風能訓練 TIWTC | [https://www.tiwtc.com/](https://www.tiwtc.com/) | Indexed Portal 🔍 | 【新增-待審閱】GWO安全訓練與葉片維修訓練（已見於：台灣供應鏈） |
| 12 | 2 | Global Wind Organisation GWO | [https://www.globalwindsafety.org/](https://www.globalwindsafety.org/) | Indexed Portal 🔍 | 【新增-待審閱】風電安全訓練標準與事故統計（已見於：國際協會） |
| 13 | 3 | 海洋科技產業創新專區 MTIC | [https://www.mtic.org.tw/](https://www.mtic.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海事人才培訓與運維供應鏈（已見於：台灣供應鏈、RSS feed Used、2026/11/30新增） |

> **Subcategory Subtotal / 子分類小計 (台灣運維-人才安全):** **3 links** *(Category running count / 分類累計: 13 / 22)*

### 15.4 International O&M - Turbine OEMs / 國際運維-OEM (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 14 | 1 | Vestas | [https://www.vestas.com/](https://www.vestas.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機服務、維運合約及備品（已見於：台灣供應鏈） |
| 15 | 2 | Siemens Gamesa | [https://www.siemensgamesa.com/](https://www.siemensgamesa.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機服務與葉片問題通報（已見於：台灣供應鏈） |
| 16 | 3 | GE Vernova | [https://www.gevernova.com/](https://www.gevernova.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機服務與數位監測（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (國際運維-OEM):** **3 links** *(Category running count / 分類累計: 16 / 22)*

### 15.5 International O&M - Blade Robotics & Monitoring Tech / 國際運維-技術 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | ONYX InSight | [https://www.onyxinsight.com/](https://www.onyxinsight.com/) | Indexed Portal 🔍 | 【新增-待審閱】預測性維護與風機狀態監測 |
| 18 | 2 | Rope Robotics | [https://www.roperobotics.com/](https://www.roperobotics.com/) | Indexed Portal 🔍 | 【新增-待審閱】葉片維修機器人 |
| 19 | 3 | Aerones | [https://www.aerones.com/](https://www.aerones.com/) | Indexed Portal 🔍 | 【新增-待審閱】葉片檢查與維修機器人 |
| 20 | 4 | BladeBUG | [https://www.bladebug.com/](https://www.bladebug.com/) | Indexed Portal 🔍 | 【新增-待審閱】葉片檢查機器人 |

> **Subcategory Subtotal / 子分類小計 (國際運維-技術):** **4 links** *(Category running count / 分類累計: 20 / 22)*

### 15.6 International O&M - Research & Benchmarking / 國際運維-研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 21 | 1 | ORE Catapult | [https://ore.catapult.org.uk/](https://ore.catapult.org.uk/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電運維創新、可靠度與數位化研究 |
| 22 | 2 | Wood Mackenzie | [https://www.woodmac.com/](https://www.woodmac.com/) | Indexed Portal 🔍 | 【新增-待審閱】風電運維成本與資產績效分析（已見於：國際協會） |

> **Subcategory Subtotal / 子分類小計 (國際運維-研究):** **2 links** *(Category running count / 分類累計: 22 / 22)*

## 16. Taiwan Critical Materials & Manufacturing / 台灣關鍵原料製造 — 26 links (26 unique URLs)

### 16.1 Taiwan Critical Materials - Government & Trade Agencies / 台灣原料-政府 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 經濟部產業發展署 | [https://www.moeaidb.gov.tw/](https://www.moeaidb.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】產業政策、國產化與製造業輔導 |
| 2 | 2 | 經濟部國際貿易署 | [https://www.trade.gov.tw/](https://www.trade.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】出口管制、貿易政策及關稅資訊 |
| 3 | 3 | 經濟部貿易調查委員會 | [https://www.moeaitc.gov.tw/](https://www.moeaitc.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】反傲銷、平衡稅調查案件 |
| 4 | 4 | 財政部關務署 | [https://web.customs.gov.tw/](https://web.customs.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】進出口統計與關稅（網址請確認） |

> **Subcategory Subtotal / 子分類小計 (台灣原料-政府):** **4 links** *(Category running count / 分類累計: 4 / 26)*

### 16.2 Taiwan Critical Materials - Research & Industry Associations / 台灣原料-研究 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 5 | 1 | 金屬工業研究發展中心 MIRDC | [https://www.mirdc.org.tw/](https://www.mirdc.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】金屬材料、風電零組件及海事工程技術（已見於：台灣供應鏈、台灣協會/政府/智庫） |
| 6 | 2 | 台灣區鋼鐵工業同業公會 | [https://www.tsiia.org.tw/](https://www.tsiia.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鋼鐵產業與貿易救濟動態（已見於：台灣協會/政府/智庫） |
| 7 | 3 | 台灣太陽光電產業協會 TPVIA | [https://www.tpvia.org.tw/](https://www.tpvia.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】太陽光電製造與市場（網址請確認）（已見於：台灣協會/政府/智庫） |

> **Subcategory Subtotal / 子分類小計 (台灣原料-研究):** **3 links** *(Category running count / 分類累計: 7 / 26)*

### 16.3 Taiwan Critical Materials - Domestic Manufacturers / 台灣原料-製造 (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 8 | 1 | 中國鋼鐵 | [https://www.csc.com.tw/](https://www.csc.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】厚鋼板及風電鋼材（已見於：台灣供應鏈、台灣風場/開發商/股東） |
| 9 | 2 | 世紀鋼構 | [https://www.centurywind.com.tw/](https://www.centurywind.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】水下基礎、套管架及風電鋼構製造（已見於：台灣供應鏈） |
| 10 | 3 | 華新麗華 | [https://www.walsin.com/](https://www.walsin.com/) | Indexed Portal 🔍 | 【新增-待審閱】電線電纜、海纜及材料（已見於：台灣供應鏈） |
| 11 | 4 | 華城電機 | [https://www.fortune.com.tw/](https://www.fortune.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】變壓器製造（已見於：台灣供應鏈） |
| 12 | 5 | 中美矽晶 | [https://www.saswafer.com/](https://www.saswafer.com/) | Indexed Portal 🔍 | 【新增-待審閱】矽晶圓與太陽光電材料（已見於：台灣ppa/cppa） |
| 13 | 6 | 茂迪 | [https://www.motech.com.tw/](https://www.motech.com.tw/) | Indexed Portal 🔍 | 【新增-待審閱】太陽能電池與模組製造（網址請確認）（已見於：台灣供應鏈） |
| 14 | 7 | 上緯投控 | [https://www.swancor.com/](https://www.swancor.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機葉片樹脂與複合材料（網址請確認）（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (台灣原料-製造):** **7 links** *(Category running count / 分類累計: 14 / 26)*

### 16.4 International Critical Materials - Research Agencies / 國際原料-研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 15 | 1 | USGS 國家礦物資訊中心 | [https://www.usgs.gov/centers/national-minerals-information-center](https://www.usgs.gov/centers/national-minerals-information-center) | Indexed Portal 🔍 | 【新增-待審閱】關鍵礦物與稀土統計 |
| 16 | 2 | IEA 關鍵礦物專題 | [https://www.iea.org/topics/critical-minerals](https://www.iea.org/topics/critical-minerals) | Indexed Portal 🔍 | 【新增-待審閱】關鍵礦物供需與政策報告（已見於：國際協會） |

> **Subcategory Subtotal / 子分類小計 (國際原料-研究):** **2 links** *(Category running count / 分類累計: 16 / 26)*

### 16.5 International Critical Materials - Pricing & Producers / 國際原料-市場 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | Fastmarkets | [https://www.fastmarkets.com/](https://www.fastmarkets.com/) | Indexed Portal 🔍 | 【新增-待審閱】銅、鋁、鋼及電池金屬價格 |
| 18 | 2 | Shanghai Metals Market | [https://www.metal.com/](https://www.metal.com/) | Indexed Portal 🔍 | 【新增-待審閱】稀土、釕鐵硼及金屬價格 |
| 19 | 3 | Lynas Rare Earths | [https://lynasrareearths.com/](https://lynasrareearths.com/) | Indexed Portal 🔍 | 【新增-待審閱】稀土供應商動態 |
| 20 | 4 | MP Materials | [https://mpmaterials.com/](https://mpmaterials.com/) | Indexed Portal 🔍 | 【新增-待審閱】稀土與永磁供應鏈 |

> **Subcategory Subtotal / 子分類小計 (國際原料-市場):** **4 links** *(Category running count / 分類累計: 20 / 26)*

### 16.6 International Critical Materials - Trade Authorities & WTO / 國際原料-貿易 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 21 | 1 | 美國商務部產業安全局 BIS | [https://www.bis.gov/](https://www.bis.gov/) | Indexed Portal 🔍 | 【新增-待審閱】出口管制與實體清單 |
| 22 | 2 | 美國貿易代表署 USTR | [https://ustr.gov/](https://ustr.gov/) | Indexed Portal 🔍 | 【新增-待審閱】301條款、關稅及貿易政策 |
| 23 | 3 | 世界貿易組織 WTO | [https://www.wto.org/](https://www.wto.org/) | Indexed Portal 🔍 | 【新增-待審閱】貿易爭端與在地化要求案件 |

> **Subcategory Subtotal / 子分類小計 (國際原料-貿易):** **3 links** *(Category running count / 分類累計: 23 / 26)*

### 16.7 International Critical Materials - Global Manufacturers / 國際原料-製造 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 24 | 1 | Prysmian | [https://www.prysmian.com/](https://www.prysmian.com/) | Indexed Portal 🔍 | 【新增-待審閱】海纜與電纜製造（已見於：台灣供應鏈） |
| 25 | 2 | Nexans | [https://www.nexans.com/](https://www.nexans.com/) | Indexed Portal 🔍 | 【新增-待審閱】海纜與電纜製造（已見於：台灣供應鏈） |
| 26 | 3 | Goldwind 金風科技 | [https://www.goldwind.com/](https://www.goldwind.com/) | Indexed Portal 🔍 | 【新增-待審閱】風機製造與出口動態（已見於：台灣供應鏈） |

> **Subcategory Subtotal / 子分類小計 (國際原料-製造):** **3 links** *(Category running count / 分類累計: 26 / 26)*

## 17. Taiwan Environment, Fisheries & Society / 台灣環境漁業社會 — 21 links (21 unique URLs)

### 17.1 Taiwan Environment - Government Agencies / 台灣環境-政府 (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | 環境部 環評書件查詢系統 | [https://eiadoc.moenv.gov.tw/eiaweb/](https://eiadoc.moenv.gov.tw/eiaweb/) | Indexed Portal 🔍 | 【新增-待審閱】環評書件、審查結論、環差（已見於：台灣協會/政府/智庫、RSS feed Used、2026/11/30新增） |
| 2 | 2 | 環評開發論壇 | [https://eiadoc.moenv.gov.tw/eiaforum](https://eiadoc.moenv.gov.tw/eiaforum) | Indexed Portal 🔍 | 【新增-待審閱】環評審查會議與開發案討論（已見於：台灣協會/政府/智庫、RSS feed Used、2026/11/30新增） |
| 3 | 3 | 海洋委員會海洋保育署 | [https://www.oca.gov.tw/](https://www.oca.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鯨豚、海洋生態保育及離岸風電環境監測（已見於：台灣協會/政府/智庫、RSS feed Used） |
| 4 | 4 | 農業部漁業署 | [https://www.fa.gov.tw/](https://www.fa.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】漁業補償、作業漁場與風場漁業協調（已見於：台灣協會/政府/智庫、RSS feed Used、2026/11/30新增） |
| 5 | 5 | 國家海洋研究院 | [https://www.namr.gov.tw/](https://www.namr.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海洋研究、海洋空間資料（已見於：台灣供應鏈、台灣協會/政府/智庫、RSS feed Used） |
| 6 | 6 | 國家海洋資料庫及共享平台 NODASS | [https://nodass.namr.gov.tw/](https://nodass.namr.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海洋觀測、生態及環境資料（已見於：台灣供應鏈、台灣協會/政府/智庫、RSS feed Used） |
| 7 | 7 | 環境部環境資料開放平台 | [https://env.moenv.gov.tw/](https://env.moenv.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】環境監測資料（已見於：台灣協會/政府/智庫） |
| 8 | 8 | 中央氣象署 | [https://www.cwa.gov.tw/](https://www.cwa.gov.tw/) | Indexed Portal 🔍 | 【新增-待審閱】海象、氣象及颱風資料（已見於：台灣協會/政府/智庫） |

> **Subcategory Subtotal / 子分類小計 (台灣環境-政府):** **8 links** *(Category running count / 分類累計: 8 / 21)*

### 17.2 Taiwan Environment - Academic & Biodiversity Research / 台灣環境-研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 9 | 1 | 中央研究院生物多樣性研究中心 | [https://www.biodiv.sinica.edu.tw/](https://www.biodiv.sinica.edu.tw/) | Indexed Portal 🔍 | 【新增-待審閱】生物多樣性與生態研究（網址請確認） |
| 10 | 2 | 台灣生物多樣性資訊機構 TaiBIF | [https://portal.taibif.tw/](https://portal.taibif.tw/) | Indexed Portal 🔍 | 【新增-待審閱】物種分布與生物多樣性資料（網址請確認） |

> **Subcategory Subtotal / 子分類小計 (台灣環境-研究):** **2 links** *(Category running count / 分類累計: 10 / 21)*

### 17.3 Taiwan Environment - Civic & Conservation NGOs / 台灣環境-民間團體 (5 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 11 | 1 | 中華鯨豚協會 | [https://www.cetaceans.org.tw/](https://www.cetaceans.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】中華白海豚與鯨豚保育（網址請確認） |
| 12 | 2 | 中華民國野鳥學會 | [https://www.bird.org.tw/](https://www.bird.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鳥類與風場影響（網址請確認） |
| 13 | 3 | 台北市野鳥學會 | [https://www.wbst.org.tw/](https://www.wbst.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】鳥類調查與保育（網址請確認） |
| 14 | 4 | 環境資訊中心 | [https://e-info.org.tw/](https://e-info.org.tw/) | Indexed Portal 🔍 | 【新增-待審閱】離岸風電、環評、生態及漁業報導（已見於：台灣媒體/刊物、RSS feed Used） |
| 15 | 5 | 綠色和平 台灣 | [https://www.greenpeace.org/taiwan/](https://www.greenpeace.org/taiwan/) | Indexed Portal 🔍 | 【新增-待審閱】能源轉型與離岸風電倡議（已見於：台灣媒體/刊物） |

> **Subcategory Subtotal / 子分類小計 (台灣環境-民間團體):** **5 links** *(Category running count / 分類累計: 15 / 21)*

### 17.4 Taiwan Environment - Industry Associations / 台灣環境-產業 (1 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 16 | 1 | 台灣離岸風電產業協會 TOWIA | [https://www.towia.org/](https://www.towia.org/) | Indexed Portal 🔍 | 【新增-待審閱】社會溝通、漁業協調及產業立場（已見於：台灣供應鏈、台灣協會/政府/智庫、RSS feed Used） |

> **Subcategory Subtotal / 子分類小計 (台灣環境-產業):** **1 links** *(Category running count / 分類累計: 16 / 21)*

### 17.5 International Environment - Research Databases / 國際環境-研究 (2 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | Tethys（PNNL） | [https://tethys.pnnl.gov/](https://tethys.pnnl.gov/) | Indexed Portal 🔍 | 【新增-待審閱】風能與海洋能環境影響資料庫（已見於：國際協會、RSS feed Used） |
| 18 | 2 | ICES | [https://www.ices.dk/](https://www.ices.dk/) | Indexed Portal 🔍 | 【新增-待審閱】海洋生態與漁業科學建議 |

> **Subcategory Subtotal / 子分類小計 (國際環境-研究):** **2 links** *(Category running count / 分類累計: 18 / 21)*

### 17.6 International Environment - Conservation Organizations / 國際環境-組織 (3 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 19 | 1 | IUCN | [https://www.iucn.org/](https://www.iucn.org/) | Indexed Portal 🔍 | 【新增-待審閱】物種與生態保育資料 |
| 20 | 2 | BirdLife International | [https://www.birdlife.org/](https://www.birdlife.org/) | Indexed Portal 🔍 | 【新增-待審閱】鳥類保育與風電影響 |
| 21 | 3 | Whale and Dolphin Conservation | [https://uk.whales.org/](https://uk.whales.org/) | Indexed Portal 🔍 | 【新增-待審閱】鯨豚保育與水下噪音 |

> **Subcategory Subtotal / 子分類小計 (國際環境-組織):** **3 links** *(Category running count / 分類累計: 21 / 21)*


---

# Part II: Social Media, Active RSS Endpoints & Regional Extensions (`18–20`) / 第二部分：社群媒體、即時訂閱與區域擴增來源

## 18. Social Media Profiles & Search Feeds / 社群媒體與企業專頁 — 47 links (47 unique URLs)

### 18.1 Tracked Company & Association Profiles (LinkedIn / Facebook) / 企業與公協會社群專頁（LinkedIn / Facebook） (34 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | LinkedIn (Offshore Wind Posts & Company Pages) | [https://www.linkedin.com/](https://www.linkedin.com/) | Indexed Social Profile 🔍 | Indexed public posts, Pulse briefings, and company announcements via Google News site:linkedin.com/* (or add direct RSS bridge URLs in CUSTOM_SOCIAL_FEEDS). |
| 2 | 2 | Facebook (Offshore Wind Industry Pages & Groups) | [https://www.facebook.com/](https://www.facebook.com/) | Indexed Social Profile 🔍 | Indexed public industry, NGO, and association Facebook posts via Google News site:facebook.com (or add RSS.app / FetchRSS URLs in CUSTOM_SOCIAL_FEEDS). |
| 3 | 3 | Boskalis (LinkedIn) | [https://www.linkedin.com/company/boskalis](https://www.linkedin.com/company/boskalis) | Indexed Social Profile 🔍 | Official Boskalis LinkedIn company updates (indexed via site:linkedin.com/company/boskalis). |
| 4 | 4 | Clarksons Research (LinkedIn) | [https://www.linkedin.com/company/clarksons-research](https://www.linkedin.com/company/clarksons-research) | Indexed Social Profile 🔍 | Official Clarksons Research LinkedIn updates on offshore wind fleet & chartering (indexed via site:linkedin.com/company/clarksons-research). |
| 5 | 5 | DEME Group (LinkedIn) | [https://www.linkedin.com/company/demegroup](https://www.linkedin.com/company/demegroup) | Indexed Social Profile 🔍 | Official DEME Group LinkedIn company updates (indexed via site:linkedin.com/company/demegroup). |
| 6 | 6 | DEME Group (Facebook) | [https://www.facebook.com/DEMEgroup](https://www.facebook.com/DEMEgroup) | Indexed Social Profile 🔍 | Official DEME Group Facebook page (indexed via site:facebook.com/DEMEgroup). |
| 7 | 7 | Jan De Nul (LinkedIn) | [https://www.linkedin.com/company/jan-de-nul](https://www.linkedin.com/company/jan-de-nul) | Indexed Social Profile 🔍 | Official Jan De Nul LinkedIn company updates (indexed via site:linkedin.com/company/jan-de-nul). |
| 8 | 8 | Jan De Nul (Facebook) | [https://www.facebook.com/jandenulgroup](https://www.facebook.com/jandenulgroup) | Indexed Social Profile 🔍 | Official Jan De Nul Facebook page (indexed via site:facebook.com/jandenulgroup). |
| 9 | 9 | Van Oord (LinkedIn) | [https://www.linkedin.com/company/van-oord](https://www.linkedin.com/company/van-oord) | Indexed Social Profile 🔍 | Official Van Oord LinkedIn company updates (indexed via site:linkedin.com/company/van-oord). |
| 10 | 10 | Van Oord (Facebook) | [https://www.facebook.com/VanOordDMC](https://www.facebook.com/VanOordDMC) | Indexed Social Profile 🔍 | Official Van Oord Facebook page (indexed via site:facebook.com/VanOordDMC). |
| 11 | 11 | GE Vernova (LinkedIn) | [https://www.linkedin.com/company/gevernova](https://www.linkedin.com/company/gevernova) | Indexed Social Profile 🔍 | Official GE Vernova LinkedIn company updates (indexed via site:linkedin.com/company/gevernova). |
| 12 | 12 | GE Vernova (Facebook) | [https://www.facebook.com/gevernova](https://www.facebook.com/gevernova) | Indexed Social Profile 🔍 | Official GE Vernova Facebook page (indexed via site:facebook.com/gevernova). |
| 13 | 13 | Siemens Gamesa (LinkedIn) | [https://www.linkedin.com/company/siemensgamesa/](https://www.linkedin.com/company/siemensgamesa/) | Indexed Social Profile 🔍 | Official Siemens Gamesa LinkedIn company updates (indexed via site:linkedin.com/company/siemensgamesa). |
| 14 | 14 | Siemens Gamesa (Facebook) | [https://www.facebook.com/SiemensGamesa/](https://www.facebook.com/SiemensGamesa/) | Indexed Social Profile 🔍 | Official Siemens Gamesa Facebook page (indexed via site:facebook.com/SiemensGamesa). |
| 15 | 15 | Vestas (LinkedIn) | [https://www.linkedin.com/company/vestas](https://www.linkedin.com/company/vestas) | Indexed Social Profile 🔍 | Official Vestas LinkedIn company updates (indexed via site:linkedin.com/company/vestas). |
| 16 | 16 | Vestas (Facebook) | [https://www.facebook.com/vestas](https://www.facebook.com/vestas) | Indexed Social Profile 🔍 | Official Vestas Facebook page (indexed via site:facebook.com/vestas). |
| 17 | 17 | Fugro (LinkedIn) | [https://www.linkedin.com/company/fugro](https://www.linkedin.com/company/fugro) | Indexed Social Profile 🔍 | Official Fugro LinkedIn company updates (indexed via site:linkedin.com/company/fugro). |
| 18 | 18 | Fugro (Facebook) | [https://www.facebook.com/fugro](https://www.facebook.com/fugro) | Indexed Social Profile 🔍 | Official Fugro Facebook page (indexed via site:facebook.com/fugro). |
| 19 | 19 | Subsea 7 (LinkedIn) | [https://www.linkedin.com/company/subsea-7/](https://www.linkedin.com/company/subsea-7/) | Indexed Social Profile 🔍 | Official Subsea 7 LinkedIn company updates (indexed via site:linkedin.com/company/subsea-7). |
| 20 | 20 | Subsea 7 (Facebook) | [https://www.facebook.com/Subsea7Official/](https://www.facebook.com/Subsea7Official/) | Indexed Social Profile 🔍 | Official Subsea 7 Facebook page (indexed via site:facebook.com/Subsea7Official). |
| 21 | 21 | TechnipFMC (LinkedIn) | [https://www.linkedin.com/company/technipfmc](https://www.linkedin.com/company/technipfmc) | Indexed Social Profile 🔍 | Official TechnipFMC LinkedIn company updates (indexed via site:linkedin.com/company/technipfmc). |
| 22 | 22 | ITRI 工研院 (LinkedIn) | [https://www.linkedin.com/company/itri](https://www.linkedin.com/company/itri) | Indexed Social Profile 🔍 | Official ITRI LinkedIn company updates (indexed via site:linkedin.com/company/itri). |
| 23 | 23 | Delta Electronics (LinkedIn) | [https://www.linkedin.com/company/delta-electronics-emea](https://www.linkedin.com/company/delta-electronics-emea) | Indexed Social Profile 🔍 | Official Delta Electronics LinkedIn updates (indexed via site:linkedin.com/company/delta-electronics-emea). |
| 24 | 24 | TSMC (LinkedIn) | [https://www.linkedin.com/company/tsmc](https://www.linkedin.com/company/tsmc) | Indexed Social Profile 🔍 | Official TSMC LinkedIn updates on sustainability and clean energy procurement (indexed via site:linkedin.com/company/tsmc). |
| 25 | 25 | MediaTek (LinkedIn) | [https://www.linkedin.com/company/mediatek](https://www.linkedin.com/company/mediatek) | Indexed Social Profile 🔍 | Official MediaTek LinkedIn updates (indexed via site:linkedin.com/company/mediatek). |
| 26 | 26 | MediaTek Taiwan (Facebook) | [https://www.facebook.com/MediaTekTaiwan](https://www.facebook.com/MediaTekTaiwan) | Indexed Social Profile 🔍 | Official MediaTek Taiwan Facebook page (indexed via site:facebook.com/MediaTekTaiwan). |
| 27 | 27 | Iberdrola (LinkedIn) | [https://www.linkedin.com/company/iberdrola](https://www.linkedin.com/company/iberdrola) | Indexed Social Profile 🔍 | Official Iberdrola LinkedIn company updates (indexed via site:linkedin.com/company/iberdrola). |
| 28 | 28 | Iberdrola (Facebook) | [https://www.facebook.com/iberdrola](https://www.facebook.com/iberdrola) | Indexed Social Profile 🔍 | Official Iberdrola Facebook page (indexed via site:facebook.com/iberdrola). |
| 29 | 29 | Ørsted (LinkedIn) | [https://www.linkedin.com/company/orsted](https://www.linkedin.com/company/orsted) | Indexed Social Profile 🔍 | Official Ørsted LinkedIn company updates (indexed via site:linkedin.com/company/orsted). |
| 30 | 30 | RWE (LinkedIn) | [https://www.linkedin.com/company/rwe-](https://www.linkedin.com/company/rwe-) | Indexed Social Profile 🔍 | Official RWE LinkedIn company updates (indexed via site:linkedin.com/company/rwe-). |
| 31 | 31 | WindTAIWAN (LinkedIn) | [https://www.linkedin.com/company/windtaiwan/posts/?feedView=all](https://www.linkedin.com/company/windtaiwan/posts/?feedView=all) | Indexed Social Profile 🔍 | Official WindTAIWAN LinkedIn company posts on Taiwan offshore wind policy and supply chain (indexed via site:linkedin.com/company/windtaiwan). |
| 32 | 32 | Eunika Underwater Engineering Services (LinkedIn) | [https://tw.linkedin.com/company/eunika](https://tw.linkedin.com/company/eunika) | Indexed Social Profile 🔍 | Eunika Underwater Engineering Services Taiwan LinkedIn updates (indexed via site:linkedin.com/company/eunika). |
| 33 | 33 | Maxlines Offshore Services (LinkedIn) | [https://www.linkedin.com/company/maxlines-offshore-services-inc/](https://www.linkedin.com/company/maxlines-offshore-services-inc/) | Indexed Social Profile 🔍 | Maxlines Offshore Services Taiwan marine/O&M LinkedIn updates (indexed via site:linkedin.com/company/maxlines-offshore-services-inc). |
| 34 | 34 | Taiwan Offshore Wind Farm Services TOWSC (LinkedIn) | [https://www.linkedin.com/company/towsc/](https://www.linkedin.com/company/towsc/) | Indexed Social Profile 🔍 | Taiwan Offshore Wind Farm Services (TOWSC) LinkedIn company updates (indexed via site:linkedin.com/company/towsc). |

> **Subcategory Subtotal / 子分類小計 (企業與公協會社群專頁（LinkedIn / Facebook）):** **34 links** *(Category running count / 分類累計: 34 / 47)*

### 18.2 Active Social Media Search Feeds / 社群媒體即時搜尋訂閱（Google News 社群索引） (13 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 35 | 1 | Google News Social (EN/ZH) - China Wind LinkedIn & Facebook | [https://news.google.com/rss/search?q=(China%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20Mingyang%20OR%20Goldwind%20OR%20Envision%20OR%20CWEA)%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%98%8E%E9%98%B3%E6%99%BA%E8%83%BD%20OR%20%E9%87%91%E9%A3%8E%E7%A7%91%E6%8A%80)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(China%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20Mingyang%20OR%20Goldwind%20OR%20Envision%20OR%20CWEA)%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%98%8E%E9%98%B3%E6%99%BA%E8%83%BD%20OR%20%E9%87%91%E9%A3%8E%E7%A7%91%E6%8A%80)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Public LinkedIn and Facebook posts covering China offshore wind projects, Mingyang, Goldwind, Envision, and CWEA. |
| 36 | 2 | LinkedIn (Global Offshore & Floating Wind Posts) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Captures public LinkedIn posts, Pulse articles, and company updates on global offshore and floating wind. |
| 37 | 3 | LinkedIn (Tracked Supply Chain & Developer Company Pages) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%22%20OR%20%22wind%20turbine%22)%20(site%3Alinkedin.com%2Fcompany%2Fboskalis%20OR%20site%3Alinkedin.com%2Fcompany%2Fclarksons-research%20OR%20site%3Alinkedin.com%2Fcompany%2Fdemegroup%20OR%20site%3Alinkedin.com%2Fcompany%2Fjan-de-nul%20OR%20site%3Alinkedin.com%2Fcompany%2Fvan-oord%20OR%20site%3Alinkedin.com%2Fcompany%2Fgevernova%20OR%20site%3Alinkedin.com%2Fcompany%2Fsiemensgamesa%20OR%20site%3Alinkedin.com%2Fcompany%2Fvestas%20OR%20site%3Alinkedin.com%2Fcompany%2Ffugro%20OR%20site%3Alinkedin.com%2Fcompany%2Fsubsea-7%20OR%20site%3Alinkedin.com%2Fcompany%2Ftechnipfmc%20OR%20site%3Alinkedin.com%2Fcompany%2Fiberdrola%20OR%20site%3Alinkedin.com%2Fcompany%2Forsted%20OR%20site%3Alinkedin.com%2Fcompany%2Frwe-)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%22%20OR%20%22wind%20turbine%22)%20(site%3Alinkedin.com%2Fcompany%2Fboskalis%20OR%20site%3Alinkedin.com%2Fcompany%2Fclarksons-research%20OR%20site%3Alinkedin.com%2Fcompany%2Fdemegroup%20OR%20site%3Alinkedin.com%2Fcompany%2Fjan-de-nul%20OR%20site%3Alinkedin.com%2Fcompany%2Fvan-oord%20OR%20site%3Alinkedin.com%2Fcompany%2Fgevernova%20OR%20site%3Alinkedin.com%2Fcompany%2Fsiemensgamesa%20OR%20site%3Alinkedin.com%2Fcompany%2Fvestas%20OR%20site%3Alinkedin.com%2Fcompany%2Ffugro%20OR%20site%3Alinkedin.com%2Fcompany%2Fsubsea-7%20OR%20site%3Alinkedin.com%2Fcompany%2Ftechnipfmc%20OR%20site%3Alinkedin.com%2Fcompany%2Fiberdrola%20OR%20site%3Alinkedin.com%2Fcompany%2Forsted%20OR%20site%3Alinkedin.com%2Fcompany%2Frwe-)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Tracks official LinkedIn company pages for Boskalis, Clarksons, DEME, Jan De Nul, Van Oord, GE Vernova, Siemens Gamesa, Vestas, Fugro, Subsea 7, TechnipFMC, Iberdrola, Ørsted, and RWE. |
| 38 | 4 | Facebook (Global Offshore & Floating Wind Pages) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20site%3Afacebook.com%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20site%3Afacebook.com%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Captures public Facebook posts and industry pages covering offshore and floating wind. |
| 39 | 5 | Facebook (Tracked Supply Chain & Developer Pages) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%22)%20(site%3Afacebook.com%2FDEMEgroup%20OR%20site%3Afacebook.com%2Fjandenulgroup%20OR%20site%3Afacebook.com%2FVanOordDMC%20OR%20site%3Afacebook.com%2Fgevernova%20OR%20site%3Afacebook.com%2FSiemensGamesa%20OR%20site%3Afacebook.com%2Fvestas%20OR%20site%3Afacebook.com%2Ffugro%20OR%20site%3Afacebook.com%2FSubsea7Official%20OR%20site%3Afacebook.com%2Fiberdrola)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%22)%20(site%3Afacebook.com%2FDEMEgroup%20OR%20site%3Afacebook.com%2Fjandenulgroup%20OR%20site%3Afacebook.com%2FVanOordDMC%20OR%20site%3Afacebook.com%2Fgevernova%20OR%20site%3Afacebook.com%2FSiemensGamesa%20OR%20site%3Afacebook.com%2Fvestas%20OR%20site%3Afacebook.com%2Ffugro%20OR%20site%3Afacebook.com%2FSubsea7Official%20OR%20site%3Afacebook.com%2Fiberdrola)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Tracks official Facebook pages for DEME, Jan De Nul, Van Oord, GE Vernova, Siemens Gamesa, Vestas, Fugro, Subsea 7, and Iberdrola. |
| 40 | 6 | LinkedIn & Facebook (ZH-TW 離岸風電社群動態) | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20TOWIA%20OR%20%E6%B2%83%E6%97%AD%20OR%20%E9%A2%A8%E7%9D%BF%20OR%20%E6%B5%B7%E9%BE%8D%20OR%20%E6%B8%A2%E5%A6%99%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20TOWIA%20OR%20%E6%B2%83%E6%97%AD%20OR%20%E9%A2%A8%E7%9D%BF%20OR%20%E6%B5%B7%E9%BE%8D%20OR%20%E6%B8%A2%E5%A6%99%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Social Feed ✅ | Captures Traditional Chinese LinkedIn & Facebook posts from TOWIA, developers, local groups, and energy analysts. |
| 41 | 7 | LinkedIn & Facebook (EN Taiwan Offshore Wind) | [https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20Orsted%20OR%20Synera%20OR%20CIP%20OR%20%22Hai%20Long%22%20OR%20Fengmiao%20OR%20Yunlin%20OR%20MIRDC%20OR%20TIWTC)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20Orsted%20OR%20Synera%20OR%20CIP%20OR%20%22Hai%20Long%22%20OR%20Fengmiao%20OR%20Yunlin%20OR%20MIRDC%20OR%20TIWTC)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Captures English LinkedIn & Facebook posts on Taiwan projects, developers, MIRDC, and TIWTC. |
| 42 | 8 | LinkedIn & Facebook (TW Tech, Think Tanks, Media & Offshore Services) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22green%20power%22%20OR%20%22renewable%20energy%22%20OR%20%22subsea%22%20OR%20RE100%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B)%20(site%3Alinkedin.com%2Fcompany%2Fitri%20OR%20site%3Alinkedin.com%2Fcompany%2Fdelta-electronics-emea%20OR%20site%3Alinkedin.com%2Fcompany%2Ftsmc%20OR%20site%3Alinkedin.com%2Fcompany%2Fmediatek%20OR%20site%3Afacebook.com%2FMediaTekTaiwan%20OR%20site%3Alinkedin.com%2Fcompany%2Fwindtaiwan%20OR%20site%3Atw.linkedin.com%2Fcompany%2Feunika%20OR%20site%3Alinkedin.com%2Fcompany%2Feunika%20OR%20site%3Alinkedin.com%2Fcompany%2Fmaxlines-offshore-services-inc%20OR%20site%3Alinkedin.com%2Fcompany%2Ftowsc)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22green%20power%22%20OR%20%22renewable%20energy%22%20OR%20%22subsea%22%20OR%20RE100%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B)%20(site%3Alinkedin.com%2Fcompany%2Fitri%20OR%20site%3Alinkedin.com%2Fcompany%2Fdelta-electronics-emea%20OR%20site%3Alinkedin.com%2Fcompany%2Ftsmc%20OR%20site%3Alinkedin.com%2Fcompany%2Fmediatek%20OR%20site%3Afacebook.com%2FMediaTekTaiwan%20OR%20site%3Alinkedin.com%2Fcompany%2Fwindtaiwan%20OR%20site%3Atw.linkedin.com%2Fcompany%2Feunika%20OR%20site%3Alinkedin.com%2Fcompany%2Feunika%20OR%20site%3Alinkedin.com%2Fcompany%2Fmaxlines-offshore-services-inc%20OR%20site%3Alinkedin.com%2Fcompany%2Ftowsc)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Tracks official LinkedIn & Facebook updates from ITRI, Delta Electronics, TSMC, MediaTek, WindTAIWAN, Eunika, Maxlines Offshore Services, and TOWSC. |
| 43 | 9 | LinkedIn & Facebook (JA 洋上風力 SNS) | [https://news.google.com/rss/search?q=(%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%E6%B5%AE%E4%BD%93%E5%BC%8F%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%22offshore%20wind%22%20Japan%20OR%20FLOWRA%20OR%20JWPA)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=ja&gl=JP&ceid=JP:ja](https://news.google.com/rss/search?q=(%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%E6%B5%AE%E4%BD%93%E5%BC%8F%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%22offshore%20wind%22%20Japan%20OR%20FLOWRA%20OR%20JWPA)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=ja&gl=JP&ceid=JP:ja) | Active Social Feed ✅ | Captures Japanese-edition LinkedIn & Facebook posts covering FLOWRA, JWPA, and domestic offshore wind. |
| 44 | 10 | LinkedIn & Facebook (EN Japan Offshore Wind) | [https://news.google.com/rss/search?q=Japan%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20FLOWRA%20OR%20JWPA%20OR%20METI%20OR%20JERA)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Japan%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20FLOWRA%20OR%20JWPA%20OR%20METI%20OR%20JERA)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Captures English LinkedIn & Facebook posts on Japan offshore wind consortia, FLOWRA, METI, and JERA. |
| 45 | 11 | LinkedIn & Facebook (KO 해상풍력 SNS) | [https://news.google.com/rss/search?q=(%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20OR%20%EB%B6%80%EC%9C%A0%EC%8B%9D%20OR%20%22offshore%20wind%22%20Korea)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=ko&gl=KR&ceid=KR:ko](https://news.google.com/rss/search?q=(%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20OR%20%EB%B6%80%EC%9C%A0%EC%8B%9D%20OR%20%22offshore%20wind%22%20Korea)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=ko&gl=KR&ceid=KR:ko) | Active Social Feed ✅ | Captures Korean-edition LinkedIn & Facebook posts covering fixed-bottom and floating offshore wind. |
| 46 | 12 | LinkedIn & Facebook (EN Korea Offshore Wind) | [https://news.google.com/rss/search?q=(%22South%20Korea%22%20OR%20Korea)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20Bandibuli%20OR%20Firefly%20OR%20Sinan)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22South%20Korea%22%20OR%20Korea)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20Bandibuli%20OR%20Firefly%20OR%20Sinan)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Captures English LinkedIn & Facebook posts on South Korean offshore wind projects (Bandibuli/Firefly, Sinan). |
| 47 | 13 | LinkedIn & Facebook (APAC Offshore Wind & Grid) | [https://news.google.com/rss/search?q=(Australia%20OR%20Gippsland%20OR%20Philippines%20OR%20%22GEA-5%22%20OR%20Vietnam%20OR%20Singapore)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22Sun%20Cable%22%20OR%20DPPA)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(Australia%20OR%20Gippsland%20OR%20Philippines%20OR%20%22GEA-5%22%20OR%20Vietnam%20OR%20Singapore)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22Sun%20Cable%22%20OR%20DPPA)%20(site%3Alinkedin.com%2Fposts%20OR%20site%3Alinkedin.com%2Fpulse%20OR%20site%3Alinkedin.com%2Fcompany%20OR%20site%3Afacebook.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Social Feed ✅ | Captures LinkedIn & Facebook posts on Australia, Philippines, Vietnam, and Singapore offshore wind and power imports. |

> **Subcategory Subtotal / 子分類小計 (社群媒體即時搜尋訂閱（Google News 社群索引）):** **13 links** *(Category running count / 分類累計: 47 / 47)*


## 19. Active RSS Endpoints & Google News Search Queries / 即時 RSS 端點與 Google 新聞搜尋查詢 — 222 feeds (235 deduplicated ALL_FEEDS incl. 18.2)

### 19.1 Direct RSS, Atom & Portal HTML Endpoints / 直接訂閱 RSS / Atom 與網頁端點 (96 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | MOEA Energy Administration News RSS (經濟部能源署 — 新聞) | [https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1](https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=1) | Active Feed ✅ | Official MOEA Energy Administration news RSS covering Zonal Development (Round 3.1-3.3), FIT rates, and offshore wind policy updates. |
| 2 | 2 | MOEA Energy Administration Bulletins RSS (經濟部能源署 — 公布欄) | [https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3](https://www.moeaea.gov.tw/ECW/populace/news/NewsRSSdetail.aspx?Kind=3) | Active Feed ✅ | Official Energy Administration public announcements, administrative notices, and regulatory filings. |
| 3 | 3 | MOEA Energy Administration News Archive (經濟部能源署 — 新聞稿列表) | [https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41](https://www.moeaea.gov.tw/ECW/populace/news/News.aspx?kind=1&menu_id=41) | Active Feed ✅ | Full server-rendered press release archive with Minguo publication dates for offshore wind and renewable energy policy. |
| 4 | 4 | Wind Power Single Service Window (風力發電單一服務窗口) | [https://ea01.moeaea.gov.tw/d0107/News](https://ea01.moeaea.gov.tw/d0107/News) | Active Feed ✅ | Centralized portal for Taiwan offshore wind permits, announcements, selection rules, and developer briefings. |
| 5 | 5 | Public Television Service PNN (公視新聞網) | [https://news.pts.org.tw/xml/newsfeed.xml](https://news.pts.org.tw/xml/newsfeed.xml) | Active Feed ✅ | Direct Atom feed covering national energy policy, Round 3 selection rules, local-content changes, and public-interest reporting. |
| 6 | 6 | WindTAIWAN - Policy Analysis (政策解析) | [https://windtaiwan.com/Article.aspx?cate=ARC00004](https://windtaiwan.com/Article.aspx?cate=ARC00004) | Active Feed ✅ | Bilingual trade coverage of Zonal Development rules, MOEA policies, grid allocation, and regulatory shifts (also in Korea). |
| 7 | 7 | Reccessary 綠色政策 | [https://www.reccessary.com/zh-tw/news/list/green-policy](https://www.reccessary.com/zh-tw/news/list/green-policy) | Active Feed ✅ | Running Taiwan/Asia green policy, RE regulatory updates, and energy transition news feed. |
| 8 | 8 | EnergyOMNI 全能源 (繁體中文) | [https://www.energy-omni.com/news/categories](https://www.energy-omni.com/news/categories) | Active Feed ✅ | Taiwan-focused clean energy news covering offshore wind farm construction milestones, grid connection, and developer updates. |
| 9 | 9 | EnergyOMNI (English Edition) | [https://www.energy-omni.com/en/news/categories](https://www.energy-omni.com/en/news/categories) | Active Feed ✅ | English-language news stream covering Taiwan offshore wind farms, energy transition, and APAC developer updates. |
| 10 | 10 | Storm Media 風傳媒 (離岸風電專區) | [https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB](https://www.storm.mg/keyword/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB) | Active Feed ✅ | Running topic feed (parsed via JSON-LD) covering Fengmiao, Hai Long, Greater Changhua, Round 3 projects, and energy politics. |
| 11 | 11 | Taipei Times | [https://www.taipeitimes.com/xml/index.rss](https://www.taipeitimes.com/xml/index.rss) | Active Feed ✅ | English-language Taiwan daily covering offshore wind farm construction, policy, and international developer milestones. |
| 12 | 12 | WindTAIWAN - Focus Stories (焦點話題) | [https://windtaiwan.com/Article.aspx?cate=ARC00001](https://windtaiwan.com/Article.aspx?cate=ARC00001) | Active Feed ✅ | Dedicated offshore wind feature reports on Taiwan and regional wind farm construction and O&M (also in Japan). |
| 13 | 13 | WindTAIWAN - Latest News (最新消息) | [https://windtaiwan.com/Article.aspx?cate=ARC00000](https://windtaiwan.com/Article.aspx?cate=ARC00000) | Active Feed ✅ | Breaking Taiwan offshore wind industry news across developers, farms, and supply chain. |
| 14 | 14 | The Reporter 報導者 | [https://www.twreporter.org/a/rss2.xml](https://www.twreporter.org/a/rss2.xml) | Active Feed ✅ | In-depth investigative journalism on Taiwan offshore wind localization, local suppliers, and industrial policy. |
| 15 | 15 | TechNews 科技新報 / 財經新報 | [https://cdn.technews.tw/feed/](https://cdn.technews.tw/feed/) | Active Feed ✅ | Direct RSS covering Century Wind Power, subsea cables, steel foundations, and renewable supply chain financials. |
| 16 | 16 | TechNews 科技新報 – 能源科技 RSS | [https://technews.tw/category/%e8%83%bd%e6%ba%90%e7%a7%91%e6%8a%80/feed/](https://technews.tw/category/%e8%83%bd%e6%ba%90%e7%a7%91%e6%8a%80/feed/) | Active Feed ✅ | Dedicated TechNews Energy Tech category RSS covering offshore wind, renewables, grid, and green power. |
| 17 | 17 | Economic Daily News UDN 經濟日報 | [https://money.udn.com/rssfeed/news/1001/5591](https://money.udn.com/rssfeed/news/1001/5591) | Active Feed ✅ | Major Taiwanese financial RSS covering MOEA policy, wind farm updates, subsea cable plants (Walsin/NKT), and tenders. |
| 18 | 18 | UDN 聯合新聞網 / 經濟日報 – 產經 RSS | [https://udn.com/rssfeed/news/2/6644](https://udn.com/rssfeed/news/2/6644) | Active Feed ✅ | Direct UDN Business & Industry RSS covering MOEA energy policy, industrial tenders, and developer updates. |
| 19 | 19 | Liberty Times Business 自由時報自由財經 | [https://news.ltn.com.tw/rss/business.xml](https://news.ltn.com.tw/rss/business.xml) | Active Feed ✅ | Direct business RSS covering Taiwan supply chain contracts, floating wind tenders, Taipower Phase 2, and green power deals. |
| 20 | 20 | China Daily News 中華日報 RSS | [https://www.cdns.com.tw/rss](https://www.cdns.com.tw/rss) | Active Feed ✅ | Direct Taiwanese daily news RSS covering domestic offshore wind, ports, and energy infrastructure (wind-filtered). |
| 21 | 21 | CNA Technology 中央社科技 | [https://feeds.feedburner.com/rsscna/technology](https://feeds.feedburner.com/rsscna/technology) | Active Feed ✅ | Central News Agency science, energy technology, and offshore engineering dispatches. |
| 22 | 22 | ETtoday 新聞雲 財經 RSS | [https://feeds.feedburner.com/ettoday/finance](https://feeds.feedburner.com/ettoday/finance) | Active Feed ✅ | ETtoday Finance direct RSS covering Taiwanese industrial, energy, and listed supply chain news (wind-filtered). |
| 23 | 23 | Yahoo 奇摩股市 新聞 RSS | [https://tw.stock.yahoo.com/rss](https://tw.stock.yahoo.com/rss) | Active Feed ✅ | Yahoo Finance Taiwan market wire covering listed offshore wind suppliers and green power trades (wind-filtered). |
| 24 | 24 | Taiwan Business Topics (AmCham Taiwan) | [https://topics.amcham.com.tw/feed/](https://topics.amcham.com.tw/feed/) | Active Feed ✅ | American Chamber of Commerce in Taiwan monthly policy and business analysis covering offshore wind, CPPA, and energy security. |
| 25 | 25 | WindTAIWAN - Industry Dynamics (產業動態) | [https://windtaiwan.com/Article.aspx?cate=ARC00002](https://windtaiwan.com/Article.aspx?cate=ARC00002) | Active Feed ✅ | Dedicated trade coverage of Taiwanese offshore wind suppliers, foundations, cables, and engineering firms. |
| 26 | 26 | Maritime & Port Bureau - Navigation Warnings (交通部航港局 — 礙航公告) | [https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483](https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=483) | Active Feed ✅ | Official notices to mariners detailing offshore wind vessel operations, subsea cable laying, and exclusion zones. |
| 27 | 27 | Maritime & Port Bureau - Wind Farm Channel Safety (離岸風場航行安全) | [https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094](https://www.motcmpb.gov.tw/Information/RSS?SiteId=1&NodeId=10094) | Active Feed ✅ | Official Changhua wind farm channel vessel traffic service (VTS) guidelines and offshore maritime safety notices. |
| 28 | 28 | CNA Finance 中央社產經 | [https://feeds.feedburner.com/rsscna/finance](https://feeds.feedburner.com/rsscna/finance) | Active Feed ✅ | Central News Agency business and maritime wire (Orient Wind Power vessels, wind farm financing, and corporate CPPAs). |
| 29 | 29 | POXA Energy 璞克斯能源 | [https://info.poxa.io/](https://info.poxa.io/) | Active Feed ✅ | Taiwan power trading market weekly briefings, ancillary service prices (E-dReg), AIDC power demand, and CPPA insights. |
| 30 | 30 | Reccessary 綠電採購專區 | [https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1](https://www.reccessary.com/zh-tw/news/list/re-procurement?page=1) | Active Feed ✅ | Running Taiwan/Asia corporate green power procurement, RE100, and CPPA transaction news feed. |
| 31 | 31 | Reccessary 再生能源 | [https://www.reccessary.com/zh-tw/news/list/re-energy](https://www.reccessary.com/zh-tw/news/list/re-energy) | Active Feed ✅ | Running Taiwan/Asia renewable energy generation, offshore wind, and green electricity market feed. |
| 32 | 32 | T-REC 國家再生能源憑證中心 | [https://www.trec.org.tw/hot-news](https://www.trec.org.tw/hot-news) | Active Feed ✅ | Official Taiwan Renewable Energy Certification Center updates on T-REC issuance, green markets, and CPPA rules. |
| 33 | 33 | WindTAIWAN - Expert Columns (專欄文章) | [https://windtaiwan.com/Article.aspx?cate=FreeLancerArticl](https://windtaiwan.com/Article.aspx?cate=FreeLancerArticl) | Active Feed ✅ | Industry op-eds and policy/market commentary from Taiwan offshore wind practitioners. |
| 34 | 34 | OffshoreWIND.biz (also in TW/JP/KR) | [https://www.offshorewind.biz/feed/](https://www.offshorewind.biz/feed/) | Active Feed ✅ | Dedicated global offshore wind news wire (up to 50 recent items with native RSS categories). |
| 35 | 35 | Recharge News | [https://services.rechargenews.com/api/feed/rss](https://services.rechargenews.com/api/feed/rss) | Active Feed ✅ | Global offshore wind, renewable policy, and clean energy corporate news wire. |
| 36 | 36 | Windpower Monthly | [https://www.windpowermonthly.com/rss/news](https://www.windpowermonthly.com/rss/news) | Active Feed ✅ | Windpower Monthly news wire (pure onshore-only stories filtered out). |
| 37 | 37 | Windpower Engineering & Development | [https://feeds.feedburner.com/WindpowerEngineering](https://feeds.feedburner.com/WindpowerEngineering) | Active Feed ✅ | Wind turbine engineering, blades, foundations, and offshore technology. |
| 38 | 38 | CleanTechnica (Wind Energy) | [https://cleantechnica.com/category/clean-power/wind-energy/feed/](https://cleantechnica.com/category/clean-power/wind-energy/feed/) | Active Feed ✅ | Dedicated wind energy news and deployment analysis feed. |
| 39 | 39 | GWEC (Global Wind Energy Council) | [https://www.gwec.net/gwec-news/rss.xml](https://www.gwec.net/gwec-news/rss.xml) | Active Feed ✅ | Global Wind Energy Council reports, market outlooks, and international offshore wind policy news. |
| 40 | 40 | REVE (Wind Energy & EV Review) | [https://www.evwind.es/feed](https://www.evwind.es/feed) | Active Feed ✅ | Global offshore wind installations, OEM announcements, and country statistics. |
| 41 | 41 | Windfair | [https://w3.windfair.net/wind-energy/news.rss](https://w3.windfair.net/wind-energy/news.rss) | Active Feed ✅ | International wind power equipment, offshore wind projects, and supply chain wire. |
| 42 | 42 | Windpowernl | [https://windpowernl.com/feed/](https://windpowernl.com/feed/) | Active Feed ✅ | Dutch and North Sea offshore wind farms, tenders, ports, and grid updates. |
| 43 | 43 | WindTAIWAN - International Trends (also in TW/JP/KR) | [https://windtaiwan.com/Article.aspx?cate=ARC00005](https://windtaiwan.com/Article.aspx?cate=ARC00005) | Active Feed ✅ | Global offshore wind trends and APAC cross-market analysis from WindTAIWAN. |
| 44 | 44 | gCaptain | [https://gcaptain.com/feed/](https://gcaptain.com/feed/) | Active Feed ✅ | Maritime shipping, offshore construction vessels, WTIVs, and port news (wind-filtered). |
| 45 | 45 | Splash247 | [https://splash247.com/feed/](https://splash247.com/feed/) | Active Feed ✅ | Offshore support vessels (SOV/CSOV), shipyards, and marine contracting news (wind-filtered). |
| 46 | 46 | Energy-Storage.News | [https://www.energy-storage.news/feed/](https://www.energy-storage.news/feed/) | Active Feed ✅ | Grid-scale BESS and offshore wind grid integration news (wind-filtered). |
| 47 | 47 | WindEurope (Newsroom) | [https://windeurope.org/feed/](https://windeurope.org/feed/) | Active Feed ✅ | European wind industry association policy updates, auction tracking, and offshore grid declarations. |
| 48 | 48 | EnergyConnects (Offshore Energy) | [https://www.energyconnects.com/rss.xml](https://www.energyconnects.com/rss.xml) | Active Feed ✅ | Global offshore energy, renewables deployment, and maritime infrastructure RSS (wind-filtered). |
| 49 | 49 | Offshore Engineer / OE Digital | [https://www.oedigital.com/news/latest?format=feed](https://www.oedigital.com/news/latest?format=feed) | Active Feed ✅ | Offshore marine engineering, floating wind hulls, subsea cables, and installation vessels (wind-filtered). |
| 50 | 50 | Offshore Magazine (Renewable Energy) | [https://www.offshore-mag.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22renewable-energy%22%7D](https://www.offshore-mag.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22renewable-energy%22%7D) | Active Feed ✅ | Dedicated Offshore Magazine Renewable Energy RSS covering offshore wind engineering, vessels, and projects. |
| 51 | 51 | Offshore Technology | [https://www.offshore-technology.com/feed/](https://www.offshore-technology.com/feed/) | Active Feed ✅ | Global offshore project milestones, FID announcements, and wind farm engineering (wind-filtered). |
| 52 | 52 | Power Technology | [https://www.power-technology.com/feed/](https://www.power-technology.com/feed/) | Active Feed ✅ | Global power generation projects, offshore wind capacity additions, and grid integration (wind-filtered). |
| 53 | 53 | NS Energy | [https://www.nsenergybusiness.com/feed/](https://www.nsenergybusiness.com/feed/) | Active Feed ✅ | Utility-scale power projects, offshore wind farm deals, and turbine contracts (wind-filtered). |
| 54 | 54 | Clean Energy Wire | [https://www.cleanenergywire.org/rss.xml](https://www.cleanenergywire.org/rss.xml) | Active Feed ✅ | German and European energy transition, North Sea/Baltic offshore wind tenders, and policy analysis (wind-filtered). |
| 55 | 55 | Maritime Executive | [https://maritime-executive.com/articles.rss](https://maritime-executive.com/articles.rss) | Active Feed ✅ | Maritime executive news on Jones Act WTIVs, CSOVs, cable-lay vessels, and offshore wind ports (wind-filtered). |
| 56 | 56 | MarineLink | [https://www.marinelink.com/news/rss](https://www.marinelink.com/news/rss) | Active Feed ✅ | Shipbuilding, offshore wind support vessel orders, and marine engineering RSS (wind-filtered). |
| 57 | 57 | ShipUniverse | [https://www.shipuniverse.com/feed/](https://www.shipuniverse.com/feed/) | Active Feed ✅ | Global maritime shipping, offshore wind vessels, and marine fleet operations RSS (wind-filtered). |
| 58 | 58 | Seatrade Maritime | [https://www.seatrade-maritime.com/rss.xml](https://www.seatrade-maritime.com/rss.xml) | Active Feed ✅ | International shipping, offshore support fleets, port logistics, and subsea installation news (wind-filtered). |
| 59 | 59 | Nikkei Asia (Energy) | [https://asia.nikkei.com/rss/feed/nar](https://asia.nikkei.com/rss/feed/nar) | Active Feed ✅ | Pan-Asian business wire covering Japan, Taiwan, and Korea offshore wind tenders and supply chains (wind-filtered). |
| 60 | 60 | Financial Times (Energy) | [https://www.ft.com/energy?format=rss](https://www.ft.com/energy?format=rss) | Active Feed ✅ | FT Energy RSS covering global utility capex, CfD auctions, and offshore wind developer earnings (wind-filtered). |
| 61 | 61 | BloombergNEF | [https://about.bnef.com/feed/](https://about.bnef.com/feed/) | Active Feed ✅ | BNEF research notes covering offshore wind LCOE, global auction pipelines, and clean energy investment (wind-filtered). |
| 62 | 62 | Carbon Brief | [https://www.carbonbrief.org/feed/](https://www.carbonbrief.org/feed/) | Active Feed ✅ | In-depth climate and clean power policy briefings including UK/EU offshore wind auctions and grid analysis (wind-filtered). |
| 63 | 63 | Energy Monitor | [https://www.energymonitor.ai/feed/](https://www.energymonitor.ai/feed/) | Active Feed ✅ | Data journalism on global wind/solar capacity trends, auctions, and energy transition bottlenecks (wind-filtered). |
| 64 | 64 | Canary Media | [https://www.canarymedia.com/rss/](https://www.canarymedia.com/rss/) | Active Feed ✅ | Clean energy policy, US offshore wind supply chain, and grid transmission (wind-filtered). |
| 65 | 65 | Heatmap News | [https://heatmap.news/feeds/feed.rss](https://heatmap.news/feeds/feed.rss) | Active Feed ✅ | Climate policy, permitting, and offshore wind project economics (wind-filtered). |
| 66 | 66 | Utility Dive | [https://www.utilitydive.com/feeds/news/](https://www.utilitydive.com/feeds/news/) | Active Feed ✅ | US power markets, offshore grid interconnection, and BOEM lease coverage (wind-filtered). |
| 67 | 67 | T&D World | [https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D](https://www.tdworld.com/__rss/website-scheduled-content.xml?input=%7B%22sectionAlias%22%3A%22home%22%7D) | Active Feed ✅ | Electric transmission, HVDC cables, and offshore substations (wind-filtered). |
| 68 | 68 | Electrek | [https://electrek.co/feed/](https://electrek.co/feed/) | Active Feed ✅ | Clean energy deployment and US/European offshore wind project updates (wind-filtered). |
| 69 | 69 | Inside Climate News (Offshore Wind) | [https://insideclimatenews.org/tags/offshore-wind/feed/](https://insideclimatenews.org/tags/offshore-wind/feed/) | Active Feed ✅ | Dedicated Inside Climate News offshore wind tag RSS covering US Atlantic/Pacific wind projects and permitting. |
| 70 | 70 | POWER Magazine | [https://www.powermag.com/feed/](https://www.powermag.com/feed/) | Active Feed ✅ | US and global utility generation, offshore wind grid integration, and turbine engineering (wind-filtered). |
| 71 | 71 | RTO Insider | [https://www.rtoinsider.com/feed/](https://www.rtoinsider.com/feed/) | Active Feed ✅ | Regional transmission organization (ISO-NE, NYISO, PJM) offshore wind interconnection and market rules (wind-filtered). |
| 72 | 72 | Latitude Media | [https://www.latitudemedia.com/feed/](https://www.latitudemedia.com/feed/) | Active Feed ✅ | Clean energy grid, offshore power financing, and US clean tech infrastructure coverage (wind-filtered). |
| 73 | 73 | The New York Times (Climate) | [https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml](https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml) | Active Feed ✅ | NYT Climate & Environment RSS covering US offshore wind leasing, litigation, and federal policy (wind-filtered). |
| 74 | 74 | Ocean Energy Resources | [https://ocean-energyresources.com/feed/](https://ocean-energyresources.com/feed/) | Active Feed ✅ | Dedicated offshore wind, marine energy, and North Sea FID/installation news feed. |
| 75 | 75 | Renewable Energy World | [https://www.renewableenergyworld.com/feed/](https://www.renewableenergyworld.com/feed/) | Active Feed ✅ | International renewable power, offshore wind projects, and clean grid coverage (wind-filtered). |
| 76 | 76 | Ocean News & Technology | [https://www.oceannews.com/rss](https://www.oceannews.com/rss) | Active Feed ✅ | Subsea engineering, offshore wind survey vessels, AUV/ROV tech, and marine operations RSS (wind-filtered). |
| 77 | 77 | Hydro International | [https://www.hydro-international.com/rss](https://www.hydro-international.com/rss) | Active Feed ✅ | Hydrography, seabed mapping, UXO/geophysical survey, and offshore wind site characterization RSS (wind-filtered). |
| 78 | 78 | Marine Technology Reporter | [https://www.marinetechnologynews.com/rss](https://www.marinetechnologynews.com/rss) | Active Feed ✅ | Subsea robotics, offshore marine engineering, and maritime equipment news RSS (wind-filtered). |
| 79 | 79 | Smart Japan (スマートジャパン) | [https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml](https://rss.itmedia.co.jp/rss/2.0/smartjapan.xml) | Active Feed ✅ | ITmedia Japanese clean energy and offshore wind market/grid coverage (Japan-scored). |
| 80 | 80 | 日経クロステック (xTECH) エネルギー | [https://xtech.nikkei.com/rss/xtech-ene.rdf](https://xtech.nikkei.com/rss/xtech-ene.rdf) | Active Feed ✅ | Nikkei xTECH Energy RDF feed covering Japanese offshore wind technology, METI rounds, and grid infrastructure (Japan-scored). |
| 81 | 81 | The Japan Times | [https://www.japantimes.co.jp/feed/](https://www.japantimes.co.jp/feed/) | Active Feed ✅ | English-language Japanese national press covering METI offshore auctions, Mitsubishi, JERA, and floating wind (Japan-scored). |
| 82 | 82 | NHK News | [https://www3.nhk.or.jp/rss/news/cat0.xml](https://www3.nhk.or.jp/rss/news/cat0.xml) | Active Feed ✅ | NHK public broadcaster RSS covering Japanese national energy policy and Akita/Nagasaki offshore wind updates (Japan-scored). |
| 83 | 83 | Korea Wind Intelligence | [https://www.koreawindintel.com/rss/](https://www.koreawindintel.com/rss/) | Active Feed ✅ | Dedicated South Korean offshore wind intelligence briefings, tenders, and project trackers. |
| 84 | 84 | Electric Times (전기신문) | [https://www.electimes.com/rss/allArticle.xml](https://www.electimes.com/rss/allArticle.xml) | Active Feed ✅ | South Korean power grid, renewable energy, and offshore wind industry daily (Korea-scored). |
| 85 | 85 | Energy News (에너지신문) | [https://www.energy-news.co.kr/rss/allArticle.xml](https://www.energy-news.co.kr/rss/allArticle.xml) | Active Feed ✅ | Korean energy policy, KEPCO/MOTIE tenders, and offshore wind trade wire (Korea-scored). |
| 86 | 86 | Today Energy (투데이에너지) | [https://www.todayenergy.kr/rss/allArticle.xml](https://www.todayenergy.kr/rss/allArticle.xml) | Active Feed ✅ | Korean renewable energy, wind manufacturing, and policy coverage (Korea-scored). |
| 87 | 87 | E2 News (이투뉴스) | [https://www.e2news.com/rss/allArticle.xml](https://www.e2news.com/rss/allArticle.xml) | Active Feed ✅ | Korean energy transition, offshore wind auctions, and developer news (Korea-scored). |
| 88 | 88 | 머니투데이 Money Today RSS | [https://rss.mt.co.kr/mt_news.xml](https://rss.mt.co.kr/mt_news.xml) | Active Feed ✅ | Korean financial daily covering offshore wind tenders, KEPCO, Doosan, and CS Wind (Korea-scored). |
| 89 | 89 | 세계일보 Segye Ilbo RSS | [https://www.segye.com/Articles/RSSList/segye_recent.xml](https://www.segye.com/Articles/RSSList/segye_recent.xml) | Active Feed ✅ | Korean national daily covering MOTIE energy policy and regional wind projects (Korea-scored). |
| 90 | 90 | 뉴스타파 Newstapa RSS | [https://newstapa.org/rss](https://newstapa.org/rss) | Active Feed ✅ | Korean investigative journalism covering public energy policy and offshore wind permitting (Korea-scored). |
| 91 | 91 | 연합뉴스 Yonhap News RSS | [https://www.yna.co.kr/rss/news.xml](https://www.yna.co.kr/rss/news.xml) | Active Feed ✅ | South Korea primary news wire covering MOTIE, KEPCO, Sinan, Ulsan, and offshore wind auctions (Korea-scored). |
| 92 | 92 | 전자신문 ETNews RSS | [https://rss.etnews.com/Section901.xml](https://rss.etnews.com/Section901.xml) | Active Feed ✅ | Korean technology and energy industry daily covering wind grids, renewables, and industrial supply chains (Korea-scored). |
| 93 | 93 | 한국경제 Hankyung RSS | [https://www.hankyung.com/feed/all-news](https://www.hankyung.com/feed/all-news) | Active Feed ✅ | Korea Economic Daily covering Hanwha Ocean, Doosan, SK, CS Wind, and offshore project finance (Korea-scored). |
| 94 | 94 | 에너지데일리 Energy Daily RSS | [https://cdn.energydaily.co.kr/rss/gn_rss_allArticle.xml](https://cdn.energydaily.co.kr/rss/gn_rss_allArticle.xml) | Active Feed ✅ | Dedicated Korean energy wire covering offshore wind special law, RPS tenders, and maritime grid (Korea-scored). |
| 95 | 95 | Business Korea RSS | [https://www.businesskorea.co.kr/rss/gns_allArticle.xml](https://www.businesskorea.co.kr/rss/gns_allArticle.xml) | Active Feed ✅ | English-language Korean business coverage of offshore wind shipyards, turbines, and EPC contracts (Korea-scored). |
| 96 | 96 | The Korea Herald RSS | [https://www.koreaherald.com/rss/newsAll](https://www.koreaherald.com/rss/newsAll) | Active Feed ✅ | English-language Korean daily covering offshore wind policy, Ulsan floating wind, and MOTIE rounds (Korea-scored). |

> **Subcategory Subtotal / 子分類小計 (直接訂閱 RSS / Atom 與網頁端點):** **96 links** *(Category running count / 分類累計: 96 / 222)*

### 19.2 Google News Search Queries — Taiwan / Google 新聞搜尋查詢（台灣） (45 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 97 | 1 | Google News (EN-US) - Broad Taiwan Wind | [https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22%20OR%20%22wind%20energy%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22%20OR%20%22wind%20energy%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | English coverage of Taiwan offshore wind projects, policies, and market news (last 7 days). |
| 98 | 2 | Google News (EN-US) - Taiwan Developers & Farms | [https://news.google.com/rss/search?q=(%22Hai%20Long%22%20OR%20%22Fengmiao%22%20OR%20%22Formosa%201%22%20OR%20%22Formosa%202%22%20OR%20%22Formosa%204%22%20OR%20%22Yunneng%22%20OR%20%22Zhong%20Neng%22%20OR%20%22Orsted%22%20OR%20%22Synera%22%20OR%20%22CIP%22%20OR%20%22Northland%20Power%22%20OR%20%22RWE%22%20OR%20%22EDF%22%20OR%20%22Iberdrola%22%20OR%20%22Skyborn%22%20OR%20%22Corio%22%20OR%20%22JERA%22)%20Taiwan%20(wind%20OR%20energy)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22Hai%20Long%22%20OR%20%22Fengmiao%22%20OR%20%22Formosa%201%22%20OR%20%22Formosa%202%22%20OR%20%22Formosa%204%22%20OR%20%22Yunneng%22%20OR%20%22Zhong%20Neng%22%20OR%20%22Orsted%22%20OR%20%22Synera%22%20OR%20%22CIP%22%20OR%20%22Northland%20Power%22%20OR%20%22RWE%22%20OR%20%22EDF%22%20OR%20%22Iberdrola%22%20OR%20%22Skyborn%22%20OR%20%22Corio%22%20OR%20%22JERA%22)%20Taiwan%20(wind%20OR%20energy)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks Hai Long, Fengmiao, Formosa 1-4, Yunneng, Zhong Neng, Ørsted, Synera, CIP, Northland, RWE, EDF, Iberdrola, Skyborn, Corio, and JERA in Taiwan. |
| 99 | 3 | Google News (EN-US) - TW & Trade EN site: Index | [https://news.google.com/rss/search?q=Taiwan%20(%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20energy%22%20OR%20%22offshore%20wind%22%20OR%20%22wind%20farm%22)%20(%22Focus%20Taiwan%22%20OR%20%22Taipei%20Times%22%20OR%20Taipower%20OR%20MOEA%20OR%20Orsted%20OR%20Synera%20OR%20CIP%20OR%20Northland%20OR%20Yunneng%20OR%20Fengmiao%20OR%20site%3Ataiwannews.com.tw%20OR%20site%3Afocustaiwan.tw%20OR%20site%3Awindtech-international.com%20OR%20site%3Aenergy-omni.com%20OR%20site%3Aorsted.tw%20OR%20site%3Acip.dk%20OR%20site%3Asreglobal.com%20OR%20site%3Ayunlin-offshore.com%20OR%20site%3Ahailongoffshorewind.com%20OR%20site%3Atpc-offshorewind-p2.tw%20OR%20site%3Alinkedin.com%2Fcompany%2Fsynerarenewableenergy%20OR%20site%3Alinkedin.com%2Fcompany%2Fskyborn-renewables%20OR%20site%3Alinkedin.com%2Fcompany%2Fhai-long-offshore-wind-project)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Taiwan%20(%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20energy%22%20OR%20%22offshore%20wind%22%20OR%20%22wind%20farm%22)%20(%22Focus%20Taiwan%22%20OR%20%22Taipei%20Times%22%20OR%20Taipower%20OR%20MOEA%20OR%20Orsted%20OR%20Synera%20OR%20CIP%20OR%20Northland%20OR%20Yunneng%20OR%20Fengmiao%20OR%20site%3Ataiwannews.com.tw%20OR%20site%3Afocustaiwan.tw%20OR%20site%3Awindtech-international.com%20OR%20site%3Aenergy-omni.com%20OR%20site%3Aorsted.tw%20OR%20site%3Acip.dk%20OR%20site%3Asreglobal.com%20OR%20site%3Ayunlin-offshore.com%20OR%20site%3Ahailongoffshorewind.com%20OR%20site%3Atpc-offshorewind-p2.tw%20OR%20site%3Alinkedin.com%2Fcompany%2Fsynerarenewableenergy%20OR%20site%3Alinkedin.com%2Fcompany%2Fskyborn-renewables%20OR%20site%3Alinkedin.com%2Fcompany%2Fhai-long-offshore-wind-project)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Taiwan News, Focus Taiwan, Windtech International, EnergyOMNI, Ørsted Taiwan, CIP, SRE, Yunlin, Hai Long, Skyborn, and TPC Phase 2 portals. |
| 100 | 4 | Google News (EN-US) - TW English Business & Policy Press | [https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22green%20power%22%20OR%20%22renewable%20energy%22)%20(site%3Adigitimes.com%20OR%20site%3Ataiwanplus.com%20OR%20site%3Ataiwantoday.tw%20OR%20site%3Aenglish.cw.com.tw%20OR%20site%3Atopics.amcham.com.tw)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22green%20power%22%20OR%20%22renewable%20energy%22)%20(site%3Adigitimes.com%20OR%20site%3Ataiwanplus.com%20OR%20site%3Ataiwantoday.tw%20OR%20site%3Aenglish.cw.com.tw%20OR%20site%3Atopics.amcham.com.tw)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes DIGITIMES, TaiwanPlus, Taiwan Today (MOFA), CommonWealth English, and Taiwan Business Topics (AmCham). |
| 101 | 5 | Google News (ZH-TW) - Core 離岸風電 | [https://news.google.com/rss/search?q=%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Primary Traditional Chinese offshore wind news feed across all Taiwanese media. |
| 102 | 6 | Google News (ZH-TW) - Windfarms & Floating Wind | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%AE%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB)%20%E5%8F%B0%E7%81%A3%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%AE%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB)%20%E5%8F%B0%E7%81%A3%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Captures Taiwan wind farm updates, floating wind demonstrations, and wind generation news. |
| 103 | 7 | Google News (ZH-TW) - Policy, Zonal Dev & EIA | [https://news.google.com/rss/search?q=(%E5%8D%80%E5%A1%8A%E9%96%8B%E7%99%BC%20OR%203-3%20OR%20%E9%A2%A8%E9%9B%BB%E5%9C%8B%E7%94%A2%E5%8C%96%20OR%20TOWIA%20OR%20%E8%83%BD%E6%BA%90%E7%BD%B2%20OR%20%E7%B6%93%E6%BF%9F%E9%83%A8%20OR%20%E7%94%A2%E7%99%BC%E7%BD%B2%20OR%20%E8%88%AA%E6%B8%AF%E5%B1%80%20OR%20%E6%B5%B7%E4%BF%9D%E7%BD%B2%20OR%20%E6%BC%81%E6%A5%AD%E7%BD%B2%20OR%20%E7%92%B0%E5%A2%83%E9%83%A8%E7%92%B0%E8%A9%95)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E5%8D%80%E5%A1%8A%E9%96%8B%E7%99%BC%20OR%203-3%20OR%20%E9%A2%A8%E9%9B%BB%E5%9C%8B%E7%94%A2%E5%8C%96%20OR%20TOWIA%20OR%20%E8%83%BD%E6%BA%90%E7%BD%B2%20OR%20%E7%B6%93%E6%BF%9F%E9%83%A8%20OR%20%E7%94%A2%E7%99%BC%E7%BD%B2%20OR%20%E8%88%AA%E6%B8%AF%E5%B1%80%20OR%20%E6%B5%B7%E4%BF%9D%E7%BD%B2%20OR%20%E6%BC%81%E6%A5%AD%E7%BD%B2%20OR%20%E7%92%B0%E5%A2%83%E9%83%A8%E7%92%B0%E8%A9%95)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Tracks Round 3 Zonal Development, Round 3.3, localization, TOWIA, MOEA, IDA, MOTCMPB, OCA, Fisheries Agency, and MOENV EIA reviews. |
| 104 | 8 | Google News (ZH-TW) - CPPA, T-REC & Project Finance | [https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20CPPA%20OR%20%E8%B3%BC%E5%94%AE%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%E8%BD%89%E4%BE%9B%20OR%20%E5%8F%B0%E6%99%BA%E9%9B%BB%20OR%20%E5%B0%8F%E9%A1%8D%E7%B6%A0%E9%9B%BB%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E6%86%91%E8%AD%89%20OR%20T-REC%20OR%20RE100%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E8%9E%8D%E4%BF%9D%20OR%20%E5%8F%B0%E7%A9%8D%E9%9B%BB)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20CPPA%20OR%20%E8%B3%BC%E5%94%AE%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%E8%BD%89%E4%BE%9B%20OR%20%E5%8F%B0%E6%99%BA%E9%9B%BB%20OR%20%E5%B0%8F%E9%A1%8D%E7%B6%A0%E9%9B%BB%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E6%86%91%E8%AD%89%20OR%20T-REC%20OR%20RE100%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E8%9E%8D%E4%BF%9D%20OR%20%E5%8F%B0%E7%A9%8D%E9%9B%BB)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Tracks green power wheeling, TSEE, small-lot green power, corporate PPAs, RE100, T-REC, syndicated loans, credit guarantees, and TSMC offtake. |
| 105 | 9 | Google News (ZH-TW) - TW Developers & Farms | [https://news.google.com/rss/search?q=(%E6%B2%83%E6%97%AD%20OR%20%E9%A2%A8%E7%9D%BF%20OR%20%E6%B5%B7%E9%BE%8D%20OR%20%E6%B8%A2%E5%A6%99%20OR%20%E5%85%81%E8%83%BD%20OR%20%E4%B8%AD%E8%83%BD%20OR%20%E6%B5%B7%E7%9B%9B%20OR%20%E5%8F%88%E5%BE%B7%20OR%20%E6%B5%B7%E9%BC%8E%20OR%20%E6%B5%B7%E5%BB%A3%20OR%20%E6%B5%B7%E7%A2%A9%20OR%20%E7%92%B0%E6%B4%8B%20OR%20%E5%8F%B0%E4%BA%9E%20OR%20%E9%9F%8B%E8%83%BD%20OR%20%E5%AF%8C%E5%B4%B4%20OR%20%E5%8C%97%E9%99%B8%E8%83%BD%E6%BA%90%20OR%20%E5%93%A5%E6%9C%AC%E5%93%88%E6%A0%B9%E5%9F%BA%E7%A4%8E%E5%BB%BA%E8%A8%AD%20OR%20%E8%90%8A%E8%8C%B5%20OR%20%E6%B3%95%E9%9B%BB%20OR%20%E9%81%93%E9%81%94%E7%88%BE%20OR%20%E7%A7%91%E7%90%86%E6%AD%90%20OR%20%E6%8D%B7%E7%86%B1%20OR%20CIP)%20(%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%9B%A2%E5%B2%B8)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E6%B2%83%E6%97%AD%20OR%20%E9%A2%A8%E7%9D%BF%20OR%20%E6%B5%B7%E9%BE%8D%20OR%20%E6%B8%A2%E5%A6%99%20OR%20%E5%85%81%E8%83%BD%20OR%20%E4%B8%AD%E8%83%BD%20OR%20%E6%B5%B7%E7%9B%9B%20OR%20%E5%8F%88%E5%BE%B7%20OR%20%E6%B5%B7%E9%BC%8E%20OR%20%E6%B5%B7%E5%BB%A3%20OR%20%E6%B5%B7%E7%A2%A9%20OR%20%E7%92%B0%E6%B4%8B%20OR%20%E5%8F%B0%E4%BA%9E%20OR%20%E9%9F%8B%E8%83%BD%20OR%20%E5%AF%8C%E5%B4%B4%20OR%20%E5%8C%97%E9%99%B8%E8%83%BD%E6%BA%90%20OR%20%E5%93%A5%E6%9C%AC%E5%93%88%E6%A0%B9%E5%9F%BA%E7%A4%8E%E5%BB%BA%E8%A8%AD%20OR%20%E8%90%8A%E8%8C%B5%20OR%20%E6%B3%95%E9%9B%BB%20OR%20%E9%81%93%E9%81%94%E7%88%BE%20OR%20%E7%A7%91%E7%90%86%E6%AD%90%20OR%20%E6%8D%B7%E7%86%B1%20OR%20CIP)%20(%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%9B%A2%E5%B2%B8)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Tracks major Taiwan developers & projects in Traditional Chinese (Ørsted, Synera, Hai Long, Fengmiao, Yunneng, Zhong Neng, Youde, Haiguang, Haishuo, Taiya, Vena, Shinfox/Foxwell, CIP, RWE, EDF, etc.). |
| 106 | 10 | Google News (ZH-TW) - Local Supply Chain & OEMs | [https://news.google.com/rss/search?q=(%E4%B8%96%E7%B4%80%E9%8B%BC%20OR%20%E4%B8%96%E7%B4%80%E9%A2%A8%E9%9B%BB%20OR%20%E4%B8%96%E7%B4%80%E8%83%BD%E6%BA%90%20OR%20%E8%88%88%E9%81%94%E6%B5%B7%E5%9F%BA%20OR%20%E6%A3%AE%E5%B4%B4%20OR%20%E6%B0%B8%E5%86%A0%20OR%20%E6%9D%B1%E6%96%B9%E9%A2%A8%E8%83%BD%20OR%20%E5%8F%B0%E8%88%B9%E7%92%B0%E6%B5%B7%20OR%20%E5%A4%A9%E5%8A%9B%20OR%20%E4%B8%8A%E7%B7%AF%20OR%20%E8%8F%AF%E6%96%B0%20OR%20%E5%A4%A7%E4%BA%9E%20OR%20%E6%9D%B1%E5%85%83%20OR%20%E4%B8%AD%E8%88%88%E9%9B%BB%20OR%20%E8%8F%AF%E5%9F%8E%20OR%20%E4%BA%9E%E5%8A%9B%20OR%20%E9%87%91%E8%B1%90%20OR%20NKT)%20(%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%9B%A2%E5%B2%B8%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E4%B8%96%E7%B4%80%E9%8B%BC%20OR%20%E4%B8%96%E7%B4%80%E9%A2%A8%E9%9B%BB%20OR%20%E4%B8%96%E7%B4%80%E8%83%BD%E6%BA%90%20OR%20%E8%88%88%E9%81%94%E6%B5%B7%E5%9F%BA%20OR%20%E6%A3%AE%E5%B4%B4%20OR%20%E6%B0%B8%E5%86%A0%20OR%20%E6%9D%B1%E6%96%B9%E9%A2%A8%E8%83%BD%20OR%20%E5%8F%B0%E8%88%B9%E7%92%B0%E6%B5%B7%20OR%20%E5%A4%A9%E5%8A%9B%20OR%20%E4%B8%8A%E7%B7%AF%20OR%20%E8%8F%AF%E6%96%B0%20OR%20%E5%A4%A7%E4%BA%9E%20OR%20%E6%9D%B1%E5%85%83%20OR%20%E4%B8%AD%E8%88%88%E9%9B%BB%20OR%20%E8%8F%AF%E5%9F%8E%20OR%20%E4%BA%9E%E5%8A%9B%20OR%20%E9%87%91%E8%B1%90%20OR%20NKT)%20(%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%9B%A2%E5%B2%B8%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Tracks Century Wind, Hsinda Marine, Shinfox, Yeong Guan, Dong Fang, CDWE, Tien Li, Swancor, Walsin/NKT, Taya, TECO, CHEM, Fortune, Allis, Chin Fong. |
| 107 | 11 | Google News (ZH-TW) - Vessels, Ports & Maritime | [https://news.google.com/rss/search?q=(%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B%20OR%20%E9%A2%A8%E9%9B%BB%E7%B6%AD%E9%81%8B%20OR%20%E6%B0%B4%E4%B8%8B%E5%9F%BA%E7%A4%8E%20OR%20%E5%AE%89%E8%A3%9D%E8%88%B9%20OR%20%E4%BD%88%E7%BA%9C%E8%88%B9%20OR%20%E7%B6%AD%E9%81%8B%E8%88%B9%20OR%20%E7%A4%99%E8%88%AA%E5%85%AC%E5%91%8A%20OR%20%E8%88%AA%E8%A1%8C%E5%AE%89%E5%85%A8%20OR%20%E5%98%89%E6%99%82%E8%88%AA%E9%81%8B%20OR%20%E5%8F%B0%E4%B8%AD%E6%B8%AF%20OR%20%E5%8F%B0%E5%8C%97%E6%B8%AF%20OR%20%E8%88%88%E9%81%94%E6%B8%AF%20OR%20%E9%AB%98%E9%9B%84%E6%B8%AF%20OR%20%E5%AE%89%E5%B9%B3%E6%B8%AF)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B%20OR%20%E9%A2%A8%E9%9B%BB%E7%B6%AD%E9%81%8B%20OR%20%E6%B0%B4%E4%B8%8B%E5%9F%BA%E7%A4%8E%20OR%20%E5%AE%89%E8%A3%9D%E8%88%B9%20OR%20%E4%BD%88%E7%BA%9C%E8%88%B9%20OR%20%E7%B6%AD%E9%81%8B%E8%88%B9%20OR%20%E7%A4%99%E8%88%AA%E5%85%AC%E5%91%8A%20OR%20%E8%88%AA%E8%A1%8C%E5%AE%89%E5%85%A8%20OR%20%E5%98%89%E6%99%82%E8%88%AA%E9%81%8B%20OR%20%E5%8F%B0%E4%B8%AD%E6%B8%AF%20OR%20%E5%8F%B0%E5%8C%97%E6%B8%AF%20OR%20%E8%88%88%E9%81%94%E6%B8%AF%20OR%20%E9%AB%98%E9%9B%84%E6%B8%AF%20OR%20%E5%AE%89%E5%B9%B3%E6%B8%AF)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Tracks marine engineering, WTIV/CSOV/CTV/cable-lay vessels, navigation warnings, PKR Offshore, and Taiwan wind ports. |
| 108 | 12 | Google News (ZH-TW) - Major Financial & News Outlets | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93)%20(site%3Actee.com.tw%20OR%20site%3Audn.com%20OR%20site%3Amoney.udn.com%20OR%20site%3Altn.com.tw%20OR%20site%3Atechnews.tw%20OR%20site%3Anownews.com%20OR%20site%3Astorm.mg%20OR%20site%3Asetn.com%20OR%20site%3An.yam.com%20OR%20site%3Auanalyze.com.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93)%20(site%3Actee.com.tw%20OR%20site%3Audn.com%20OR%20site%3Amoney.udn.com%20OR%20site%3Altn.com.tw%20OR%20site%3Atechnews.tw%20OR%20site%3Anownews.com%20OR%20site%3Astorm.mg%20OR%20site%3Asetn.com%20OR%20site%3An.yam.com%20OR%20site%3Auanalyze.com.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Commercial Times (CTEE), UDN, Money UDN, LTN, TechNews, NOWnews, Storm Media, SETN, n.yam, and UAnalyze. |
| 109 | 13 | Google News (ZH-TW) - Broadcast, Weekly, Finance & Env Press | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93%20OR%20%E9%A2%A8%E9%9B%BB)%20(site%3Achinatimes.com%20OR%20site%3Awantrich.chinatimes.com%20OR%20site%3Amirrormedia.mg%20OR%20site%3Aettoday.net%20OR%20site%3Atvbs.com.tw%20OR%20site%3Aftvnews.com.tw%20OR%20site%3Acnyes.com%20OR%20site%3Amoneydj.com%20OR%20site%3Atw.stock.yahoo.com%20OR%20site%3Awealth.com.tw%20OR%20site%3Agvm.com.tw%20OR%20site%3Amanagertoday.com.tw%20OR%20site%3Ainside.com.tw%20OR%20site%3Anewsmarket.com.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93%20OR%20%E9%A2%A8%E9%9B%BB)%20(site%3Achinatimes.com%20OR%20site%3Awantrich.chinatimes.com%20OR%20site%3Amirrormedia.mg%20OR%20site%3Aettoday.net%20OR%20site%3Atvbs.com.tw%20OR%20site%3Aftvnews.com.tw%20OR%20site%3Acnyes.com%20OR%20site%3Amoneydj.com%20OR%20site%3Atw.stock.yahoo.com%20OR%20site%3Awealth.com.tw%20OR%20site%3Agvm.com.tw%20OR%20site%3Amanagertoday.com.tw%20OR%20site%3Ainside.com.tw%20OR%20site%3Anewsmarket.com.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes China Times/Wantrich, Mirror Media, ETtoday, TVBS, FTV, Anue/cnyes, MoneyDJ, Yahoo Stock TW, Wealth, GVM, Manager Today, Inside, and News&Market. |
| 110 | 14 | Google News (ZH-TW) - CNA, PTS, Reporter & Energy Press | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%E8%BD%89%E4%BE%9B)%20(site%3Acna.com.tw%20OR%20site%3Anews.pts.org.tw%20OR%20site%3Atwreporter.org%20OR%20site%3Areccessary.com%20OR%20site%3Aenergy-omni.com%20OR%20site%3Apoxa.io%20OR%20site%3Aenergytrend.com.tw%20OR%20site%3Ae-info.org.tw%20OR%20site%3Acw.com.tw%20OR%20site%3Abnext.com.tw%20OR%20site%3Abusinesstoday.com.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%E8%BD%89%E4%BE%9B)%20(site%3Acna.com.tw%20OR%20site%3Anews.pts.org.tw%20OR%20site%3Atwreporter.org%20OR%20site%3Areccessary.com%20OR%20site%3Aenergy-omni.com%20OR%20site%3Apoxa.io%20OR%20site%3Aenergytrend.com.tw%20OR%20site%3Ae-info.org.tw%20OR%20site%3Acw.com.tw%20OR%20site%3Abnext.com.tw%20OR%20site%3Abusinesstoday.com.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes CNA, PTS, The Reporter, Reccessary, EnergyOMNI, POXA, EnergyTrend, TEIA, CommonWealth, BusinessNext, and Business Today. |
| 111 | 15 | Google News (ZH-TW) - Regulatory, EIA, MOPS & Procurement | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E7%A4%99%E8%88%AA%E5%85%AC%E5%91%8A)%20(site%3Amoeaea.gov.tw%20OR%20site%3Amoenv.gov.tw%20OR%20site%3Amotcmpb.gov.tw%20OR%20site%3Afa.gov.tw%20OR%20site%3Atrec.org.tw%20OR%20site%3Apcc.gov.tw%20OR%20site%3Amops.twse.com.tw%20OR%20site%3Amtic.org.tw%20OR%20%22%E6%94%BF%E5%BA%9C%E9%9B%BB%E5%AD%90%E6%8E%A1%E8%B3%BC%E7%B6%B2%22%20OR%20%22%E5%85%AC%E9%96%8B%E8%B3%87%E8%A8%8A%E8%A7%80%E6%B8%AC%E7%AB%99%22%20OR%20%22%E5%9C%8B%E5%AE%B6%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E6%86%91%E8%AD%89%E4%B8%AD%E5%BF%83%22)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E7%A4%99%E8%88%AA%E5%85%AC%E5%91%8A)%20(site%3Amoeaea.gov.tw%20OR%20site%3Amoenv.gov.tw%20OR%20site%3Amotcmpb.gov.tw%20OR%20site%3Afa.gov.tw%20OR%20site%3Atrec.org.tw%20OR%20site%3Apcc.gov.tw%20OR%20site%3Amops.twse.com.tw%20OR%20site%3Amtic.org.tw%20OR%20%22%E6%94%BF%E5%BA%9C%E9%9B%BB%E5%AD%90%E6%8E%A1%E8%B3%BC%E7%B6%B2%22%20OR%20%22%E5%85%AC%E9%96%8B%E8%B3%87%E8%A8%8A%E8%A7%80%E6%B8%AC%E7%AB%99%22%20OR%20%22%E5%9C%8B%E5%AE%B6%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E6%86%91%E8%AD%89%E4%B8%AD%E5%BF%83%22)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes MOEA EA, MOENV EIA, MOTCMPB, Fisheries Agency, T-REC, PCC e-Procurement, TWSE MOPS, and MTIC. |
| 112 | 16 | Google News (ZH-TW) - Extended TW Print & Clean Energy Press | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB)%20(site%3Ataisounds.com%20OR%20site%3Acdns.com.tw%20OR%20site%3Atssdnews.com.tw%20OR%20site%3Anews.ebc.net.tw%20OR%20site%3Abusinessweekly.com.tw%20OR%20site%3Aopinion.cw.com.tw%20OR%20site%3Acsr.cw.com.tw%20OR%20site%3Amarine.org.tw%20OR%20site%3Aenergytaiwan.com.tw%20OR%20site%3Awindenergy-asia.com)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB)%20(site%3Ataisounds.com%20OR%20site%3Acdns.com.tw%20OR%20site%3Atssdnews.com.tw%20OR%20site%3Anews.ebc.net.tw%20OR%20site%3Abusinessweekly.com.tw%20OR%20site%3Aopinion.cw.com.tw%20OR%20site%3Acsr.cw.com.tw%20OR%20site%3Amarine.org.tw%20OR%20site%3Aenergytaiwan.com.tw%20OR%20site%3Awindenergy-asia.com)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes TaiSounds, China Daily News, Taiwan Shin Sheng, EBC News, Business Weekly, Opinion@CW, CSR@CW, Marine.org.tw, Energy Taiwan, and Wind Energy Asia. |
| 113 | 17 | Google News (ZH-TW) - TW Energy & Marine Engineering Journals | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E6%B5%B7%E6%B4%8B%E5%B7%A5%E7%A8%8B%20OR%20%E6%B5%B7%E5%9F%9F%E5%9C%B0%E5%B7%A5%20OR%20%E6%B5%AE%E5%BC%8F%E9%A2%A8%E6%A9%9F%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B)%20(site%3Actci.org.tw%20OR%20site%3Aciche.org.tw%20OR%20site%3Atier.org.tw%20OR%20site%3Atsoe.org.tw%20OR%20site%3Ateff.org.tw%20OR%20site%3Aenergypark.org.tw%20OR%20site%3Ageotech.org.tw%20OR%20site%3Aenergymagazine.tw%20OR%20site%3Aesoe.ntu.edu.tw%20OR%20site%3Ancree.org%20OR%20site%3Anarlabs.org.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E6%B5%B7%E6%B4%8B%E5%B7%A5%E7%A8%8B%20OR%20%E6%B5%B7%E5%9F%9F%E5%9C%B0%E5%B7%A5%20OR%20%E6%B5%AE%E5%BC%8F%E9%A2%A8%E6%A9%9F%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B)%20(site%3Actci.org.tw%20OR%20site%3Aciche.org.tw%20OR%20site%3Atier.org.tw%20OR%20site%3Atsoe.org.tw%20OR%20site%3Ateff.org.tw%20OR%20site%3Aenergypark.org.tw%20OR%20site%3Ageotech.org.tw%20OR%20site%3Aenergymagazine.tw%20OR%20site%3Aesoe.ntu.edu.tw%20OR%20site%3Ancree.org%20OR%20site%3Anarlabs.org.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes CTCI Foundation, CICHE, TIER, TSOE, TEFF, Energy Park, Geotech Foundation, Energy Magazine, NTU ESOE, NCREE, and NARLabs. |
| 114 | 18 | Google News (ZH-TW) - TW Think Tanks & Academic Research | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E6%A9%9F%E5%9F%BA%E7%A4%8E%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E8%83%BD%E6%BA%90%E6%94%BF%E7%AD%96)%20(site%3Aitri.org.tw%20OR%20site%3Acier.edu.tw%20OR%20site%3Arsprc.ntu.edu.tw%20OR%20site%3Atri.org.tw%20OR%20site%3Amirdc.org.tw%20OR%20site%3Anepii.tw%20OR%20site%3Ancku.edu.tw%20OR%20site%3Antou.edu.tw%20OR%20site%3Antu.edu.tw%20OR%20site%3Aairitilibrary.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E6%A9%9F%E5%9F%BA%E7%A4%8E%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E8%83%BD%E6%BA%90%E6%94%BF%E7%AD%96)%20(site%3Aitri.org.tw%20OR%20site%3Acier.edu.tw%20OR%20site%3Arsprc.ntu.edu.tw%20OR%20site%3Atri.org.tw%20OR%20site%3Amirdc.org.tw%20OR%20site%3Anepii.tw%20OR%20site%3Ancku.edu.tw%20OR%20site%3Antou.edu.tw%20OR%20site%3Antu.edu.tw%20OR%20site%3Aairitilibrary.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes ITRI, CIER, RSPRC NTU, TRI, MIRDC, NEP-II, NCKU, NTOU, NTU, and Airiti Library. |
| 115 | 19 | Google News (ZH-TW) - OCA, BSMI, NAMR, Geology, Finance & Tenders | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C)%20(site%3Aoca.gov.tw%20OR%20site%3Absmi.gov.tw%20OR%20site%3Anamr.gov.tw%20OR%20site%3Awindpower.geologycloud.tw%20OR%20site%3Acwa.gov.tw%20OR%20site%3Acbc.gov.tw%20OR%20site%3Afsc.gov.tw%20OR%20site%3Anlia.org.tw%20OR%20site%3Aba.org.tw%20OR%20site%3Atabf.org.tw%20OR%20site%3Atenders.insightarise.com%20OR%20site%3Aorstedprocurement.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C)%20(site%3Aoca.gov.tw%20OR%20site%3Absmi.gov.tw%20OR%20site%3Anamr.gov.tw%20OR%20site%3Awindpower.geologycloud.tw%20OR%20site%3Acwa.gov.tw%20OR%20site%3Acbc.gov.tw%20OR%20site%3Afsc.gov.tw%20OR%20site%3Anlia.org.tw%20OR%20site%3Aba.org.tw%20OR%20site%3Atabf.org.tw%20OR%20site%3Atenders.insightarise.com%20OR%20site%3Aorstedprocurement.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes OCA, BSMI, NAMR, GeologyCloud, CWA Open Data, CBC, FSC, NLIA, Bankers Association, TABF, InsightArise Tenders, and Ørsted Procurement. |
| 116 | 20 | Google News (ZH-TW) - TW Project & Developer Portals | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%22offshore%20wind%22)%20(site%3Aydwp.com.tw%20OR%20site%3Aznwp.com.tw%20OR%20site%3Aformosa1windpower.com%20OR%20site%3Ajera.com.tw%20OR%20site%3Acfxd.com.tw%20OR%20site%3Asre.com.tw%20OR%20site%3Acip.com.tw%20OR%20site%3Avenaenergy.com%20OR%20site%3Ataiya.com.tw%20OR%20site%3Acorio.com%20OR%20site%3Ashinfox.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%22offshore%20wind%22)%20(site%3Aydwp.com.tw%20OR%20site%3Aznwp.com.tw%20OR%20site%3Aformosa1windpower.com%20OR%20site%3Ajera.com.tw%20OR%20site%3Acfxd.com.tw%20OR%20site%3Asre.com.tw%20OR%20site%3Acip.com.tw%20OR%20site%3Avenaenergy.com%20OR%20site%3Ataiya.com.tw%20OR%20site%3Acorio.com%20OR%20site%3Ashinfox.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Youde, Zhong Neng, Formosa 1, Formosa 2 (JERA), Changfang & Xidao, SRE, CIP Taiwan, Vena Energy, Taiya, Corio, and Shinfox. |
| 117 | 21 | Google News (ZH-TW) - TW Electrical, Engineering & Cable Suppliers | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E6%B0%B4%E4%B8%8B%E5%9F%BA%E7%A4%8E%20OR%20%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B%20OR%20%E9%A2%A8%E9%9B%BB)%20(site%3Atatung.com%20OR%20site%3Atai-i.com.tw%20OR%20site%3Apewc.com.tw%20OR%20site%3Adeltaww.com%20OR%20site%3Aceci.com.tw%20OR%20site%3Aallis.com.tw%20OR%20site%3Astarenergy.com.tw%20OR%20site%3Awalsinenergy.com%20OR%20site%3Aruentex.com.tw%20OR%20site%3Actci.com%20OR%20site%3Amarketech.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E6%B0%B4%E4%B8%8B%E5%9F%BA%E7%A4%8E%20OR%20%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B%20OR%20%E9%A2%A8%E9%9B%BB)%20(site%3Atatung.com%20OR%20site%3Atai-i.com.tw%20OR%20site%3Apewc.com.tw%20OR%20site%3Adeltaww.com%20OR%20site%3Aceci.com.tw%20OR%20site%3Aallis.com.tw%20OR%20site%3Astarenergy.com.tw%20OR%20site%3Awalsinenergy.com%20OR%20site%3Aruentex.com.tw%20OR%20site%3Actci.com%20OR%20site%3Amarketech.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Tatung, Tai-I, PEWC, Delta, CECI, Allis, Star Energy, Walsin Energy, Ruentex, CTCI Corp, and Marketech. |
| 118 | 22 | Google News (ZH-TW) - TW Cables, Vessels, Ports & Grid | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E9%A2%A8%E6%A9%9F%20OR%20%E7%B6%AD%E9%81%8B%E8%88%B9%20OR%20%E8%B2%A1%E5%A0%B1)%20(site%3Aseec.com.tw%20OR%20site%3Atewc.com.tw%20OR%20site%3Achem.com.tw%20OR%20site%3Ataipower.com.tw%20OR%20site%3Ateco.com.tw%20OR%20site%3Afortune.com.tw%20OR%20site%3Awalsin.com%20OR%20site%3Ajongshyn.com.tw%20OR%20site%3Acsbcnet.com.tw%20OR%20site%3Acdwe.com.tw%20OR%20site%3Atwport.com.tw%20OR%20site%3Adfo.com.tw%20OR%20site%3Acrclass.org%20OR%20site%3Aiog-tw.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E9%A2%A8%E6%A9%9F%20OR%20%E7%B6%AD%E9%81%8B%E8%88%B9%20OR%20%E8%B2%A1%E5%A0%B1)%20(site%3Aseec.com.tw%20OR%20site%3Atewc.com.tw%20OR%20site%3Achem.com.tw%20OR%20site%3Ataipower.com.tw%20OR%20site%3Ateco.com.tw%20OR%20site%3Afortune.com.tw%20OR%20site%3Awalsin.com%20OR%20site%3Ajongshyn.com.tw%20OR%20site%3Acsbcnet.com.tw%20OR%20site%3Acdwe.com.tw%20OR%20site%3Atwport.com.tw%20OR%20site%3Adfo.com.tw%20OR%20site%3Acrclass.org%20OR%20site%3Aiog-tw.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Shihlin Electric, Taya, CHEM, Taipower, TECO, Fortune Electric, Walsin Lihwa, Jong Shyn, CSBC, CDWE, TIPC, DFO, CR, and IOG. |
| 119 | 23 | Google News (ZH-TW) - TW Blades, Foundations, Subsea & Financial Platforms | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E6%A9%9F%20OR%20%E6%B0%B4%E4%B8%8B%20OR%20%E6%B8%AC%E7%B9%AA%20OR%20%E7%B6%A0%E9%9B%BB)%20(site%3Atienli.com.tw%20OR%20site%3Acenturywind.com.tw%20OR%20site%3Afhi.com.tw%20OR%20site%3Adwtek.com%20OR%20site%3Apde-offshore.com%20OR%20site%3Aseatrench.com%20OR%20site%3Adragon-geosciences.com%20OR%20site%3Adwtglobal.com%20OR%20site%3Atwse.com.tw%20OR%20site%3Atpex.org.tw%20OR%20site%3Astatementdog.com%20OR%20site%3Agoodinfo.tw%20OR%20site%3Atradingview.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E6%A9%9F%20OR%20%E6%B0%B4%E4%B8%8B%20OR%20%E6%B8%AC%E7%B9%AA%20OR%20%E7%B6%A0%E9%9B%BB)%20(site%3Atienli.com.tw%20OR%20site%3Acenturywind.com.tw%20OR%20site%3Afhi.com.tw%20OR%20site%3Adwtek.com%20OR%20site%3Apde-offshore.com%20OR%20site%3Aseatrench.com%20OR%20site%3Adragon-geosciences.com%20OR%20site%3Adwtglobal.com%20OR%20site%3Atwse.com.tw%20OR%20site%3Atpex.org.tw%20OR%20site%3Astatementdog.com%20OR%20site%3Agoodinfo.tw%20OR%20site%3Atradingview.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Tien Li, Century Wind, Formosa Heavy Industries, DWTEK, PDE, Seatrench, Dragon Geosciences, DWT Global, TWSE, TPEx, StatementDog, Goodinfo, and TradingView. |
| 120 | 24 | Google News (ZH-TW) - TW Industry & Engineering Associations | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B%20OR%20%E9%9B%BB%E7%B6%B2)%20(site%3Atwnwea.org.tw%20OR%20site%3Ateema.org.tw%20OR%20site%3Atami.org.tw%20OR%20site%3Atsiia.org.tw%20OR%20site%3Asmartgrid.org.tw%20OR%20site%3Atowia.org%20OR%20site%3Agesa.org.tw%20OR%20site%3Atwindma.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E6%B5%B7%E4%BA%8B%E5%B7%A5%E7%A8%8B%20OR%20%E9%9B%BB%E7%B6%B2)%20(site%3Atwnwea.org.tw%20OR%20site%3Ateema.org.tw%20OR%20site%3Atami.org.tw%20OR%20site%3Atsiia.org.tw%20OR%20site%3Asmartgrid.org.tw%20OR%20site%3Atowia.org%20OR%20site%3Agesa.org.tw%20OR%20site%3Atwindma.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes TWNWEA, TEEMA, TAMI, TSIIA, Taiwan Smart Grid Association, TOWIA, GESA, and TWINDMA. |
| 121 | 25 | Google News (ZH-TW) - TW CPPA Buyers, Retailers & Semiconductor Power | [https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%20OR%20CPPA%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20RE100)%20(site%3Asaswafer.com%20OR%20site%3Achailease.com.tw%20OR%20site%3Aaseglobal.com%20OR%20site%3Atccg.com.tw%20OR%20site%3Atsee.com.tw%20OR%20site%3Atsmc.com%20OR%20site%3Amrwatt.tw%20OR%20site%3Ahdrenewables.com%20OR%20site%3Astartrade.com.tw%20OR%20site%3Afwenergy.com.tw%20OR%20site%3Ajv-holding.com%20OR%20site%3Afetnet.net%20OR%20site%3Amediatek.com%20OR%20site%3Aumc.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%20OR%20CPPA%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20RE100)%20(site%3Asaswafer.com%20OR%20site%3Achailease.com.tw%20OR%20site%3Aaseglobal.com%20OR%20site%3Atccg.com.tw%20OR%20site%3Atsee.com.tw%20OR%20site%3Atsmc.com%20OR%20site%3Amrwatt.tw%20OR%20site%3Ahdrenewables.com%20OR%20site%3Astartrade.com.tw%20OR%20site%3Afwenergy.com.tw%20OR%20site%3Ajv-holding.com%20OR%20site%3Afetnet.net%20OR%20site%3Amediatek.com%20OR%20site%3Aumc.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes SAS, Chailease, ASE, TCCG, TSEE, TSMC, Mr. Watt, HD Renewable, Star Trade, Foxwell, J&V Energy, Far EasTone, MediaTek, and UMC. |
| 122 | 26 | Google News (ZH-TW) - TW Institutional Investors & Power Consultants | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%8A%95%E8%B3%87)%20(site%3Agridelf.com%20OR%20site%3Alantaugroup.com%20OR%20site%3Acsc.com.tw%20OR%20site%3Atccgroupholdings.com%20OR%20site%3Ataiwanlife.com%20OR%20site%3Acpc.com.tw%20OR%20site%3Atransglobe.com.tw%20OR%20site%3Aacl.com.tw%20OR%20site%3Acathayholdings.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E6%8A%95%E8%B3%87)%20(site%3Agridelf.com%20OR%20site%3Alantaugroup.com%20OR%20site%3Acsc.com.tw%20OR%20site%3Atccgroupholdings.com%20OR%20site%3Ataiwanlife.com%20OR%20site%3Acpc.com.tw%20OR%20site%3Atransglobe.com.tw%20OR%20site%3Aacl.com.tw%20OR%20site%3Acathayholdings.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Grid Elf, The Lantau Group, China Steel, TCC, Taiwan Life, CPC, TransGlobe Life, Asia Cement, and Cathay Financial Holdings. |
| 123 | 27 | Google News (ZH-TW) - Extended TW Broadcast, Ecology, Finance & Tech Media | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B)%20(site%3Anexttv.com.tw%20OR%20site%3Anews.cts.com.tw%20OR%20site%3Acnews.com.tw%20OR%20site%3Achanghua.gov.tw%20OR%20site%3Awuo-wuo.com%20OR%20site%3Amnews.tw%20OR%20site%3Anewtalk.tw%20OR%20site%3Athenewslens.com%20OR%20site%3Agreenpeace.org%20OR%20site%3Aesg.gvm.com.tw%20OR%20site%3Aec.ltn.com.tw%20OR%20site%3Afinance.technews.tw%20OR%20site%3Adigitimes.com.tw%20OR%20site%3Aeettaiwan.com)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B)%20(site%3Anexttv.com.tw%20OR%20site%3Anews.cts.com.tw%20OR%20site%3Acnews.com.tw%20OR%20site%3Achanghua.gov.tw%20OR%20site%3Awuo-wuo.com%20OR%20site%3Amnews.tw%20OR%20site%3Anewtalk.tw%20OR%20site%3Athenewslens.com%20OR%20site%3Agreenpeace.org%20OR%20site%3Aesg.gvm.com.tw%20OR%20site%3Aec.ltn.com.tw%20OR%20site%3Afinance.technews.tw%20OR%20site%3Adigitimes.com.tw%20OR%20site%3Aeettaiwan.com)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes NextTV, CTS, CNEWS, Changhua Gov, wuowuo, mnews, Newtalk, The News Lens, Greenpeace TW, ESG@GVM, Liberty Finance Web, TechNews Finance, DIGITIMES TW, and EE Times Taiwan. |
| 124 | 28 | Google News (ZH-TW) - TW Ocean Data, Training, Maritime Gov & Legal | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%B7%E5%9F%9F%E5%9C%B0%E5%B7%A5%20OR%20%E6%B5%B7%E4%BA%8B%E4%BA%BA%E5%93%A1%20OR%20%E7%B6%A0%E9%9B%BB)%20(site%3Aweatherrisk.com%20OR%20site%3Ageomap.gsmma.gov.tw%20OR%20site%3Aodb.nstc.gov.tw%20OR%20site%3Agweb.wra.gov.tw%20OR%20site%3Atiwtc.com%20OR%20site%3Ankust.edu.tw%20OR%20site%3Alearnenergy.tw%20OR%20site%3Aiot.gov.tw%20OR%20site%3Aportal.sw.nat.gov.tw%20OR%20site%3Aocean.moi.gov.tw%20OR%20site%3Aleeandli.com%20OR%20site%3Aiek.itri.org.tw%20OR%20site%3Asemi.org%20OR%20site%3Ataiwanwindenergy.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%B7%E5%9F%9F%E5%9C%B0%E5%B7%A5%20OR%20%E6%B5%B7%E4%BA%8B%E4%BA%BA%E5%93%A1%20OR%20%E7%B6%A0%E9%9B%BB)%20(site%3Aweatherrisk.com%20OR%20site%3Ageomap.gsmma.gov.tw%20OR%20site%3Aodb.nstc.gov.tw%20OR%20site%3Agweb.wra.gov.tw%20OR%20site%3Atiwtc.com%20OR%20site%3Ankust.edu.tw%20OR%20site%3Alearnenergy.tw%20OR%20site%3Aiot.gov.tw%20OR%20site%3Aportal.sw.nat.gov.tw%20OR%20site%3Aocean.moi.gov.tw%20OR%20site%3Aleeandli.com%20OR%20site%3Aiek.itri.org.tw%20OR%20site%3Asemi.org%20OR%20site%3Ataiwanwindenergy.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes WeatherRisk, GSMMA Geomap, Ocean Data Bank, WRA Hydro, TIWTC, NKUST, LearnEnergy, IOT, Customs Ship Query, MOI Ocean/TENCC, Lee and Li, ITRI IEK, SEMI GESA, and TIWEC. |
| 125 | 29 | Google News (ZH-TW) - TW Structures, Blades, EPC & Engineering Consultants | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B0%B4%E4%B8%8B%E5%9F%BA%E7%A4%8E%20OR%20%E8%91%89%E7%89%87%20OR%20%E9%A2%A8%E9%9B%BB)%20(site%3Aswancor.com%20OR%20site%3Aygg.com.tw%20OR%20site%3Agppglobal.com.tw%20OR%20site%3Asgs.com%20OR%20site%3Acsmc.com.tw%20OR%20site%3Acentury.com.tw%20OR%20site%3Ataiwansteel.com.tw%20OR%20site%3Apecl.com.tw%20OR%20site%3Asdms.com.tw%20OR%20site%3Alungteh.com%20OR%20site%3Aiwegroup.com.tw%20OR%20site%3Ats-ec.com%20OR%20site%3Akunitech.com.tw%20OR%20site%3Arsea.com.tw%20OR%20site%3Asinotech.com.tw%20OR%20site%3Ahung-hua.com.tw%20OR%20site%3Ahtoffshore.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B0%B4%E4%B8%8B%E5%9F%BA%E7%A4%8E%20OR%20%E8%91%89%E7%89%87%20OR%20%E9%A2%A8%E9%9B%BB)%20(site%3Aswancor.com%20OR%20site%3Aygg.com.tw%20OR%20site%3Agppglobal.com.tw%20OR%20site%3Asgs.com%20OR%20site%3Acsmc.com.tw%20OR%20site%3Acentury.com.tw%20OR%20site%3Ataiwansteel.com.tw%20OR%20site%3Apecl.com.tw%20OR%20site%3Asdms.com.tw%20OR%20site%3Alungteh.com%20OR%20site%3Aiwegroup.com.tw%20OR%20site%3Ats-ec.com%20OR%20site%3Akunitech.com.tw%20OR%20site%3Arsea.com.tw%20OR%20site%3Asinotech.com.tw%20OR%20site%3Ahung-hua.com.tw%20OR%20site%3Ahtoffshore.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Swancor, Yeong Guan, GPP, SGS Taiwan, CSMC, Century Iron & Steel, Taiwan Steel, PECL, Sing Da Marine, Lungteh, IWE, Tai-Shing, Kunitech, RSEA, Sinotech, Hung-Hua, and High Tien Offshore. |
| 126 | 30 | Google News (ZH-TW) - TW Project Finance Banks, Insurance & Platforms | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E5%B0%88%E6%A1%88%E8%9E%8D%E8%B3%87%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93)%20(site%3Actbcbank.com%20OR%20site%3Abot.com.tw%20OR%20site%3Aesunbank.com%20OR%20site%3Acathaybk.com.tw%20OR%20site%3Akpmg.com%20OR%20site%3Atejwin.com%20OR%20site%3Atii.org.tw%20OR%20site%3Atdcc.com.tw%20OR%20site%3Abcctaipei.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E5%B0%88%E6%A1%88%E8%9E%8D%E8%B3%87%20OR%20%E7%B6%A0%E9%9B%BB%E4%BA%A4%E6%98%93)%20(site%3Actbcbank.com%20OR%20site%3Abot.com.tw%20OR%20site%3Aesunbank.com%20OR%20site%3Acathaybk.com.tw%20OR%20site%3Akpmg.com%20OR%20site%3Atejwin.com%20OR%20site%3Atii.org.tw%20OR%20site%3Atdcc.com.tw%20OR%20site%3Abcctaipei.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes CTBC Bank, Bank of Taiwan, E.SUN Bank, Cathay United Bank, KPMG Taiwan, TEJ, TII, TDCC, and BCCT Taipei. |
| 127 | 31 | Google News (EN-US) - TW Legal, Academic & Industry Platforms | [https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22green%20power%22%20OR%20%22wind%20farm%22)%20(site%3Aeiger.law%20OR%20site%3Ataiwaninsight.org%20OR%20site%3Alaw.asia%20OR%20site%3Abcctaipei.com%20OR%20site%3Asemi.org%20OR%20site%3Ataiwanwindenergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Taiwan%20(%22offshore%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22green%20power%22%20OR%20%22wind%20farm%22)%20(site%3Aeiger.law%20OR%20site%3Ataiwaninsight.org%20OR%20site%3Alaw.asia%20OR%20site%3Abcctaipei.com%20OR%20site%3Asemi.org%20OR%20site%3Ataiwanwindenergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Eiger Law, Taiwan Insight (Nottingham), Asia Business Law Journal, BCCT Taipei, SEMI GESA, and Taiwan International Wind Energy Conference. |
| 128 | 32 | Google News (ZH-TW) - TW News & Market Aggregators (Tier 3) | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E9%A2%A8%E7%9D%BF%20OR%20%E6%B2%83%E6%97%AD%20OR%20%E5%8F%B0%E6%99%BA%E9%9B%BB%20OR%20%E4%B8%96%E7%B4%80%E9%8B%BC)%20(site%3Atw.news.yahoo.com%20OR%20site%3Atoday.line.me%20OR%20site%3Acmoney.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E9%A2%A8%E7%9D%BF%20OR%20%E6%B2%83%E6%97%AD%20OR%20%E5%8F%B0%E6%99%BA%E9%9B%BB%20OR%20%E4%B8%96%E7%B4%80%E9%8B%BC)%20(site%3Atw.news.yahoo.com%20OR%20site%3Atoday.line.me%20OR%20site%3Acmoney.tw)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Yahoo News Taiwan, LINE TODAY Taiwan, and CMoney as Tier-3 syndicated aggregators below original reporting. |
| 129 | 33 | Google News (ZH-TW) - TW Vessels, Cable-Lay, Services, Taichung Port & B2B Platforms | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E7%B6%AD%E9%81%8B%E8%88%B9%20OR%20%E5%8F%B0%E4%B8%AD%E6%B8%AF%20OR%20%22offshore%20wind%22%20OR%20%22CSOV%22%20OR%20%22CTV%22)%20(site%3Agreatsea.com.tw%20OR%20site%3Aateenergy.com.tw%20OR%20site%3Acwptw.com%20OR%20site%3Atasanshang.com%20OR%20site%3Aprosperouswind.com%20OR%20site%3Aumo.com.tw%20OR%20site%3Ayihaioffshore.com%20OR%20site%3Apkroffshore.com%20OR%20site%3Atc.twport.com.tw%20OR%20site%3Aoceanpulse.com.tw%20OR%20site%3Ataiwantrade.com%20OR%20site%3Ataitra.org.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E5%BA%95%E9%9B%BB%E7%BA%9C%20OR%20%E7%B6%AD%E9%81%8B%E8%88%B9%20OR%20%E5%8F%B0%E4%B8%AD%E6%B8%AF%20OR%20%22offshore%20wind%22%20OR%20%22CSOV%22%20OR%20%22CTV%22)%20(site%3Agreatsea.com.tw%20OR%20site%3Aateenergy.com.tw%20OR%20site%3Acwptw.com%20OR%20site%3Atasanshang.com%20OR%20site%3Aprosperouswind.com%20OR%20site%3Aumo.com.tw%20OR%20site%3Ayihaioffshore.com%20OR%20site%3Apkroffshore.com%20OR%20site%3Atc.twport.com.tw%20OR%20site%3Aoceanpulse.com.tw%20OR%20site%3Ataiwantrade.com%20OR%20site%3Ataitra.org.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Great Sea Energy, ATE Energy, Century Wind Power (cwptw.com), Ta San Shang Marine, Prosperous Wind Shipping, U-Ming Marine Offshore, Yi Hai Offshore, PKR Offshore, Port of Taichung Offshore Wind Zone, OceanPulse, Taiwan Trade, and TAITRA. |
| 130 | 34 | Google News (ZH-TW) - TW Solar PV, Wafer/Module & Energy Storage Supply Chain | [https://news.google.com/rss/search?q=(%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB%20OR%20%E5%A4%AA%E9%99%BD%E8%83%BD%20OR%20%E5%84%B2%E8%83%BD%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20RE100%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B)%20(site%3Amotech.com.tw%20OR%20site%3Aneosolarpower.com%20OR%20site%3Agwafers.com%20OR%20site%3Ahengs.com%20OR%20site%3Aurecorp.com%20OR%20site%3Atsecpv.com%20OR%20site%3Aantech.com.tw%20OR%20site%3Ataya.com.tw%20OR%20site%3Asolartech.com.tw%20OR%20site%3Akyec.com.tw%20OR%20site%3Askytech.com.tw%20OR%20site%3Atse.com.tw%20OR%20site%3Aeverenergy.com.tw%20OR%20site%3Adanengroup.com%20OR%20site%3Asimplo.com.tw%20OR%20site%3Afpg.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB%20OR%20%E5%A4%AA%E9%99%BD%E8%83%BD%20OR%20%E5%84%B2%E8%83%BD%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20RE100%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B)%20(site%3Amotech.com.tw%20OR%20site%3Aneosolarpower.com%20OR%20site%3Agwafers.com%20OR%20site%3Ahengs.com%20OR%20site%3Aurecorp.com%20OR%20site%3Atsecpv.com%20OR%20site%3Aantech.com.tw%20OR%20site%3Ataya.com.tw%20OR%20site%3Asolartech.com.tw%20OR%20site%3Akyec.com.tw%20OR%20site%3Askytech.com.tw%20OR%20site%3Atse.com.tw%20OR%20site%3Aeverenergy.com.tw%20OR%20site%3Adanengroup.com%20OR%20site%3Asimplo.com.tw%20OR%20site%3Afpg.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Taiwan Solar & Storage supply chain: Motech, Neo Solar Power, GlobalWafers, HENGS, URE, TSEC, Anji, Taya Group, Solartech, KYEC, Skytech, TSEC Corp, Ever Energy, Danen, Simplo Technology, and Formosa Plastics Group. |
| 131 | 35 | Google News (ZH-TW) - Global Geothermal, Hydro, Hydrogen & Storage Vendors (Taiwan Context) | [https://news.google.com/rss/search?q=(%E5%8F%B0%E7%81%A3%20OR%20%E8%87%BA%E7%81%A3%20OR%20%E7%B6%93%E6%BF%9F%E9%83%A8%20OR%20%E5%8F%B0%E9%9B%BB%20OR%20%E4%B8%AD%E6%B2%B9%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E5%84%B2%E8%83%BD%20OR%20%E6%B0%AB%E8%83%BD%20OR%20%E5%9C%B0%E7%86%B1%20OR%20%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB)%20(site%3Aormat.com%20OR%20site%3Afervoenergy.com%20OR%20site%3Avoith.com%20OR%20site%3Aandritz.com%20OR%20site%3Aecowavepower.com%20OR%20site%3Anelhydrogen.com%20OR%20site%3Aitm-power.com%20OR%20site%3Aplugpower.com%20OR%20site%3Abloomenergy.com%20OR%20site%3Aballard.com%20OR%20site%3Aairliquide.com%20OR%20site%3Alinde.com%20OR%20site%3Afluenceenergy.com%20OR%20site%3Awartsila.com%20OR%20site%3Asungrowpower.com%20OR%20site%3Acatl.com%20OR%20site%3Algensol.com%20OR%20site%3Asamsungsdi.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E5%8F%B0%E7%81%A3%20OR%20%E8%87%BA%E7%81%A3%20OR%20%E7%B6%93%E6%BF%9F%E9%83%A8%20OR%20%E5%8F%B0%E9%9B%BB%20OR%20%E4%B8%AD%E6%B2%B9%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E5%84%B2%E8%83%BD%20OR%20%E6%B0%AB%E8%83%BD%20OR%20%E5%9C%B0%E7%86%B1%20OR%20%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB)%20(site%3Aormat.com%20OR%20site%3Afervoenergy.com%20OR%20site%3Avoith.com%20OR%20site%3Aandritz.com%20OR%20site%3Aecowavepower.com%20OR%20site%3Anelhydrogen.com%20OR%20site%3Aitm-power.com%20OR%20site%3Aplugpower.com%20OR%20site%3Abloomenergy.com%20OR%20site%3Aballard.com%20OR%20site%3Aairliquide.com%20OR%20site%3Alinde.com%20OR%20site%3Afluenceenergy.com%20OR%20site%3Awartsila.com%20OR%20site%3Asungrowpower.com%20OR%20site%3Acatl.com%20OR%20site%3Algensol.com%20OR%20site%3Asamsungsdi.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes global geothermal, hydro/marine, green hydrogen, fuel cell, and BESS suppliers in Taiwan energy-system deployments. |
| 132 | 36 | Google News (ZH-TW) - TW Ministries, Open Data, Marine Spatial, Finance & Antitrust | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B%20OR%20%E9%9B%BB%E5%8A%9B%E4%BE%9B%E9%9C%80%20OR%20%E7%92%B0%E8%A9%95%20OR%20%E6%B5%B7%E5%9F%9F%E7%A9%BA%E9%96%93%20OR%20%E8%81%AF%E8%B2%B8)%20(site%3Amoea.gov.tw%20OR%20site%3Aservice.moea.gov.tw%20OR%20site%3Andc.gov.tw%20OR%20site%3Aoac.gov.tw%20OR%20site%3Amoa.gov.tw%20OR%20site%3Anstc.gov.tw%20OR%20site%3Amotc.gov.tw%20OR%20site%3Awra.gov.tw%20OR%20site%3Amoi.gov.tw%20OR%20site%3Abanking.gov.tw%20OR%20site%3Aftc.gov.tw%20OR%20site%3Adata.gov.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B%20OR%20%E9%9B%BB%E5%8A%9B%E4%BE%9B%E9%9C%80%20OR%20%E7%92%B0%E8%A9%95%20OR%20%E6%B5%B7%E5%9F%9F%E7%A9%BA%E9%96%93%20OR%20%E8%81%AF%E8%B2%B8)%20(site%3Amoea.gov.tw%20OR%20site%3Aservice.moea.gov.tw%20OR%20site%3Andc.gov.tw%20OR%20site%3Aoac.gov.tw%20OR%20site%3Amoa.gov.tw%20OR%20site%3Anstc.gov.tw%20OR%20site%3Amotc.gov.tw%20OR%20site%3Awra.gov.tw%20OR%20site%3Amoi.gov.tw%20OR%20site%3Abanking.gov.tw%20OR%20site%3Aftc.gov.tw%20OR%20site%3Adata.gov.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes MOEA, GEIPC, NDC, OAC, MOA, NSTC, MOTC, WRA, MOI, FSC Banking Bureau, Fair Trade Commission, and Taiwan Open Data. |
| 133 | 37 | Google News (ZH-TW) - TW Solar Assoc, Think Tanks, Academia Sinica & EIA Ecology NGOs | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB%20OR%20%E6%B7%A8%E9%9B%B6%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B%20OR%20%E9%AF%A8%E8%B1%9A%20OR%20%E5%80%99%E9%B3%A5%20OR%20%E7%94%9F%E6%85%8B%20OR%20%E7%92%B0%E8%A9%95)%20(site%3Atpvia.org.tw%20OR%20site%3Ataise.org.tw%20OR%20site%3Arcec.sinica.edu.tw%20OR%20site%3Abiodiv.sinica.edu.tw%20OR%20site%3Aportal.taibif.tw%20OR%20site%3Acetaceans.org.tw%20OR%20site%3Abird.org.tw%20OR%20site%3Awbst.org.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB%20OR%20%E6%B7%A8%E9%9B%B6%20OR%20%E8%83%BD%E6%BA%90%E8%BD%89%E5%9E%8B%20OR%20%E9%AF%A8%E8%B1%9A%20OR%20%E5%80%99%E9%B3%A5%20OR%20%E7%94%9F%E6%85%8B%20OR%20%E7%92%B0%E8%A9%95)%20(site%3Atpvia.org.tw%20OR%20site%3Ataise.org.tw%20OR%20site%3Arcec.sinica.edu.tw%20OR%20site%3Abiodiv.sinica.edu.tw%20OR%20site%3Aportal.taibif.tw%20OR%20site%3Acetaceans.org.tw%20OR%20site%3Abird.org.tw%20OR%20site%3Awbst.org.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes TPVIA, TAISE, Academia Sinica RCEC & Biodiversity Research Center, TaiBIF, Taiwan Cetacean Society, Wild Bird Federation Taiwan, and Wild Bird Society of Taipei. |
| 134 | 38 | Google News (ZH-TW) - TW CPPA Developers, Electricity Trading & Power Retailers Batch 1 | [https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%20OR%20CPPA%20OR%20PPA%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB%20OR%20%E5%9C%B0%E7%86%B1%20OR%20%E9%9B%BB%E5%8A%9B%E4%BA%A4%E6%98%93%20OR%20RE100%20OR%20%22offshore%20wind%22%20OR%20%22renewable%20energy%22)%20(site%3Ataiwan-tta.com%20OR%20site%3Anew-greenpower.com%20OR%20site%3Asynererenewable.com%20OR%20site%3Aaquila-clean-energy-apac.com%20OR%20site%3Abaseloadcap.com%20OR%20site%3Aetp.taipower.com.tw%20OR%20site%3Asutong.com.tw%20OR%20site%3Apromate.com.tw%20OR%20site%3Ayfy.com%20OR%20site%3Asunnyfounder.com%20OR%20site%3Asouthpower.com.tw%20OR%20site%3Ahualiengreenenergy.com.tw%20OR%20site%3Ashimenshan.com.tw%20OR%20site%3Akiwienergy.com.tw%20OR%20site%3Asunnyrich.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%20OR%20CPPA%20OR%20PPA%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E5%A4%AA%E9%99%BD%E5%85%89%E9%9B%BB%20OR%20%E5%9C%B0%E7%86%B1%20OR%20%E9%9B%BB%E5%8A%9B%E4%BA%A4%E6%98%93%20OR%20RE100%20OR%20%22offshore%20wind%22%20OR%20%22renewable%20energy%22)%20(site%3Ataiwan-tta.com%20OR%20site%3Anew-greenpower.com%20OR%20site%3Asynererenewable.com%20OR%20site%3Aaquila-clean-energy-apac.com%20OR%20site%3Abaseloadcap.com%20OR%20site%3Aetp.taipower.com.tw%20OR%20site%3Asutong.com.tw%20OR%20site%3Apromate.com.tw%20OR%20site%3Ayfy.com%20OR%20site%3Asunnyfounder.com%20OR%20site%3Asouthpower.com.tw%20OR%20site%3Ahualiengreenenergy.com.tw%20OR%20site%3Ashimenshan.com.tw%20OR%20site%3Akiwienergy.com.tw%20OR%20site%3Asunnyrich.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Taiwan-TTA, New Green Power, Synera (synererenewable.com), Aquila Clean Energy APAC, Baseload Capital, Taipower Electricity Trading Platform, Sutong, Promate, YFY, Sunnyfounder, South Power, Hualien Green Energy, Shimenshan, KiWi Energy, and Sunnyrich. |
| 135 | 39 | Google News (ZH-TW) - TW CPPA Retailers Batch 2 & Corporate RE100 Buyers | [https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%20OR%20CPPA%20OR%20PPA%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%E8%BD%89%E4%BE%9B%20OR%20RE100%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E6%86%91%E8%AD%89%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%22renewable%20energy%22%20OR%20%22clean%20energy%22)%20(site%3Asdmonster.com.tw%20OR%20site%3Atienengreen.com.tw%20OR%20site%3Ahotaimotor.com.tw%20OR%20site%3Ajardines.com%20OR%20site%3Atwcarbon.com.tw%20OR%20site%3Agorilla-energy.com.tw%20OR%20site%3Ataiwancarbon.com%20OR%20site%3Asas-ses.energy%20OR%20site%3Ataiwanmobile.com%20OR%20site%3Awinbond.com%20OR%20site%3Ananya.com%20OR%20site%3Aairproducts.com%20OR%20site%3Aamericanexpress.com%20OR%20site%3Aecic.com%20OR%20site%3Alargan.com.tw%20OR%20site%3Ablog.google)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E7%B6%A0%E9%9B%BB%20OR%20CPPA%20OR%20PPA%20OR%20%E4%BC%81%E6%A5%AD%E8%B3%BC%E9%9B%BB%20OR%20%E7%B6%A0%E9%9B%BB%E8%BD%89%E4%BE%9B%20OR%20RE100%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E6%86%91%E8%AD%89%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%22renewable%20energy%22%20OR%20%22clean%20energy%22)%20(site%3Asdmonster.com.tw%20OR%20site%3Atienengreen.com.tw%20OR%20site%3Ahotaimotor.com.tw%20OR%20site%3Ajardines.com%20OR%20site%3Atwcarbon.com.tw%20OR%20site%3Agorilla-energy.com.tw%20OR%20site%3Ataiwancarbon.com%20OR%20site%3Asas-ses.energy%20OR%20site%3Ataiwanmobile.com%20OR%20site%3Awinbond.com%20OR%20site%3Ananya.com%20OR%20site%3Aairproducts.com%20OR%20site%3Aamericanexpress.com%20OR%20site%3Aecic.com%20OR%20site%3Alargan.com.tw%20OR%20site%3Ablog.google)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes SanDi Monster Power, Tieneng Green Power, Hotai Power, Jardines, Taiwan Carbon Asset, Gorilla Energy, Taiwan Carbon & Power, SAS-SES, Taiwan Mobile, Winbond, Nanya Technology, Air Products San Fu, American Express, Everlight Chemical, Largan, and Google Renewable Energy. |
| 136 | 40 | Google News (ZH-TW) - Vena Group, BlueFloat, Macquarie & wpd | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Avenagroup.com%20OR%20site%3Abluefloat.com%20OR%20site%3Amacquarie.com%20OR%20site%3Awpd.de)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E6%B5%AE%E5%8B%95%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E9%A2%A8%E5%A0%B4%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Avenagroup.com%20OR%20site%3Abluefloat.com%20OR%20site%3Amacquarie.com%20OR%20site%3Awpd.de)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Vena Group (venagroup.com), BlueFloat Energy, Macquarie, and wpd (wpd.de) for Taiwan offshore wind developer & investor news. |
| 137 | 41 | Google News (ZH-TW) - TW Storage Market, IDA & Battery Vendors Batch 1 | [https://news.google.com/rss/search?q=(%E5%84%B2%E8%83%BD%20OR%20%E9%9B%BB%E5%8A%9B%E8%AA%BF%E5%BA%A6%20OR%20%E5%8F%B0%E9%9B%BB%20OR%20dReg%20OR%20sReg%20OR%20E-dReg%20OR%20%E5%85%89%E5%84%B2%20OR%20%E9%9B%BB%E6%B1%A0%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%BB%E7%B6%B2%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90)%20(site%3Aic.tpex.org.tw%20OR%20site%3Aida.gov.tw%20OR%20site%3Asyen.com.tw%20OR%20site%3Arechargepower.com.tw%20OR%20site%3Alithium-energy.com%20OR%20site%3Aliteon.com%20OR%20site%3Afsp-group.com%20OR%20site%3Ayulonenergy.com.tw%20OR%20site%3Aaleees.com%20OR%20site%3Aritwin.com.tw%20OR%20site%3Abenqmaterials.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E5%84%B2%E8%83%BD%20OR%20%E9%9B%BB%E5%8A%9B%E8%AA%BF%E5%BA%A6%20OR%20%E5%8F%B0%E9%9B%BB%20OR%20dReg%20OR%20sReg%20OR%20E-dReg%20OR%20%E5%85%89%E5%84%B2%20OR%20%E9%9B%BB%E6%B1%A0%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%BB%E7%B6%B2%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90)%20(site%3Aic.tpex.org.tw%20OR%20site%3Aida.gov.tw%20OR%20site%3Asyen.com.tw%20OR%20site%3Arechargepower.com.tw%20OR%20site%3Alithium-energy.com%20OR%20site%3Aliteon.com%20OR%20site%3Afsp-group.com%20OR%20site%3Ayulonenergy.com.tw%20OR%20site%3Aaleees.com%20OR%20site%3Aritwin.com.tw%20OR%20site%3Abenqmaterials.com)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes TPEx Energy Industry Chain, MOEA Industrial Development Administration (IDA), Molicel/E-One (syen.com.tw), Recharge Power, Aleees, LITEON, FSP Group, Amita (yulonenergy), RITWIN, and BenQ Materials. |
| 138 | 42 | Google News (ZH-TW) - TW Storage & Power Electronics Vendors Batch 2 | [https://news.google.com/rss/search?q=(%E5%84%B2%E8%83%BD%20OR%20%E9%9B%BB%E5%8A%9B%E8%AA%BF%E5%BA%A6%20OR%20%E5%8F%B0%E9%9B%BB%20OR%20dReg%20OR%20sReg%20OR%20E-dReg%20OR%20%E5%85%89%E5%84%B2%20OR%20%E9%9B%BB%E6%B1%A0%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%BB%E7%B6%B2%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90)%20(site%3Alongenergy.com.tw%20OR%20site%3Aginlong.com.tw%20OR%20site%3Achromaate.com%20OR%20site%3Agustech.com.tw%20OR%20site%3Aenetek.com.tw%20OR%20site%3Aconcords.com.tw%20OR%20site%3Aacbel.com%20OR%20site%3Aatenergy.com.tw%20OR%20site%3Arongcarbon.com%20OR%20site%3Aseetel-energy.com%20OR%20site%3Agrtek.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E5%84%B2%E8%83%BD%20OR%20%E9%9B%BB%E5%8A%9B%E8%AA%BF%E5%BA%A6%20OR%20%E5%8F%B0%E9%9B%BB%20OR%20dReg%20OR%20sReg%20OR%20E-dReg%20OR%20%E5%85%89%E5%84%B2%20OR%20%E9%9B%BB%E6%B1%A0%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%BB%E7%B6%B2%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90)%20(site%3Alongenergy.com.tw%20OR%20site%3Aginlong.com.tw%20OR%20site%3Achromaate.com%20OR%20site%3Agustech.com.tw%20OR%20site%3Aenetek.com.tw%20OR%20site%3Aconcords.com.tw%20OR%20site%3Aacbel.com%20OR%20site%3Aatenergy.com.tw%20OR%20site%3Arongcarbon.com%20OR%20site%3Aseetel-energy.com%20OR%20site%3Agrtek.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Long Time Tech, PIKA/Solis/Ginlong-TW, Chroma ATE, GUS Technology, Enertech, CoreMax (concords.com.tw), AcBel Polytech, Advance Technology Energy, Rong Carbon, Seetel Energy, and GREAT Energy. |
| 139 | 43 | Google News (ZH-TW) - TW State & Commercial Syndicated Lenders Batch 1 | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E5%B0%88%E6%A1%88%E8%9E%8D%E8%B3%87%20OR%20%E8%9E%8D%E8%B3%87%E4%BF%9D%E8%AD%89%20OR%20%E7%B6%A0%E8%89%B2%E9%87%91%E8%9E%8D%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E5%84%B2%E8%83%BD)%20(site%3Amegabank.com.tw%20OR%20site%3Afirstbank.com.tw%20OR%20site%3Ahncb.com.tw%20OR%20site%3Atcb-bank.com.tw%20OR%20site%3Abankchb.com%20OR%20site%3Alandbank.com.tw%20OR%20site%3Atbb.com.tw%20OR%20site%3Ascsb.com.tw%20OR%20site%3Ataishinbank.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E5%B0%88%E6%A1%88%E8%9E%8D%E8%B3%87%20OR%20%E8%9E%8D%E8%B3%87%E4%BF%9D%E8%AD%89%20OR%20%E7%B6%A0%E8%89%B2%E9%87%91%E8%9E%8D%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E5%84%B2%E8%83%BD)%20(site%3Amegabank.com.tw%20OR%20site%3Afirstbank.com.tw%20OR%20site%3Ahncb.com.tw%20OR%20site%3Atcb-bank.com.tw%20OR%20site%3Abankchb.com%20OR%20site%3Alandbank.com.tw%20OR%20site%3Atbb.com.tw%20OR%20site%3Ascsb.com.tw%20OR%20site%3Ataishinbank.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes Mega Bank, First Bank, Hua Nan Bank, Taiwan Cooperative Bank, Chang Hwa Bank, Land Bank, Taiwan Business Bank, SCSB, and Taishin Bank. |
| 140 | 44 | Google News (ZH-TW) - TW Lenders, Eximbank & LCS Law Firm Batch 2 | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E5%B0%88%E6%A1%88%E8%9E%8D%E8%B3%87%20OR%20%E8%9E%8D%E8%B3%87%E4%BF%9D%E8%AD%89%20OR%20%E7%B6%A0%E8%89%B2%E9%87%91%E8%9E%8D%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E5%84%B2%E8%83%BD)%20(site%3Akgibank.com%20OR%20site%3Aktb.com.tw%20OR%20site%3Atcbbank.com.tw%20OR%20site%3Aentiebank.com.tw%20OR%20site%3Abop.com.tw%20OR%20site%3Askbank.com.tw%20OR%20site%3Aagribank.com.tw%20OR%20site%3Aeximbank.com.tw%20OR%20site%3Alcs.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E8%81%AF%E8%B2%B8%20OR%20%E5%B0%88%E6%A1%88%E8%9E%8D%E8%B3%87%20OR%20%E8%9E%8D%E8%B3%87%E4%BF%9D%E8%AD%89%20OR%20%E7%B6%A0%E8%89%B2%E9%87%91%E8%9E%8D%20OR%20%E7%B6%A0%E9%9B%BB%20OR%20%E5%84%B2%E8%83%BD)%20(site%3Akgibank.com%20OR%20site%3Aktb.com.tw%20OR%20site%3Atcbbank.com.tw%20OR%20site%3Aentiebank.com.tw%20OR%20site%3Abop.com.tw%20OR%20site%3Askbank.com.tw%20OR%20site%3Aagribank.com.tw%20OR%20site%3Aeximbank.com.tw%20OR%20site%3Alcs.com.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes KGI Bank, King’s Town Bank, Taichung Bank, EnTie Bank, Bank of Panhsin, Shin Kong Bank, Agricultural Bank of Taiwan, Export-Import Bank ROC, and LCS & Partners. |
| 141 | 45 | Google News (ZH-TW) - TW International Trade Admin, ITC, Customs & Legacy IDB | [https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%20OR%20%E5%9C%8B%E7%94%A2%E5%8C%96%20OR%20%E9%97%9C%E9%8D%B5%E7%A4%A6%E7%89%A9%20OR%20%E7%A8%80%E5%9C%9F%20OR%20%E5%8F%8D%E5%82%BE%E9%8A%B7%20OR%20%E9%97%9C%E7%A8%85%20OR%20%E5%87%BA%E5%8F%A3%E7%AE%A1%E5%88%B6)%20(site%3Amoeaidb.gov.tw%20OR%20site%3Atrade.gov.tw%20OR%20site%3Amoeaitc.gov.tw%20OR%20site%3Aweb.customs.gov.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E9%9B%A2%E5%B2%B8%E9%A2%A8%E5%A0%B4%20OR%20%E9%A2%A8%E5%8A%9B%E7%99%BC%E9%9B%BB%20OR%20%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%20OR%20%E5%9C%8B%E7%94%A2%E5%8C%96%20OR%20%E9%97%9C%E9%8D%B5%E7%A4%A6%E7%89%A9%20OR%20%E7%A8%80%E5%9C%9F%20OR%20%E5%8F%8D%E5%82%BE%E9%8A%B7%20OR%20%E9%97%9C%E7%A8%85%20OR%20%E5%87%BA%E5%8F%A3%E7%AE%A1%E5%88%B6)%20(site%3Amoeaidb.gov.tw%20OR%20site%3Atrade.gov.tw%20OR%20site%3Amoeaitc.gov.tw%20OR%20site%3Aweb.customs.gov.tw)%20when%3A14d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Indexes legacy Industrial Development Bureau (moeaidb.gov.tw), International Trade Administration (trade.gov.tw), International Trade Commission (moeaitc.gov.tw), and Customs Administration (web.customs.gov.tw). |

> **Subcategory Subtotal / 子分類小計 (Google 新聞搜尋查詢（台灣）):** **45 links** *(Category running count / 分類累計: 141 / 222)*

### 19.3 Google News Search Queries — Global / Google 新聞搜尋查詢（國際） (49 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 142 | 1 | Google News (EN-US) - Global Offshore/Floating | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Broad global offshore and floating wind coverage (last 7 days; onshore-only stories filtered at ingest). |
| 143 | 2 | Google News (EN-GB) - Europe & UK Offshore | [https://news.google.com/rss/search?q=%22offshore%20wind%22%20Europe&hl=en-GB&gl=GB&ceid=GB:en](https://news.google.com/rss/search?q=%22offshore%20wind%22%20Europe&hl=en-GB&gl=GB&ceid=GB:en) | Active Feed ✅ | UK-edition search covering North Sea, Baltic, and European offshore wind. |
| 144 | 3 | Google News (EN-US) - Auctions, Leases & BOEM | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(auction%20OR%20tender%20OR%20CfD%20OR%20AR7%20OR%20AR8%20OR%20%22Clean%20Industry%20Bonus%22%20OR%20BOEM%20OR%20%22Crown%20Estate%22%20OR%20lease%20OR%20permitting)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(auction%20OR%20tender%20OR%20CfD%20OR%20AR7%20OR%20AR8%20OR%20%22Clean%20Industry%20Bonus%22%20OR%20BOEM%20OR%20%22Crown%20Estate%22%20OR%20lease%20OR%20permitting)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks global offshore auctions, CfD rounds (AR7/AR8), Clean Industry Bonus, BOEM, and Crown Estate leases. |
| 145 | 4 | Google News (EN-US) - Global OEMs & Developers | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22)%20(%22Siemens%20Gamesa%22%20OR%20Vestas%20OR%20%22GE%20Vernova%22%20OR%20Mingyang%20OR%20Goldwind%20OR%20Orsted%20OR%20Equinor%20OR%20RWE%20OR%20Iberdrola%20OR%20Vattenfall)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22)%20(%22Siemens%20Gamesa%22%20OR%20Vestas%20OR%20%22GE%20Vernova%22%20OR%20Mingyang%20OR%20Goldwind%20OR%20Orsted%20OR%20Equinor%20OR%20RWE%20OR%20Iberdrola%20OR%20Vattenfall)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks Siemens Gamesa, Vestas, GE Vernova, Mingyang, Goldwind, Ørsted, Equinor, RWE, Iberdrola, and Vattenfall. |
| 146 | 5 | Google News (EN-US) - Cloudflare/403 Trade Press | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Arenews.biz%20OR%20site%3Awindpowermonthly.com%20OR%20site%3Arechargenews.com%20OR%20site%3A4coffshore.com%20OR%20site%3Aoffshore-energy.biz%20OR%20site%3Atheguardian.com%20OR%20site%3Arenewableuk.com)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Arenews.biz%20OR%20site%3Awindpowermonthly.com%20OR%20site%3Arechargenews.com%20OR%20site%3A4coffshore.com%20OR%20site%3Aoffshore-energy.biz%20OR%20site%3Atheguardian.com%20OR%20site%3Arenewableuk.com)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes reNEWS, Windpower Monthly, Recharge, 4C Offshore, Offshore Energy, The Guardian, and RenewableUK. |
| 147 | 6 | Google News (EN-US) - Wires, Finance & Analysts | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22)%20(site%3Areuters.com%20OR%20site%3Abloomberg.com%20OR%20site%3Aapnews.com%20OR%20site%3Aintellinews.com%20OR%20site%3Aenerdata.net%20OR%20site%3Awoodmac.com%20OR%20site%3Arystadenergy.com%20OR%20site%3Aspglobal.com%20OR%20site%3Aargusmedia.com%20OR%20site%3Amontelnews.com%20OR%20site%3Acarbontrust.com%20OR%20site%3Apinsentmasons.com)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22)%20(site%3Areuters.com%20OR%20site%3Abloomberg.com%20OR%20site%3Aapnews.com%20OR%20site%3Aintellinews.com%20OR%20site%3Aenerdata.net%20OR%20site%3Awoodmac.com%20OR%20site%3Arystadenergy.com%20OR%20site%3Aspglobal.com%20OR%20site%3Aargusmedia.com%20OR%20site%3Amontelnews.com%20OR%20site%3Acarbontrust.com%20OR%20site%3Apinsentmasons.com)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Reuters, Bloomberg, AP News, Intellinews, Enerdata, WoodMac, Rystad, S&P Global, Argus, Montel, Carbon Trust, and Pinsent Masons. |
| 148 | 7 | Google News (EN-US) - Offshore Trade, Maritime & E&E News | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20vessel%22)%20(site%3Aenergyglobal.com%20OR%20site%3Aenergyvoice.com%20OR%20site%3Acurrent-news.co.uk%20OR%20site%3Aeuractiv.com%20OR%20site%3Arivieramm.com%20OR%20site%3Alloydslist.com%20OR%20site%3Atradewindsnews.com%20OR%20site%3Aeenews.net)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20vessel%22)%20(site%3Aenergyglobal.com%20OR%20site%3Aenergyvoice.com%20OR%20site%3Acurrent-news.co.uk%20OR%20site%3Aeuractiv.com%20OR%20site%3Arivieramm.com%20OR%20site%3Alloydslist.com%20OR%20site%3Atradewindsnews.com%20OR%20site%3Aeenews.net)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Energy Global, Energy Voice, Current News, Euractiv, Riviera Maritime, Lloyd’s List, TradeWinds, and E&E News. |
| 149 | 8 | Google News (EN-US) - Global Wind & Subsea Trade Journals | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22wind%20farm%22)%20(site%3Aawordaboutwind.com%20OR%20site%3Aforesightdk.com%20OR%20site%3Aglobalenergymonitor.org%20OR%20site%3Apowerengineeringint.com%20OR%20site%3Arovplanet.com%20OR%20site%3Asubseaworldnews.com%20OR%20site%3Aworldpipelines.com%20OR%20site%3Awindpower-international.com%20OR%20site%3Aknowledge.energyinst.org%20OR%20site%3Anawindpower.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22wind%20farm%22)%20(site%3Aawordaboutwind.com%20OR%20site%3Aforesightdk.com%20OR%20site%3Aglobalenergymonitor.org%20OR%20site%3Apowerengineeringint.com%20OR%20site%3Arovplanet.com%20OR%20site%3Asubseaworldnews.com%20OR%20site%3Aworldpipelines.com%20OR%20site%3Awindpower-international.com%20OR%20site%3Aknowledge.energyinst.org%20OR%20site%3Anawindpower.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes A Word About Wind, FORESIGHT, Global Energy Monitor, Power Engineering International, ROV Planet, Subsea World News, World Pipelines, World Wind Technology, New Energy World, and North American Windpower. |
| 150 | 9 | Google News (EN-US) - Global & Marine Associations | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20energy%22)%20(site%3Awwindea.org%20OR%20site%3Aasiawind.org%20OR%20site%3Aglobalwindsafety.org%20OR%20site%3Aimca-int.com%20OR%20site%3Awind-energie.de%20OR%20site%3Awind-ship.org%20OR%20site%3Anwea.nl%20OR%20site%3Anorwegianoffshorewind.no%20OR%20site%3Asvenskvindenergi.org%20OR%20site%3Aimo.org%20OR%20site%3Aiho.int%20OR%20site%3Aisope.org%20OR%20site%3Afig.net%20OR%20site%3Acwea.org.cn)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20energy%22)%20(site%3Awwindea.org%20OR%20site%3Aasiawind.org%20OR%20site%3Aglobalwindsafety.org%20OR%20site%3Aimca-int.com%20OR%20site%3Awind-energie.de%20OR%20site%3Awind-ship.org%20OR%20site%3Anwea.nl%20OR%20site%3Anorwegianoffshorewind.no%20OR%20site%3Asvenskvindenergi.org%20OR%20site%3Aimo.org%20OR%20site%3Aiho.int%20OR%20site%3Aisope.org%20OR%20site%3Afig.net%20OR%20site%3Acwea.org.cn)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes WWEA, Asia Wind Energy Association, GWO, IMCA, BWE, IWSA, NWEA, Norwegian Offshore Wind, Svensk Vindenergi, IMO, IHO, ISOPE, FIG, and CWEA. |
| 151 | 10 | Google News (EN-US) - Global Vessel Operators & Maritime Trackers | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%20cable%22)%20(site%3Aboskalis.com%20OR%20site%3Aclarksons.com%20OR%20site%3Ademe-group.com%20OR%20site%3Aequasis.org%20OR%20site%3Ajandenul.com%20OR%20site%3Amarinetraffic.com%20OR%20site%3Aseaway7.com%20OR%20site%3Aship-technology.com%20OR%20site%3Avanoord.com%20OR%20site%3Avesselfinder.com%20OR%20site%3Avesselsvalue.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%20cable%22)%20(site%3Aboskalis.com%20OR%20site%3Aclarksons.com%20OR%20site%3Ademe-group.com%20OR%20site%3Aequasis.org%20OR%20site%3Ajandenul.com%20OR%20site%3Amarinetraffic.com%20OR%20site%3Aseaway7.com%20OR%20site%3Aship-technology.com%20OR%20site%3Avanoord.com%20OR%20site%3Avesselfinder.com%20OR%20site%3Avesselsvalue.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Boskalis, Clarksons, DEME, Equasis, Jan De Nul, MarineTraffic, Seaway7, Ship Technology, Van Oord, VesselFinder, and VesselsValue. |
| 152 | 11 | Google News (EN-US) - Global Turbine OEMs, Subsea & HVDC | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22HVDC%22%20OR%20%22subsea%22)%20(site%3Acswind.com%20OR%20site%3Agevernova.com%20OR%20site%3Asiemensgamesa.com%20OR%20site%3Avestas.com%20OR%20site%3Afugro.com%20OR%20site%3Aoceaninfinity.com%20OR%20site%3Aoeg.group%20OR%20site%3Asubsea7.com%20OR%20site%3Atechnipfmc.com%20OR%20site%3Ankt.com%20OR%20site%3Asiemens-energy.com%20OR%20site%3Ahitachienergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22HVDC%22%20OR%20%22subsea%22)%20(site%3Acswind.com%20OR%20site%3Agevernova.com%20OR%20site%3Asiemensgamesa.com%20OR%20site%3Avestas.com%20OR%20site%3Afugro.com%20OR%20site%3Aoceaninfinity.com%20OR%20site%3Aoeg.group%20OR%20site%3Asubsea7.com%20OR%20site%3Atechnipfmc.com%20OR%20site%3Ankt.com%20OR%20site%3Asiemens-energy.com%20OR%20site%3Ahitachienergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes CS WIND, GE Vernova, Siemens Gamesa, Vestas, Fugro, Ocean Infinity, OEG Renewables, Subsea 7, TechnipFMC, NKT, Siemens Energy, and Hitachi Energy. |
| 153 | 12 | Google News (EN-US) - Global Grid, Substation & Cable OEMs | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22substation%22%20OR%20%22transformer%22%20OR%20%22switchgear%22%20OR%20%22subsea%20cable%22)%20(site%3Aglobal.abb%20OR%20site%3Acgglobal.com%20OR%20site%3Aeaton.com%20OR%20site%3Ahyundai-electric.com%20OR%20site%3Ahitachi-ies.com%20OR%20site%3Alscns.com%20OR%20site%3Als-electric.com%20OR%20site%3Amitsubishielectric.com%20OR%20site%3Asgb-smit.com%20OR%20site%3Ase.com%20OR%20site%3Afujielectric.com%20OR%20site%3Aglobal.toshiba)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22substation%22%20OR%20%22transformer%22%20OR%20%22switchgear%22%20OR%20%22subsea%20cable%22)%20(site%3Aglobal.abb%20OR%20site%3Acgglobal.com%20OR%20site%3Aeaton.com%20OR%20site%3Ahyundai-electric.com%20OR%20site%3Ahitachi-ies.com%20OR%20site%3Alscns.com%20OR%20site%3Als-electric.com%20OR%20site%3Amitsubishielectric.com%20OR%20site%3Asgb-smit.com%20OR%20site%3Ase.com%20OR%20site%3Afujielectric.com%20OR%20site%3Aglobal.toshiba)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes ABB, CG Power, Eaton, HD Hyundai Electric, Hitachi IES, LS Cable, LS Electric, Mitsubishi Electric, SGB-SMIT, Schneider Electric, Fuji Electric, and Toshiba Energy. |
| 154 | 13 | Google News (EN-US) - Global Wind Developers & Institutional Investors | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Acdpq.com%20OR%20site%3Acop.dk%20OR%20site%3Aedf-re.com%20OR%20site%3Aegco.com%20OR%20site%3Aenervest.eu%20OR%20site%3Aflotationenergy.com%20OR%20site%3Agentari.com%20OR%20site%3Agpscgroup.com%20OR%20site%3Aiberdrola.com%20OR%20site%3Aixrenewables.com%20OR%20site%3Ajera-nexbp.com%20OR%20site%3Amitsui.com%20OR%20site%3Anorthlandpower.com%20OR%20site%3Arwe.com%20OR%20site%3Askybornrenewables.com%20OR%20site%3Asojitz.com%20OR%20site%3Astonepeak.com%20OR%20site%3Atotalenergies.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Acdpq.com%20OR%20site%3Acop.dk%20OR%20site%3Aedf-re.com%20OR%20site%3Aegco.com%20OR%20site%3Aenervest.eu%20OR%20site%3Aflotationenergy.com%20OR%20site%3Agentari.com%20OR%20site%3Agpscgroup.com%20OR%20site%3Aiberdrola.com%20OR%20site%3Aixrenewables.com%20OR%20site%3Ajera-nexbp.com%20OR%20site%3Amitsui.com%20OR%20site%3Anorthlandpower.com%20OR%20site%3Arwe.com%20OR%20site%3Askybornrenewables.com%20OR%20site%3Asojitz.com%20OR%20site%3Astonepeak.com%20OR%20site%3Atotalenergies.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes CDPQ, COP, EDF Renewables, EGCO, Enervest, Flotation Energy, Gentari, GPSC, Iberdrola, IX Renewables, JERA Nex bp, Mitsui, Northland Power, RWE, Skyborn, Sojitz, Stonepeak, and TotalEnergies. |
| 155 | 14 | Google News (EN-US) - Intl Wires, Maritime Press & Supply Directories | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22)%20(site%3Abbc.com%20OR%20site%3Acnbc.com%20OR%20site%3Awsj.com%20OR%20site%3Aworldmaritimenews.com%20OR%20site%3Aiacs.org.uk%20OR%20site%3Aglobaloffshorewind.com%20OR%20site%3Aguidetofloatingoffshorewind.com%20OR%20site%3Abusiness.gov.uk%20OR%20site%3Aenglish.rvo.nl)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22)%20(site%3Abbc.com%20OR%20site%3Acnbc.com%20OR%20site%3Awsj.com%20OR%20site%3Aworldmaritimenews.com%20OR%20site%3Aiacs.org.uk%20OR%20site%3Aglobaloffshorewind.com%20OR%20site%3Aguidetofloatingoffshorewind.com%20OR%20site%3Abusiness.gov.uk%20OR%20site%3Aenglish.rvo.nl)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes BBC News, CNBC, WSJ, World Maritime News, IACS, Global Offshore Wind, Guide to Floating Offshore Wind, UK Supply Chain Directory, and RVO Dutch Offshore Wind Guide. |
| 156 | 15 | Google News (EN-US) - Marine Installation Contractors & Subsea Survey | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%20cable%22%20OR%20%22geotechnical%22)%20(site%3Aallseas.com%20OR%20site%3Acadeler.com%20OR%20site%3Afredolsenwindcarrier.com%20OR%20site%3Aheerema.com%20OR%20site%3Ajumbomaritime.nl%20OR%20site%3Amcdermott.com%20OR%20site%3Asaipem.com%20OR%20site%3Aswire.com%20OR%20site%3Aapemltd.com%20OR%20site%3Adeep.nl%20OR%20site%3Adeltares.nl%20OR%20site%3Aegs-survey.com%20OR%20site%3Agardline.com%20OR%20site%3Ageoquip-marine.com%20OR%20site%3Ammaoffshore.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%20cable%22%20OR%20%22geotechnical%22)%20(site%3Aallseas.com%20OR%20site%3Acadeler.com%20OR%20site%3Afredolsenwindcarrier.com%20OR%20site%3Aheerema.com%20OR%20site%3Ajumbomaritime.nl%20OR%20site%3Amcdermott.com%20OR%20site%3Asaipem.com%20OR%20site%3Aswire.com%20OR%20site%3Aapemltd.com%20OR%20site%3Adeep.nl%20OR%20site%3Adeltares.nl%20OR%20site%3Aegs-survey.com%20OR%20site%3Agardline.com%20OR%20site%3Ageoquip-marine.com%20OR%20site%3Ammaoffshore.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Allseas, Cadeler, Fred. Olsen Windcarrier, Heerema, Jumbo Offshore, McDermott, Saipem, Swire Pacific Offshore, APEM, Deep BV, Deltares, EGS, Gardline, GEOQUIP Marine, and MMA Offshore. |
| 157 | 16 | Google News (EN-US) - Global Turbine, Blade, Bearing & Cable OEMs | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20blade%22%20OR%20%22subsea%20cable%22%20OR%20%22monopile%22)%20(site%3Aenercon.de%20OR%20site%3Aflender.com%20OR%20site%3Agurit.com%20OR%20site%3Akkwindsolutions.com%20OR%20site%3Almwindpower.com%20OR%20site%3Anordex-online.com%20OR%20site%3Aschaeffler.com%20OR%20site%3Askf.com%20OR%20site%3Atpicomposites.com%20OR%20site%3Azf.com%20OR%20site%3Ahellenic-cables.com%20OR%20site%3Ajdrcables.com%20OR%20site%3Anexans.com%20OR%20site%3Aprysmian.com%20OR%20site%3Aglobal-sei.com%20OR%20site%3Atekmargroup.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20blade%22%20OR%20%22subsea%20cable%22%20OR%20%22monopile%22)%20(site%3Aenercon.de%20OR%20site%3Aflender.com%20OR%20site%3Agurit.com%20OR%20site%3Akkwindsolutions.com%20OR%20site%3Almwindpower.com%20OR%20site%3Anordex-online.com%20OR%20site%3Aschaeffler.com%20OR%20site%3Askf.com%20OR%20site%3Atpicomposites.com%20OR%20site%3Azf.com%20OR%20site%3Ahellenic-cables.com%20OR%20site%3Ajdrcables.com%20OR%20site%3Anexans.com%20OR%20site%3Aprysmian.com%20OR%20site%3Aglobal-sei.com%20OR%20site%3Atekmargroup.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Enercon, Flender, Gurit, KK Wind Solutions, LM Wind Power, Nordex, Schaeffler, SKF, TPI Composites, ZF, Hellenic Cables, JDR, Nexans, Prysmian, Sumitomo Electric, and Tekmar. |
| 158 | 17 | Google News (EN-US) - Global O&M Services, Steel Foundations & Certifiers | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22monopile%22%20OR%20%22jacket%20foundation%22%20OR%20%22wind%20farm%22)%20(site%3Aabl-group.com%20OR%20site%3Acwind.global%20OR%20site%3Adeutsche-windtechnik.com%20OR%20site%3Adnv.com%20OR%20site%3Afairwind.com%20OR%20site%3Ajames-fisher.com%20OR%20site%3Apeak-wind.com%20OR%20site%3Aswire-renewable-energy.com%20OR%20site%3Atuv.com%20OR%20site%3Aventoenergy.com%20OR%20site%3Abladt.dk%20OR%20site%3Aeew-group.com%20OR%20site%3Asif-group.com%20OR%20site%3Asmulders.com%20OR%20site%3Awelcon.dk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22monopile%22%20OR%20%22jacket%20foundation%22%20OR%20%22wind%20farm%22)%20(site%3Aabl-group.com%20OR%20site%3Acwind.global%20OR%20site%3Adeutsche-windtechnik.com%20OR%20site%3Adnv.com%20OR%20site%3Afairwind.com%20OR%20site%3Ajames-fisher.com%20OR%20site%3Apeak-wind.com%20OR%20site%3Aswire-renewable-energy.com%20OR%20site%3Atuv.com%20OR%20site%3Aventoenergy.com%20OR%20site%3Abladt.dk%20OR%20site%3Aeew-group.com%20OR%20site%3Asif-group.com%20OR%20site%3Asmulders.com%20OR%20site%3Awelcon.dk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes ABL Group, CWind, Deutsche Windtechnik, DNV, FairWind, James Fisher, PEAK Wind, Swire Renewable, TÜV Rheinland, Vento Energy, Bladt, EEW, Sif, Smulders, and Welcon. |
| 159 | 18 | Google News (EN-US) - Global Offshore Engineering, EPC & Legal Advisory | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22wind%20farm%22)%20(site%3Aarup.com%20OR%20site%3Acowi.com%20OR%20site%3Ak2management.com%20OR%20site%3Amottmac.com%20OR%20site%3Aniras.com%20OR%20site%3Aramboll.com%20OR%20site%3Atylin.com%20OR%20site%3Asemcomaritime.com%20OR%20site%3Aturnerandtownsend.com%20OR%20site%3Awoodthilsted.com%20OR%20site%3Abakermckenzie.com%20OR%20site%3Aerm.com%20OR%20site%3Arpsgroup.com%20OR%20site%3Atuvsud.com%20OR%20site%3Axodusgroup.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22wind%20farm%22)%20(site%3Aarup.com%20OR%20site%3Acowi.com%20OR%20site%3Ak2management.com%20OR%20site%3Amottmac.com%20OR%20site%3Aniras.com%20OR%20site%3Aramboll.com%20OR%20site%3Atylin.com%20OR%20site%3Asemcomaritime.com%20OR%20site%3Aturnerandtownsend.com%20OR%20site%3Awoodthilsted.com%20OR%20site%3Abakermckenzie.com%20OR%20site%3Aerm.com%20OR%20site%3Arpsgroup.com%20OR%20site%3Atuvsud.com%20OR%20site%3Axodusgroup.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Arup, COWI, K2 Management, Mott MacDonald, NIRAS, Ramboll, T.Y. Lin, Semco Maritime, Turner & Townsend, Wood Thilsted, Baker McKenzie, ERM, RPS, TÜV SÜD, and Xodus. |
| 160 | 19 | Google News (EN-US) - Global Project Finance, Insurance & Clean Energy Analysts | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22project%20finance%22)%20(site%3Aaon.com%20OR%20site%3Agroup.bnpparibas%20OR%20site%3Aca-cib.com%20OR%20site%3Acompaniesmarketcap.com%20OR%20site%3Alseg.com%20OR%20site%3Amarsh.com%20OR%20site%3Abluenotes.anz.com%20OR%20site%3Ainfolink-group.com%20OR%20site%3Apvinsights.com%20OR%20site%3Aenergytrend.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22project%20finance%22)%20(site%3Aaon.com%20OR%20site%3Agroup.bnpparibas%20OR%20site%3Aca-cib.com%20OR%20site%3Acompaniesmarketcap.com%20OR%20site%3Alseg.com%20OR%20site%3Amarsh.com%20OR%20site%3Abluenotes.anz.com%20OR%20site%3Ainfolink-group.com%20OR%20site%3Apvinsights.com%20OR%20site%3Aenergytrend.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Aon, BNP Paribas, Crédit Agricole CIB, CompaniesMarketCap, LSEG, Marsh, ANZ BlueNotes, InfoLink Consulting, PVinsights, and EnergyTrend EN. |
| 161 | 20 | Google News (EN-US) - EU Subsea Inspection, Survey & Cable IMR (Batch 1) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22seabed%22)%20(site%3Aanatec.com%20OR%20site%3Acathiegroup.com%20OR%20site%3Adeepoceangroup.com%20OR%20site%3Adof.com%20OR%20site%3Ageoxyz.eu%20OR%20site%3Ahydrofix.co.uk%20OR%20site%3Ahyperbaricconsult.com%20OR%20site%3An-sea.com%20OR%20site%3Asulmara.com%20OR%20site%3Axocean.com%20OR%20site%3Aacteon.com%20OR%20site%3Abalmoralcomtec.com%20OR%20site%3Auniquegroup.com%20OR%20site%3Abriggsmarine.com%20OR%20site%3Apowercsl.com%20OR%20site%3Aventerra-group.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22seabed%22)%20(site%3Aanatec.com%20OR%20site%3Acathiegroup.com%20OR%20site%3Adeepoceangroup.com%20OR%20site%3Adof.com%20OR%20site%3Ageoxyz.eu%20OR%20site%3Ahydrofix.co.uk%20OR%20site%3Ahyperbaricconsult.com%20OR%20site%3An-sea.com%20OR%20site%3Asulmara.com%20OR%20site%3Axocean.com%20OR%20site%3Aacteon.com%20OR%20site%3Abalmoralcomtec.com%20OR%20site%3Auniquegroup.com%20OR%20site%3Abriggsmarine.com%20OR%20site%3Apowercsl.com%20OR%20site%3Aventerra-group.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Anatec, Cathie, DeepOcean, DOF, GEOxyz, Hydrofix, Hyperbaric Consult, N-Sea, Sulmara, XOCEAN, Acteon/UTEC, Balmoral Comtec, Unique Group, Briggs Marine, Power CSL, and Venterra. |
| 162 | 21 | Google News (EN-US) - EU Subsea Inspection, ROV & Cable Burial (Batch 2) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22seabed%22)%20(site%3Areachsubsea.no%20OR%20site%3Aisurvey-group.com%20OR%20site%3Afilm-ocean.com%20OR%20site%3Aaqma.no%20OR%20site%3Aducmarinegroup.com%20OR%20site%3Ajdcon.dk%20OR%20site%3Afirstmarinesolutions.com%20OR%20site%3Aoceaneering.com%20OR%20site%3Airishseacontractors.com%20OR%20site%3Aleaskmarine.com%20OR%20site%3Apharosoffshoregroup.com%20OR%20site%3Arotech.co.uk%20OR%20site%3Aoffshoremm.com%20OR%20site%3Anof.co.uk%20OR%20site%3Aflexlife.co.uk%20OR%20site%3Abelugaseatech.co.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22seabed%22)%20(site%3Areachsubsea.no%20OR%20site%3Aisurvey-group.com%20OR%20site%3Afilm-ocean.com%20OR%20site%3Aaqma.no%20OR%20site%3Aducmarinegroup.com%20OR%20site%3Ajdcon.dk%20OR%20site%3Afirstmarinesolutions.com%20OR%20site%3Aoceaneering.com%20OR%20site%3Airishseacontractors.com%20OR%20site%3Aleaskmarine.com%20OR%20site%3Apharosoffshoregroup.com%20OR%20site%3Arotech.co.uk%20OR%20site%3Aoffshoremm.com%20OR%20site%3Anof.co.uk%20OR%20site%3Aflexlife.co.uk%20OR%20site%3Abelugaseatech.co.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Reach Subsea, iSURVEY, Film-Ocean, AQMA Subsea, DUC Marine, JD-Contractor, First Marine Solutions, Oceaneering, Irish Sea Contractors, Leask Marine, Pharos Offshore, Rotech Subsea, OMMH, MODUS (NOF), Flexlife, and Beluga Seatech. |
| 163 | 22 | Google News (EN-US) - EU SOV, CSOV & CTV O&M Vessel Operators | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22SOV%22%20OR%20%22CSOV%22%20OR%20%22CTV%22%20OR%20%22walk-to-work%22)%20(site%3Aactamarine.com%20OR%20site%3Abs-offshore.com%20OR%20site%3Abibbymarine.com%20OR%20site%3Aesvagt.com%20OR%20site%3Aglomar.nl%20OR%20site%3Aiwsfleet.com%20OR%20site%3Alda.fr%20OR%20site%3Ampi-offshore.com%20OR%20site%3Anjordoffshore.com%20OR%20site%3Anorthstarshipping.co.uk%20OR%20site%3An-o-s.eu%20OR%20site%3Aostensjo.no%20OR%20site%3Aseacatservices.com%20OR%20site%3Aseazip.com%20OR%20site%3Avroon.nl%20OR%20site%3Awindcatworkboats.com%20OR%20site%3Aziton.eu)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22SOV%22%20OR%20%22CSOV%22%20OR%20%22CTV%22%20OR%20%22walk-to-work%22)%20(site%3Aactamarine.com%20OR%20site%3Abs-offshore.com%20OR%20site%3Abibbymarine.com%20OR%20site%3Aesvagt.com%20OR%20site%3Aglomar.nl%20OR%20site%3Aiwsfleet.com%20OR%20site%3Alda.fr%20OR%20site%3Ampi-offshore.com%20OR%20site%3Anjordoffshore.com%20OR%20site%3Anorthstarshipping.co.uk%20OR%20site%3An-o-s.eu%20OR%20site%3Aostensjo.no%20OR%20site%3Aseacatservices.com%20OR%20site%3Aseazip.com%20OR%20site%3Avroon.nl%20OR%20site%3Awindcatworkboats.com%20OR%20site%3Aziton.eu)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Acta Marine, Bernard Schulte Offshore, Bibby Marine, ESVAGT, Glomar, Integrated Wind Solutions, Louis Dreyfus Armateurs, MPI Offshore, Njord, North Star, NOS, Østensjø Rederi, Seacat, SeaZip, Vroon, Windcat Workboats, and Ziton. |
| 164 | 23 | Google News (EN-US) - EU Blade Maintenance, Drones & Robotics | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20blade%22%20OR%20%22blade%20repair%22%20OR%20%22drone%20inspection%22)%20(site%3Abladefence.com%20OR%20site%3Athecyberhawk.com%20OR%20site%3Advinblade.com%20OR%20site%3Agevwindpower.com%20OR%20site%3Amistrasgroup.com%20OR%20site%3Askyspecs.com%20OR%20site%3Aanakata.co.uk%20OR%20site%3Abirlinntech.com%20OR%20site%3Abladebug.co.uk%20OR%20site%3Acornis.fr%20OR%20site%3Adangleacademy.com%20OR%20site%3Aperceptual-robotics.com%20OR%20site%3Askagenbladetechnology.com%20OR%20site%3Askagensmaleren.dk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20blade%22%20OR%20%22blade%20repair%22%20OR%20%22drone%20inspection%22)%20(site%3Abladefence.com%20OR%20site%3Athecyberhawk.com%20OR%20site%3Advinblade.com%20OR%20site%3Agevwindpower.com%20OR%20site%3Amistrasgroup.com%20OR%20site%3Askyspecs.com%20OR%20site%3Aanakata.co.uk%20OR%20site%3Abirlinntech.com%20OR%20site%3Abladebug.co.uk%20OR%20site%3Acornis.fr%20OR%20site%3Adangleacademy.com%20OR%20site%3Aperceptual-robotics.com%20OR%20site%3Askagenbladetechnology.com%20OR%20site%3Askagensmaleren.dk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Bladefence, Cyberhawk, DvinBlade, GEV Wind Power, MISTRAS, SkySpecs, Anakata, Birlinn Tech, BladeBug, Cornis, Dangle Academy, Perceptual Robotics, Skagen Blade Technology, and Skagensmaleren. |
| 165 | 24 | Google News (EN-US) - EU Asset Management, Digital SCADA & Industrial O&M | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22SCADA%22%20OR%20%22predictive%20maintenance%22)%20(site%3Anaturalpower.com%20OR%20site%3Aonyxinsight.com%20OR%20site%3Aoutsmart.nl%20OR%20site%3Asearoc.com%20OR%20site%3Abachmann.com%20OR%20site%3Agreenbyte.com%20OR%20site%3Apowerfactors.com%20OR%20site%3Aaltrad.com%20OR%20site%3Aenermech.com%20OR%20site%3Aopusintegrity.com%20OR%20site%3Asafinahgroup.com%20OR%20site%3Abilfinger.com%20OR%20site%3Acwind.group%20OR%20site%3Aforcetechnology.com%20OR%20site%3A3sun.co.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22SCADA%22%20OR%20%22predictive%20maintenance%22)%20(site%3Anaturalpower.com%20OR%20site%3Aonyxinsight.com%20OR%20site%3Aoutsmart.nl%20OR%20site%3Asearoc.com%20OR%20site%3Abachmann.com%20OR%20site%3Agreenbyte.com%20OR%20site%3Apowerfactors.com%20OR%20site%3Aaltrad.com%20OR%20site%3Aenermech.com%20OR%20site%3Aopusintegrity.com%20OR%20site%3Asafinahgroup.com%20OR%20site%3Abilfinger.com%20OR%20site%3Acwind.group%20OR%20site%3Aforcetechnology.com%20OR%20site%3A3sun.co.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Natural Power, ONYX Insight, OutSmart, SeaRoc, Bachmann electronic, Greenbyte, Power Factors, Altrad, EnerMech, Opus Integrity, Safinah Group, Bilfinger, CWind, FORCE Technology, and 3sun. |
| 166 | 25 | Google News (EN-US) - EU Full-Scope O&M & Balance-of-Plant Specialists | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22substation%22%20OR%20%22O%26M%22)%20(site%3Aaibel.com%20OR%20site%3Abostonenergy.co.uk%20OR%20site%3Abuss-energy.com%20OR%20site%3Aconnectedwind.com%20OR%20site%3Afonenergyservices.com%20OR%20site%3Aglobalwindservice.com%20OR%20site%3Apdms.com%20OR%20site%3Areetec.eu%20OR%20site%3Ares-group.com%20OR%20site%3Ascan-tech.no%20OR%20site%3Aswire-re.com%20OR%20site%3Awindea.de)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22substation%22%20OR%20%22O%26M%22)%20(site%3Aaibel.com%20OR%20site%3Abostonenergy.co.uk%20OR%20site%3Abuss-energy.com%20OR%20site%3Aconnectedwind.com%20OR%20site%3Afonenergyservices.com%20OR%20site%3Aglobalwindservice.com%20OR%20site%3Apdms.com%20OR%20site%3Areetec.eu%20OR%20site%3Ares-group.com%20OR%20site%3Ascan-tech.no%20OR%20site%3Aswire-re.com%20OR%20site%3Awindea.de)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Aibel, Boston Energy, Buss Energy, Connected Wind Services, Føn Energy Services, Global Wind Service, PD&MS, REETEC, RES Group, ScanTech, Swire Renewable Energy, and WINDEA Offshore. |
| 167 | 26 | Google News (EN-US) - EU WTG, HV/MV & Heavy Component Maintenance | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22high%20voltage%22%20OR%20%22O%26M%22%20OR%20%22generator%22)%20(site%3Aaquaterraenergy.com%20OR%20site%3Acorrellgroup.com%20OR%20site%3Adynatechrenewables.com%20OR%20site%3Aechobolt.com%20OR%20site%3Aedshv.com%20OR%20site%3Aenova-service.de%20OR%20site%3Agridinta.eu%20OR%20site%3Aingeteam.com%20OR%20site%3Ajrdynamics.co.uk%20OR%20site%3Amjrpower.com%20OR%20site%3Artswind.com%20OR%20site%3Asedwell.com%20OR%20site%3Aventusenergy.com%20OR%20site%3Aarcherwell.com%20OR%20site%3Awindhoist.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22high%20voltage%22%20OR%20%22O%26M%22%20OR%20%22generator%22)%20(site%3Aaquaterraenergy.com%20OR%20site%3Acorrellgroup.com%20OR%20site%3Adynatechrenewables.com%20OR%20site%3Aechobolt.com%20OR%20site%3Aedshv.com%20OR%20site%3Aenova-service.de%20OR%20site%3Agridinta.eu%20OR%20site%3Aingeteam.com%20OR%20site%3Ajrdynamics.co.uk%20OR%20site%3Amjrpower.com%20OR%20site%3Artswind.com%20OR%20site%3Asedwell.com%20OR%20site%3Aventusenergy.com%20OR%20site%3Aarcherwell.com%20OR%20site%3Awindhoist.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Aquaterra Energy, Correll Group, Dynatech Renewables, EchoBolt, EDS HV Management, ENOVA Service, Gridinta, Ingeteam, JR Dynamics, MJR Power & Automation, RTS Wind, Sedwell, Ventus Energy, Archer Vertikal, and Windhoist. |
| 168 | 27 | Google News (EN-US) - EU Subsea Monitoring, ROV & Robotics Batch 3 | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22AUV%22%20OR%20%22subsea%22)%20(site%3A4subsea.com%20OR%20site%3Ahprrov.com%20OR%20site%3Arovop.com%20OR%20site%3Arovco.com%20OR%20site%3Abeam.global%20OR%20site%3Aashtead-technology.com%20OR%20site%3Aseatronics-group.com%20OR%20(site%3Asaab.com%20%22Seaeye%22)%20OR%20site%3Aecagroup.com%20OR%20site%3Akferrotech.no%20OR%20site%3Aikm.com%20OR%20site%3Arsdiving.dk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22AUV%22%20OR%20%22subsea%22)%20(site%3A4subsea.com%20OR%20site%3Ahprrov.com%20OR%20site%3Arovop.com%20OR%20site%3Arovco.com%20OR%20site%3Abeam.global%20OR%20site%3Aashtead-technology.com%20OR%20site%3Aseatronics-group.com%20OR%20(site%3Asaab.com%20%22Seaeye%22)%20OR%20site%3Aecagroup.com%20OR%20site%3Akferrotech.no%20OR%20site%3Aikm.com%20OR%20site%3Arsdiving.dk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 4Subsea, High Performance Robotics (HPR), ROVOP, Rovco, BEAM, Ashtead Technology, Seatronics, Saab Seaeye, ECA Robotics, Kongsberg Ferrotech, IKM Technology, and RS Diving Contractor. |
| 169 | 28 | Google News (EN-US) - 美洲運維廠商 (Americas Vessels, OSS, O&M & Subsea) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22substation%22%20OR%20%22O%26M%22%20OR%20%22SOV%22%20OR%20%22CTV%22)%20(site%3Achouest.com%20OR%20site%3Aatlanticwindtransfers.com%20OR%20site%3Aseawardservices.com%20OR%20site%3Aropepartner.com%20OR%20site%3Aspiewindconnect.com%20OR%20site%3Aabb.com%20OR%20site%3Aburnsmcd.com%20OR%20site%3Akiewit.com%20OR%20site%3Aus.orsted.com%20OR%20site%3Aavangrid.com%20OR%20site%3Akalypsooffshore.com%20OR%20site%3Acanpac.ca%20OR%20site%3Aphnx-international.com%20OR%20site%3Av2subsea.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22substation%22%20OR%20%22O%26M%22%20OR%20%22SOV%22%20OR%20%22CTV%22)%20(site%3Achouest.com%20OR%20site%3Aatlanticwindtransfers.com%20OR%20site%3Aseawardservices.com%20OR%20site%3Aropepartner.com%20OR%20site%3Aspiewindconnect.com%20OR%20site%3Aabb.com%20OR%20site%3Aburnsmcd.com%20OR%20site%3Akiewit.com%20OR%20site%3Aus.orsted.com%20OR%20site%3Aavangrid.com%20OR%20site%3Akalypsooffshore.com%20OR%20site%3Acanpac.ca%20OR%20site%3Aphnx-international.com%20OR%20site%3Av2subsea.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 美洲運維廠商: Edison Chouest Offshore, Atlantic Wind Transfers, Seaward Services, Rope Partner, SPIE Wind Connect, ABB (abb.com), Burns & McDonnell, Kiewit, Ørsted US, Avangrid, Kalypso Offshore, Canpac Marine, Phoenix International, and V2 Subsea. |
| 170 | 29 | Google News (EN-US) - Global CSOV/CTV Shipbuilders, Site Mgmt & Vessel Intelligence | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22CSOV%22%20OR%20%22SOV%22%20OR%20%22CTV%22%20OR%20%22WTIV%22%20OR%20%22cable-lay%22)%20(site%3Anauticenergy.co.uk%20OR%20site%3Adamen.com%20OR%20site%3Anorth-star.co.uk%20OR%20site%3Avard.com%20OR%20site%3Aulstein.com%20OR%20site%3Astrategicmarine.com%20OR%20site%3Awestwoodenergy.com%20OR%20site%3Aspinergie.com%20OR%20site%3Asea-impact.com%20OR%20site%3Apelergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22CSOV%22%20OR%20%22SOV%22%20OR%20%22CTV%22%20OR%20%22WTIV%22%20OR%20%22cable-lay%22)%20(site%3Anauticenergy.co.uk%20OR%20site%3Adamen.com%20OR%20site%3Anorth-star.co.uk%20OR%20site%3Avard.com%20OR%20site%3Aulstein.com%20OR%20site%3Astrategicmarine.com%20OR%20site%3Awestwoodenergy.com%20OR%20site%3Aspinergie.com%20OR%20site%3Asea-impact.com%20OR%20site%3Apelergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Nautic Energy, Damen Shipyards, North Star (north-star.co.uk), VARD, Ulstein Group, Strategic Marine, Westwood MarineLogix, Spinergie, Sea Impact, and Pelergy Wind Fleet. |
| 171 | 30 | Google News (EN-US) - Global Geothermal, Hydro, Marine Energy & Hydrogen OEMs | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22green%20hydrogen%22%20OR%20%22power-to-x%22%20OR%20%22grid%20storage%22%20OR%20%22BESS%22%20OR%20%22subsea%22)%20(site%3Aormat.com%20OR%20site%3Afervoenergy.com%20OR%20site%3Avoith.com%20OR%20site%3Aandritz.com%20OR%20site%3Aecowavepower.com%20OR%20site%3Anelhydrogen.com%20OR%20site%3Aitm-power.com%20OR%20site%3Aplugpower.com%20OR%20site%3Abloomenergy.com%20OR%20site%3Aballard.com%20OR%20site%3Aairliquide.com%20OR%20site%3Alinde.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22green%20hydrogen%22%20OR%20%22power-to-x%22%20OR%20%22grid%20storage%22%20OR%20%22BESS%22%20OR%20%22subsea%22)%20(site%3Aormat.com%20OR%20site%3Afervoenergy.com%20OR%20site%3Avoith.com%20OR%20site%3Aandritz.com%20OR%20site%3Aecowavepower.com%20OR%20site%3Anelhydrogen.com%20OR%20site%3Aitm-power.com%20OR%20site%3Aplugpower.com%20OR%20site%3Abloomenergy.com%20OR%20site%3Aballard.com%20OR%20site%3Aairliquide.com%20OR%20site%3Alinde.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Ormat, Fervo Energy, Voith, ANDRITZ, Eco Wave Power, Nel Hydrogen, ITM Power, Plug Power, Bloom Energy, Ballard Power, Air Liquide, and Linde. |
| 172 | 31 | Google News (EN-US) - Global Solar PV & Utility-Scale BESS Suppliers | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22grid%20storage%22%20OR%20%22BESS%22%20OR%20%22solar%22%20OR%20%22RE100%22%20OR%20%22inverter%22)%20(site%3Alongi.com%20OR%20site%3Ajinkosolar.com%20OR%20site%3Atrinasolar.com%20OR%20site%3Afirstsolar.com%20OR%20site%3Acsisolar.com%20OR%20site%3Asolaredge.com%20OR%20site%3Aenphase.com%20OR%20site%3Asma.de%20OR%20site%3Afluenceenergy.com%20OR%20site%3Awartsila.com%20OR%20site%3Asungrowpower.com%20OR%20site%3Acatl.com%20OR%20site%3Algensol.com%20OR%20site%3Asamsungsdi.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22grid%20storage%22%20OR%20%22BESS%22%20OR%20%22solar%22%20OR%20%22RE100%22%20OR%20%22inverter%22)%20(site%3Alongi.com%20OR%20site%3Ajinkosolar.com%20OR%20site%3Atrinasolar.com%20OR%20site%3Afirstsolar.com%20OR%20site%3Acsisolar.com%20OR%20site%3Asolaredge.com%20OR%20site%3Aenphase.com%20OR%20site%3Asma.de%20OR%20site%3Afluenceenergy.com%20OR%20site%3Awartsila.com%20OR%20site%3Asungrowpower.com%20OR%20site%3Acatl.com%20OR%20site%3Algensol.com%20OR%20site%3Asamsungsdi.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes LONGi, JinkoSolar, Trina Solar, First Solar, Canadian Solar, SolarEdge, Enphase, SMA Solar, Fluence Energy, Wärtsilä, Sungrow, CATL, LG Energy Solution, and Samsung SDI. |
| 173 | 32 | Google News (EN-US) - Vena Group, BlueFloat Energy, Macquarie & wpd | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22renewable%20energy%22)%20(site%3Avenagroup.com%20OR%20site%3Abluefloat.com%20OR%20site%3Amacquarie.com%20OR%20site%3Awpd.de)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22renewable%20energy%22)%20(site%3Avenagroup.com%20OR%20site%3Abluefloat.com%20OR%20site%3Amacquarie.com%20OR%20site%3Awpd.de)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Vena Group (venagroup.com), BlueFloat Energy, Macquarie, and wpd (wpd.de) for global & APAC offshore/floating wind projects and investments. |
| 174 | 33 | Google News (EN-US) - NESO, ENTSO-E, CIGRE & IEA Grids | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22HVDC%22%20OR%20%22interconnector%22%20OR%20%22substation%22%20OR%20%22grid%22%20OR%20%22transmission%22)%20(site%3Aneso.energy%20OR%20site%3Aentsoe.eu%20OR%20site%3Acigre.org%20OR%20site%3Aiea.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22HVDC%22%20OR%20%22interconnector%22%20OR%20%22substation%22%20OR%20%22grid%22%20OR%20%22transmission%22)%20(site%3Aneso.energy%20OR%20site%3Aentsoe.eu%20OR%20site%3Acigre.org%20OR%20site%3Aiea.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes UK NESO, European ENTSO-E, CIGRE, and IEA Grids & Infrastructure for HVDC, offshore transmission, and grid connection queues. |
| 175 | 34 | Google News (EN-US) - IHA, EASE, LDES Council & Benchmark Minerals | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22grid%20storage%22%20OR%20%22BESS%22%20OR%20%22LDES%22%20OR%20%22pumped%20hydro%22%20OR%20%22energy%20storage%22%20OR%20%22battery%22)%20(site%3Ahydropower.org%20OR%20site%3Aease-storage.eu%20OR%20site%3Aldescouncil.com%20OR%20site%3Abenchmarkminerals.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22grid%20storage%22%20OR%20%22BESS%22%20OR%20%22LDES%22%20OR%20%22pumped%20hydro%22%20OR%20%22energy%20storage%22%20OR%20%22battery%22)%20(site%3Ahydropower.org%20OR%20site%3Aease-storage.eu%20OR%20site%3Aldescouncil.com%20OR%20site%3Abenchmarkminerals.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes International Hydropower Association (IHA), European Association for Storage of Energy (EASE), LDES Council, and Benchmark Mineral Intelligence. |
| 176 | 35 | Google News (EN-US) - K-SURE, Credendo, EIFO, UKEF, NEXI, JBIC, Euler Hermes & Bpifrance | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22export%20credit%22%20OR%20%22wind%20farm%22)%20(site%3Aksure.or.kr%20OR%20site%3Acredendo.com%20OR%20site%3Aeifo.dk%20OR%20site%3Aukexportfinance.gov.uk%20OR%20site%3Anexi.go.jp%20OR%20site%3Ajbic.go.jp%20OR%20site%3Aeulerhermes.com%20OR%20site%3Abpifrance.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22export%20credit%22%20OR%20%22wind%20farm%22)%20(site%3Aksure.or.kr%20OR%20site%3Acredendo.com%20OR%20site%3Aeifo.dk%20OR%20site%3Aukexportfinance.gov.uk%20OR%20site%3Anexi.go.jp%20OR%20site%3Ajbic.go.jp%20OR%20site%3Aeulerhermes.com%20OR%20site%3Abpifrance.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes K-SURE, Credendo, EIFO, UK Export Finance, NEXI, JBIC, Allianz Trade / Euler Hermes, and Bpifrance Assurance Export. |
| 177 | 36 | Google News (EN-US) - Inframation, Proximo, PFI, GTR, IJGlobal, CBI, AFRY, PwC, Deloitte & Law Firms | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22renewable%20energy%22%20OR%20%22wind%20farm%22)%20(site%3Ainframationnews.com%20OR%20site%3Aproximoinfra.com%20OR%20site%3Apfie.com%20OR%20site%3Agtreview.com%20OR%20site%3Arenewablesnow.com%20OR%20site%3Aijglobal.com%20OR%20site%3Aclimatebonds.net%20OR%20site%3Aafry.com%20OR%20site%3Apwc.com%20OR%20site%3Adeloitte.com%20OR%20site%3Aorrick.com%20OR%20site%3Awfw.com%20OR%20site%3Acliffordchance.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22renewable%20energy%22%20OR%20%22wind%20farm%22)%20(site%3Ainframationnews.com%20OR%20site%3Aproximoinfra.com%20OR%20site%3Apfie.com%20OR%20site%3Agtreview.com%20OR%20site%3Arenewablesnow.com%20OR%20site%3Aijglobal.com%20OR%20site%3Aclimatebonds.net%20OR%20site%3Aafry.com%20OR%20site%3Apwc.com%20OR%20site%3Adeloitte.com%20OR%20site%3Aorrick.com%20OR%20site%3Awfw.com%20OR%20site%3Acliffordchance.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Inframation, Proximo, PFI, Global Trade Review, Renewables Now, IJGlobal, Climate Bonds Initiative, AFRY, PwC, Deloitte, Orrick, Watson Farley & Williams, and Clifford Chance. |
| 178 | 37 | Google News (EN-US) - Linklaters, GCube, Blackstone, Ares, Brookfield, Apollo & Infra Funds | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22infrastructure%22%20OR%20%22wind%20farm%22)%20(site%3Alinklaters.com%20OR%20site%3Agcube-insurance.com%20OR%20site%3Ablackstone.com%20OR%20site%3Aaresmgmt.com%20OR%20site%3Abrookfield.com%20OR%20site%3Aapollo.com%20OR%20site%3Apartnersgroup.com%20OR%20site%3Ablackrock.com%20OR%20site%3Aifminvestors.com%20OR%20site%3Aallianzgi.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22infrastructure%22%20OR%20%22wind%20farm%22)%20(site%3Alinklaters.com%20OR%20site%3Agcube-insurance.com%20OR%20site%3Ablackstone.com%20OR%20site%3Aaresmgmt.com%20OR%20site%3Abrookfield.com%20OR%20site%3Aapollo.com%20OR%20site%3Apartnersgroup.com%20OR%20site%3Ablackrock.com%20OR%20site%3Aifminvestors.com%20OR%20site%3Aallianzgi.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Linklaters, GCube Insurance, Blackstone, Ares Management, Brookfield, Apollo, Partners Group, BlackRock, IFM Investors, and Allianz Global Investors. |
| 179 | 38 | Google News (EN-US) - MUFG, SMBC, Mizuho, Deutsche Bank, SocGen, ABN AMRO, Natixis & Global PF Banks | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22syndicated%20loan%22%20OR%20%22wind%20farm%22)%20(site%3Amufg.jp%20OR%20site%3Asmbc.co.jp%20OR%20site%3Amizuhogroup.com%20OR%20site%3Adb.com%20OR%20site%3Asocietegenerale.com%20OR%20site%3Aabnamro.com%20OR%20site%3Anatixis.com%20OR%20site%3Abbva.com%20OR%20site%3Ahkbea.com%20OR%20site%3Aocbc.com%20OR%20site%3Acommerzbank.com%20OR%20site%3Akdb.co.kr%20OR%20site%3Asbishinseibank.co.jp%20OR%20site%3Ajpmorgan.com%20OR%20site%3Asantander.com%20OR%20site%3Akfw-ipex-bank.de)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22project%20finance%22%20OR%20%22syndicated%20loan%22%20OR%20%22wind%20farm%22)%20(site%3Amufg.jp%20OR%20site%3Asmbc.co.jp%20OR%20site%3Amizuhogroup.com%20OR%20site%3Adb.com%20OR%20site%3Asocietegenerale.com%20OR%20site%3Aabnamro.com%20OR%20site%3Anatixis.com%20OR%20site%3Abbva.com%20OR%20site%3Ahkbea.com%20OR%20site%3Aocbc.com%20OR%20site%3Acommerzbank.com%20OR%20site%3Akdb.co.kr%20OR%20site%3Asbishinseibank.co.jp%20OR%20site%3Ajpmorgan.com%20OR%20site%3Asantander.com%20OR%20site%3Akfw-ipex-bank.de)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes MUFG, SMBC, Mizuho, Deutsche Bank, Société Générale, ABN AMRO, Natixis, BBVA, Bank of East Asia, OCBC, Commerzbank, KDB, SBI Shinsei Bank, JPMorgan, Santander, and KfW IPEX-Bank. |
| 180 | 39 | Google News (EN-US) - Maritime, 4C Map, Upstream, Hydrogen Insight & Power Media | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22wind%20vessel%22%20OR%20%22renewable%20energy%22)%20(site%3Ahellenicshippingnews.com%20OR%20site%3Aupstreamonline.com%20OR%20site%3Amap.tgs4c.com%20OR%20site%3Awindsystemsmag.com%20OR%20site%3Abnamericas.com%20OR%20site%3Awindkraft-journal.de%20OR%20site%3Amontel.energy%20OR%20site%3Ahydrogeninsight.com%20OR%20site%3Aenergycentral.com%20OR%20site%3Apower-eng.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22wind%20vessel%22%20OR%20%22renewable%20energy%22)%20(site%3Ahellenicshippingnews.com%20OR%20site%3Aupstreamonline.com%20OR%20site%3Amap.tgs4c.com%20OR%20site%3Awindsystemsmag.com%20OR%20site%3Abnamericas.com%20OR%20site%3Awindkraft-journal.de%20OR%20site%3Amontel.energy%20OR%20site%3Ahydrogeninsight.com%20OR%20site%3Aenergycentral.com%20OR%20site%3Apower-eng.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Hellenic Shipping News, Upstream Online, 4C Offshore Global Map, Wind Systems, BNamericas, Windkraft-Journal, Montel Energy, Hydrogen Insight, Energy Central, and Power Engineering. |
| 181 | 40 | Google News (EN-US) - PV Magazine, PV Tech, BusinessGreen & Climate Trade Media | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22renewable%20energy%22%20OR%20%22solar%22%20OR%20%22grid%22)%20(site%3Apv-magazine.com%20OR%20site%3Apv-tech.org%20OR%20site%3Ataiyangnews.info%20OR%20site%3Asolarpowerportal.co.uk%20OR%20site%3Asolarpowerworldonline.com%20OR%20site%3Abusinessgreen.com%20OR%20site%3Aenergylivenews.com%20OR%20site%3Arenewableenergymagazine.com%20OR%20site%3Atheenergymix.com%20OR%20site%3Agrist.org%20OR%20site%3Aclimatechangenews.com%20OR%20site%3Aedie.net)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22renewable%20energy%22%20OR%20%22solar%22%20OR%20%22grid%22)%20(site%3Apv-magazine.com%20OR%20site%3Apv-tech.org%20OR%20site%3Ataiyangnews.info%20OR%20site%3Asolarpowerportal.co.uk%20OR%20site%3Asolarpowerworldonline.com%20OR%20site%3Abusinessgreen.com%20OR%20site%3Aenergylivenews.com%20OR%20site%3Arenewableenergymagazine.com%20OR%20site%3Atheenergymix.com%20OR%20site%3Agrist.org%20OR%20site%3Aclimatechangenews.com%20OR%20site%3Aedie.net)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes PV Magazine, PV Tech, TaiyangNews, Solar Power Portal, Solar Power World, BusinessGreen, Energy Live News, Renewable Energy Magazine, The Energy Mix, Grist, Climate Home News, and edie. |
| 182 | 41 | Google News (EN-US) - Ember, Aurora, IRENA, REN21, Fraunhofer ISE, WFO & GH2 | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22green%20hydrogen%22%20OR%20%22geothermal%22%20OR%20%22power%20grid%22)%20(site%3Aember-energy.org%20OR%20site%3Aauroraer.com%20OR%20site%3Acarbontracker.org%20OR%20site%3Aglobaldata.com%20OR%20site%3Aise.fraunhofer.de%20OR%20site%3Aren21.net%20OR%20site%3Airena.org%20OR%20site%3Aglobalrenewablesalliance.org%20OR%20site%3Ageothermal-energy.org%20OR%20site%3Awfo-global.org%20OR%20site%3Agh2.org%20OR%20site%3Aoceanenergypathway.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22green%20hydrogen%22%20OR%20%22geothermal%22%20OR%20%22power%20grid%22)%20(site%3Aember-energy.org%20OR%20site%3Aauroraer.com%20OR%20site%3Acarbontracker.org%20OR%20site%3Aglobaldata.com%20OR%20site%3Aise.fraunhofer.de%20OR%20site%3Aren21.net%20OR%20site%3Airena.org%20OR%20site%3Aglobalrenewablesalliance.org%20OR%20site%3Ageothermal-energy.org%20OR%20site%3Awfo-global.org%20OR%20site%3Agh2.org%20OR%20site%3Aoceanenergypathway.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Ember, Aurora Energy Research, Carbon Tracker, GlobalData, Fraunhofer ISE, REN21, IRENA, Global Renewables Alliance, IGA, World Forum Offshore Wind, GH2, and Ocean Energy Pathway. |
| 183 | 42 | Google News (EN-US) - GOWA, G+, OES, Tethys, ICES, WDC, BirdLife & IUCN | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22marine%20mammal%22%20OR%20%22cetacean%22%20OR%20%22seabird%22%20OR%20%22offshore%20safety%22%20OR%20%22marine%20energy%22)%20(site%3Aglobaloffshorewindalliance.org%20OR%20site%3Agowa-energy.org%20OR%20site%3Aocean-energy-systems.org%20OR%20site%3Agplusoffshorewind.com%20OR%20site%3Atethys.pnnl.gov%20OR%20site%3Aices.dk%20OR%20site%3Auk.whales.org%20OR%20site%3Abirdlife.org%20OR%20site%3Aiucn.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22marine%20mammal%22%20OR%20%22cetacean%22%20OR%20%22seabird%22%20OR%20%22offshore%20safety%22%20OR%20%22marine%20energy%22)%20(site%3Aglobaloffshorewindalliance.org%20OR%20site%3Agowa-energy.org%20OR%20site%3Aocean-energy-systems.org%20OR%20site%3Agplusoffshorewind.com%20OR%20site%3Atethys.pnnl.gov%20OR%20site%3Aices.dk%20OR%20site%3Auk.whales.org%20OR%20site%3Abirdlife.org%20OR%20site%3Aiucn.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Global Offshore Wind Alliance (GOWA), IEA OES, G+ Global Offshore Wind Health & Safety, PNNL Tethys, ICES, Whale & Dolphin Conservation, BirdLife International, and IUCN. |
| 184 | 43 | Google News (EN-US) - BOEM, ACP, Oceantic, CEC, CanREA, RWSC & SEIA | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22clean%20energy%22%20OR%20%22lease%20sale%22)%20(site%3Asmartenergy.org.au%20OR%20site%3Aseanz.org.nz%20OR%20site%3Acleanenergycouncil.org.au%20OR%20site%3Aoffshorewindus.org%20OR%20site%3Arenewablesassociation.ca%20OR%20site%3Acleanpower.org%20OR%20site%3Aacore.org%20OR%20site%3Anationaloffshorewind.org%20OR%20site%3Arwsc.org%20OR%20site%3Aboem.gov%20OR%20site%3Aseia.org%20OR%20site%3Aamdee.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22clean%20energy%22%20OR%20%22lease%20sale%22)%20(site%3Asmartenergy.org.au%20OR%20site%3Aseanz.org.nz%20OR%20site%3Acleanenergycouncil.org.au%20OR%20site%3Aoffshorewindus.org%20OR%20site%3Arenewablesassociation.ca%20OR%20site%3Acleanpower.org%20OR%20site%3Aacore.org%20OR%20site%3Anationaloffshorewind.org%20OR%20site%3Arwsc.org%20OR%20site%3Aboem.gov%20OR%20site%3Aseia.org%20OR%20site%3Aamdee.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Smart Energy Council, SEANZ, Clean Energy Council, Oceantic Network, CanREA, ACP, ACORE, NOWRDC, RWSC, BOEM, SEIA, and AMDEE. |
| 185 | 44 | Google News (EN-US) - Crown Estate, OWIC, ORJIP, KOWPA, ABEEólica & SolarPower Europe | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22seabed%20lease%22%20OR%20%22wind%20energy%22%20OR%20%22clean%20energy%22)%20(site%3Asolarpowereurope.org%20OR%20site%3Aglobalsolarcouncil.org%20OR%20site%3Akowpa.or.kr%20OR%20site%3Ajpea.gr.jp%20OR%20site%3Ainwea.org%20OR%20site%3Aindianwindpower.com%20OR%20site%3Acreia.net%20OR%20site%3Aabeeolica.org.br%20OR%20site%3Aacera.cl%20OR%20site%3Aowic.org.uk%20OR%20site%3Aorjip.org.uk%20OR%20site%3Asupergen-ore.net%20OR%20site%3Aoeuk.org.uk%20OR%20site%3Athecrownestate.co.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22seabed%20lease%22%20OR%20%22wind%20energy%22%20OR%20%22clean%20energy%22)%20(site%3Asolarpowereurope.org%20OR%20site%3Aglobalsolarcouncil.org%20OR%20site%3Akowpa.or.kr%20OR%20site%3Ajpea.gr.jp%20OR%20site%3Ainwea.org%20OR%20site%3Aindianwindpower.com%20OR%20site%3Acreia.net%20OR%20site%3Aabeeolica.org.br%20OR%20site%3Aacera.cl%20OR%20site%3Aowic.org.uk%20OR%20site%3Aorjip.org.uk%20OR%20site%3Asupergen-ore.net%20OR%20site%3Aoeuk.org.uk%20OR%20site%3Athecrownestate.co.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes SolarPower Europe, Global Solar Council, KOWPA, JPEA, InWEA, IWTMA, CREIA, ABEEólica, ACERA, OWIC, ORJIP, Supergen ORE, OEUK, and The Crown Estate. |
| 186 | 45 | Google News (EN-US) - ICS, IMarEST, BIMCO, IAPH, IALA, AMPP & IADC | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22subsea%22%20OR%20%22vessel%22%20OR%20%22maritime%22%20OR%20%22port%22%20OR%20%22corrosion%22)%20(site%3Aintermanager.org%20OR%20site%3Aimarest.org%20OR%20site%3Aics-shipping.org%20OR%20site%3Aiaphworldports.org%20OR%20site%3Aiala-aism.org%20OR%20site%3Acirm.org%20OR%20site%3Abimco.org%20OR%20site%3Aampp.org%20OR%20site%3Aiadc.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22subsea%22%20OR%20%22vessel%22%20OR%20%22maritime%22%20OR%20%22port%22%20OR%20%22corrosion%22)%20(site%3Aintermanager.org%20OR%20site%3Aimarest.org%20OR%20site%3Aics-shipping.org%20OR%20site%3Aiaphworldports.org%20OR%20site%3Aiala-aism.org%20OR%20site%3Acirm.org%20OR%20site%3Abimco.org%20OR%20site%3Aampp.org%20OR%20site%3Aiadc.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes InterManager, IMarEST, ICS, IAPH, IALA, CIRM, BIMCO, AMPP, and IADC. |
| 187 | 46 | Google News (EN-US) - PSEW, NORWEP, NedZero, Green Power Denmark, BWO & Ocean Energy Europe | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20energy%22%20OR%20%22ocean%20energy%22%20OR%20%22grid%22)%20(site%3Apsew.pl%20OR%20site%3Anorwep.com%20OR%20site%3Anedzero.nl%20OR%20site%3Afrance-renouvelables.fr%20OR%20site%3Afornybarnorge.no%20OR%20site%3Aassociazioneaero.it%20OR%20site%3Awindenergyireland.com%20OR%20site%3Apimew.pl%20OR%20site%3Agreenpowerdenmark.dk%20OR%20site%3Abwo-offshorewind.de%20OR%20site%3Aoceanenergy-europe.eu%20OR%20site%3Aoffshore-coalition.eu)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20energy%22%20OR%20%22ocean%20energy%22%20OR%20%22grid%22)%20(site%3Apsew.pl%20OR%20site%3Anorwep.com%20OR%20site%3Anedzero.nl%20OR%20site%3Afrance-renouvelables.fr%20OR%20site%3Afornybarnorge.no%20OR%20site%3Aassociazioneaero.it%20OR%20site%3Awindenergyireland.com%20OR%20site%3Apimew.pl%20OR%20site%3Agreenpowerdenmark.dk%20OR%20site%3Abwo-offshorewind.de%20OR%20site%3Aoceanenergy-europe.eu%20OR%20site%3Aoffshore-coalition.eu)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes PSEW, NORWEP, NedZero, France Renouvelables, Fornybar Norge, AERO, Wind Energy Ireland, PIMEW, Green Power Denmark, BWO, Ocean Energy Europe, and Offshore Coalition for Energy and Nature. |
| 188 | 47 | Google News (EN-US) - Eurelectric, Hydrogen Europe, VDMA, WAB, EU Energy & WavEC | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22green%20hydrogen%22%20OR%20%22power%20grid%22)%20(site%3Aoffshore-stiftung.de%20OR%20site%3Avdma.org%20OR%20site%3Awab.net%20OR%20site%3Aanev.org%20OR%20site%3Aelettricitafutura.it%20OR%20site%3Asuisse-eole.ch%20OR%20site%3Aigwindkraft.at%20OR%20site%3Aeletaen.gr%20OR%20site%3Aeurelectric.org%20OR%20site%3Ahydrogeneurope.eu%20OR%20site%3Aenergy.ec.europa.eu%20OR%20site%3Awavec.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22renewable%20energy%22%20OR%20%22green%20hydrogen%22%20OR%20%22power%20grid%22)%20(site%3Aoffshore-stiftung.de%20OR%20site%3Avdma.org%20OR%20site%3Awab.net%20OR%20site%3Aanev.org%20OR%20site%3Aelettricitafutura.it%20OR%20site%3Asuisse-eole.ch%20OR%20site%3Aigwindkraft.at%20OR%20site%3Aeletaen.gr%20OR%20site%3Aeurelectric.org%20OR%20site%3Ahydrogeneurope.eu%20OR%20site%3Aenergy.ec.europa.eu%20OR%20site%3Awavec.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes German Offshore Wind Foundation, VDMA, WAB, ANEV, Elettricità Futura, Suisse Eole, IG Windkraft, ELETAEN, Eurelectric, Hydrogen Europe, European Commission DG Energy, and WavEC Offshore Renewables. |
| 189 | 48 | Google News (EN-US) - Rope Robotics, Aerones, BladeBUG & ORE Catapult | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20blade%22%20OR%20%22blade%20repair%22%20OR%20%22O%26M%22%20OR%20%22robotics%22)%20(site%3Aroperobotics.com%20OR%20site%3Aaerones.com%20OR%20site%3Abladebug.com%20OR%20site%3Aore.catapult.org.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22wind%20blade%22%20OR%20%22blade%20repair%22%20OR%20%22O%26M%22%20OR%20%22robotics%22)%20(site%3Aroperobotics.com%20OR%20site%3Aaerones.com%20OR%20site%3Abladebug.com%20OR%20site%3Aore.catapult.org.uk)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Rope Robotics, Aerones, BladeBUG (.com), and ORE Catapult (Offshore Renewable Energy Catapult). |
| 190 | 49 | Google News (EN-US) - USGS, Fastmarkets, SMM, Lynas, MP Materials, BIS, USTR & WTO | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22critical%20minerals%22%20OR%20%22rare%20earths%22%20OR%20%22permanent%20magnets%22%20OR%20%22anti-dumping%22%20OR%20%22export%20control%22%20OR%20tariff)%20(site%3Ausgs.gov%20OR%20site%3Afastmarkets.com%20OR%20site%3Ametal.com%20OR%20site%3Alynasrareearths.com%20OR%20site%3Ampmaterials.com%20OR%20site%3Abis.gov%20OR%20site%3Austr.gov%20OR%20site%3Awto.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22critical%20minerals%22%20OR%20%22rare%20earths%22%20OR%20%22permanent%20magnets%22%20OR%20%22anti-dumping%22%20OR%20%22export%20control%22%20OR%20tariff)%20(site%3Ausgs.gov%20OR%20site%3Afastmarkets.com%20OR%20site%3Ametal.com%20OR%20site%3Alynasrareearths.com%20OR%20site%3Ampmaterials.com%20OR%20site%3Abis.gov%20OR%20site%3Austr.gov%20OR%20site%3Awto.org)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes USGS National Minerals Information Center, Fastmarkets, Shanghai Metals Market, Lynas Rare Earths, MP Materials, US BIS, USTR, and WTO. |

> **Subcategory Subtotal / 子分類小計 (Google 新聞搜尋查詢（國際）):** **49 links** *(Category running count / 分類累計: 190 / 222)*

### 19.4 Google News Search Queries — China / Google 新聞搜尋查詢（中國） (9 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 191 | 1 | Google News (EN-US) - China Offshore Wind | [https://news.google.com/rss/search?q=China%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=China%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | English-language news on Chinese offshore wind, deep-water floating wind, and provincial auctions. |
| 192 | 2 | Google News (EN-US) - Yangjiang, Guangdong, Mingyang, Goldwind & SOEs | [https://news.google.com/rss/search?q=(Yangjiang%20OR%20Guangdong%20OR%20Jiangsu%20OR%20Fujian%20OR%20Hainan%20OR%20Shandong%20OR%20Mingyang%20OR%20Goldwind%20OR%20Envision%20OR%20%22Three%20Gorges%22%20OR%20CGN%20OR%20%22Shanghai%20Electric%22%20OR%20%22Dongfang%20Electric%22%20OR%20Sany%20OR%20CWEA)%20(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20wind)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(Yangjiang%20OR%20Guangdong%20OR%20Jiangsu%20OR%20Fujian%20OR%20Hainan%20OR%20Shandong%20OR%20Mingyang%20OR%20Goldwind%20OR%20Envision%20OR%20%22Three%20Gorges%22%20OR%20CGN%20OR%20%22Shanghai%20Electric%22%20OR%20%22Dongfang%20Electric%22%20OR%20Sany%20OR%20CWEA)%20(%22offshore%20wind%22%20OR%20%22wind%20turbine%22%20OR%20wind)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks Chinese coastal wind hubs, OEMs (Mingyang, Goldwind, Envision, Shanghai Electric, Dongfang Electric, Sany), SOEs (Three Gorges, CGN), and CWEA. |
| 193 | 3 | Google News (ZH-CN) - Core 海上风电 | [https://news.google.com/rss/search?q=%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans](https://news.google.com/rss/search?q=%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans) | Active Feed ✅ | Core Simplified Chinese offshore wind feed across mainland industry, provincial tender, and financial press. |
| 194 | 4 | Google News (ZH-CN) - Provinces, SOEs, OEMs & NEA | [https://news.google.com/rss/search?q=(%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5%20OR%20%E6%B7%B1%E8%BF%9C%E6%B5%B7%E9%A3%8E%E7%94%B5)%20(%E9%98%B3%E6%B1%9F%20OR%20%E5%B9%BF%E4%B8%9C%20OR%20%E6%B1%9F%E8%8B%8F%20OR%20%E7%A6%8F%E5%BB%BA%20OR%20%E5%B1%B1%E4%B8%9C%20OR%20%E6%B5%B7%E5%8D%97%20OR%20%E6%B5%99%E6%B1%9F%20OR%20%E5%B9%BF%E8%A5%BF%20OR%20%E8%BE%BD%E5%AE%81%20OR%20%E4%B8%89%E5%B3%A1%20OR%20%E4%B8%AD%E5%B9%BF%E6%A0%B8%20OR%20%E5%9B%BD%E5%AE%B6%E7%94%B5%E6%8A%95%20OR%20%E5%8D%8E%E8%83%BD%20OR%20%E9%BE%99%E6%BA%90%E7%94%B5%E5%8A%9B%20OR%20%E6%98%8E%E9%98%B3%E6%99%BA%E8%83%BD%20OR%20%E9%87%91%E9%A3%8E%E7%A7%91%E6%8A%80%20OR%20%E8%BF%9C%E6%99%AF%E8%83%BD%E6%BA%90%20OR%20%E4%B8%9C%E6%96%B9%E7%94%B5%E6%B0%94%20OR%20%E7%94%B5%E6%B0%94%E9%A3%8E%E7%94%B5%20OR%20%E4%B8%89%E4%B8%80%E9%87%8D%E8%83%BD%20OR%20%E5%9B%BD%E5%AE%B6%E8%83%BD%E6%BA%90%E5%B1%80)%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans](https://news.google.com/rss/search?q=(%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5%20OR%20%E6%B7%B1%E8%BF%9C%E6%B5%B7%E9%A3%8E%E7%94%B5)%20(%E9%98%B3%E6%B1%9F%20OR%20%E5%B9%BF%E4%B8%9C%20OR%20%E6%B1%9F%E8%8B%8F%20OR%20%E7%A6%8F%E5%BB%BA%20OR%20%E5%B1%B1%E4%B8%9C%20OR%20%E6%B5%B7%E5%8D%97%20OR%20%E6%B5%99%E6%B1%9F%20OR%20%E5%B9%BF%E8%A5%BF%20OR%20%E8%BE%BD%E5%AE%81%20OR%20%E4%B8%89%E5%B3%A1%20OR%20%E4%B8%AD%E5%B9%BF%E6%A0%B8%20OR%20%E5%9B%BD%E5%AE%B6%E7%94%B5%E6%8A%95%20OR%20%E5%8D%8E%E8%83%BD%20OR%20%E9%BE%99%E6%BA%90%E7%94%B5%E5%8A%9B%20OR%20%E6%98%8E%E9%98%B3%E6%99%BA%E8%83%BD%20OR%20%E9%87%91%E9%A3%8E%E7%A7%91%E6%8A%80%20OR%20%E8%BF%9C%E6%99%AF%E8%83%BD%E6%BA%90%20OR%20%E4%B8%9C%E6%96%B9%E7%94%B5%E6%B0%94%20OR%20%E7%94%B5%E6%B0%94%E9%A3%8E%E7%94%B5%20OR%20%E4%B8%89%E4%B8%80%E9%87%8D%E8%83%BD%20OR%20%E5%9B%BD%E5%AE%B6%E8%83%BD%E6%BA%90%E5%B1%80)%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans) | Active Feed ✅ | Tracks mainland deep-water/floating offshore wind, coastal provinces, state developers, Chinese turbine OEMs, and NEA. |
| 195 | 5 | Google News (ZH-CN) - China Trade Press, Finance & NEA | [https://news.google.com/rss/search?q=(%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5%20OR%20%E9%A3%8E%E7%94%B5)%20(site%3Acwea.org.cn%20OR%20site%3Abjx.com.cn%20OR%20site%3Acnenergynews.cn%20OR%20site%3Ain-en.com%20OR%20site%3Achinawindnews.com%20OR%20site%3Anea.gov.cn%20OR%20site%3Athepaper.cn%20OR%20site%3Ayicai.com%20OR%20site%3Acls.cn%20OR%20site%3Acaixin.com%20OR%20site%3Acs.com.cn%20OR%20site%3Astcn.com%20OR%20site%3Anews.cn)%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans](https://news.google.com/rss/search?q=(%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5%20OR%20%E9%A3%8E%E7%94%B5)%20(site%3Acwea.org.cn%20OR%20site%3Abjx.com.cn%20OR%20site%3Acnenergynews.cn%20OR%20site%3Ain-en.com%20OR%20site%3Achinawindnews.com%20OR%20site%3Anea.gov.cn%20OR%20site%3Athepaper.cn%20OR%20site%3Ayicai.com%20OR%20site%3Acls.cn%20OR%20site%3Acaixin.com%20OR%20site%3Acs.com.cn%20OR%20site%3Astcn.com%20OR%20site%3Anews.cn)%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans) | Active Feed ✅ | Indexes CWEA, Polaris Wind (北极星), China Energy News, In-En, China Wind News, NEA, The Paper, Yicai, Cailian Press, Caixin, CS.com.cn, STCN, and Xinhua. |
| 196 | 6 | Google News (ZH-CN) - China Power Market, Green Certs, UHV & Storage | [https://news.google.com/rss/search?q=(%E7%94%B5%E5%8A%9B%E5%B8%82%E5%9C%BA%20OR%20%E7%BB%BF%E7%94%B5%20OR%20%E7%BB%BF%E8%AF%81%20OR%20%E7%A2%B3%E5%B8%82%E5%9C%BA%20OR%20%E7%89%B9%E9%AB%98%E5%8E%8B%20OR%20%E6%96%B0%E5%9E%8B%E5%82%A8%E8%83%BD%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5)%20(%E5%9B%BD%E5%AE%B6%E8%83%BD%E6%BA%90%E5%B1%80%20OR%20%E5%9B%BD%E5%AE%B6%E7%94%B5%E7%BD%91%20OR%20%E5%8D%97%E6%96%B9%E7%94%B5%E7%BD%91%20OR%20%E4%B8%89%E5%B3%A1%20OR%20%E4%B8%AD%E5%B9%BF%E6%A0%B8%20OR%20%E5%9B%BD%E5%AE%B6%E7%94%B5%E6%8A%95%20OR%20%E5%8D%8E%E8%83%BD%20OR%20%E9%BE%99%E6%BA%90%E7%94%B5%E5%8A%9B)%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans](https://news.google.com/rss/search?q=(%E7%94%B5%E5%8A%9B%E5%B8%82%E5%9C%BA%20OR%20%E7%BB%BF%E7%94%B5%20OR%20%E7%BB%BF%E8%AF%81%20OR%20%E7%A2%B3%E5%B8%82%E5%9C%BA%20OR%20%E7%89%B9%E9%AB%98%E5%8E%8B%20OR%20%E6%96%B0%E5%9E%8B%E5%82%A8%E8%83%BD%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5)%20(%E5%9B%BD%E5%AE%B6%E8%83%BD%E6%BA%90%E5%B1%80%20OR%20%E5%9B%BD%E5%AE%B6%E7%94%B5%E7%BD%91%20OR%20%E5%8D%97%E6%96%B9%E7%94%B5%E7%BD%91%20OR%20%E4%B8%89%E5%B3%A1%20OR%20%E4%B8%AD%E5%B9%BF%E6%A0%B8%20OR%20%E5%9B%BD%E5%AE%B6%E7%94%B5%E6%8A%95%20OR%20%E5%8D%8E%E8%83%BD%20OR%20%E9%BE%99%E6%BA%90%E7%94%B5%E5%8A%9B)%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans) | Active Feed ✅ | Tracks mainland power market reform, green certificates, national carbon market, UHV transmission, and energy storage. |
| 197 | 7 | Google News (ZH-TW) - 中國離岸風電動態 | [https://news.google.com/rss/search?q=(%E4%B8%AD%E5%9C%8B%20OR%20%E5%A4%A7%E9%99%B8)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E4%B8%8A%E9%A2%A8%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E4%B8%AD%E5%9C%8B%20OR%20%E5%A4%A7%E9%99%B8)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A2%A8%E9%9B%BB%20OR%20%E6%B5%B7%E4%B8%8A%E9%A2%A8%E9%9B%BB)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Traditional Chinese reporting on mainland China offshore and floating wind capacity and OEM developments. |
| 198 | 8 | Google News (EN/ZH) - China Offshore Wind OEM Corporate Portals | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5)%20(site%3Aenvision-group.com%20OR%20site%3Agoldwind.com%20OR%20site%3Amyse.com.cn%20OR%20site%3Asanyre.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5)%20(site%3Aenvision-group.com%20OR%20site%3Agoldwind.com%20OR%20site%3Amyse.com.cn%20OR%20site%3Asanyre.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes official Envision Energy, Goldwind, Mingyang Smart Energy (MYSE), and SANY Renewable Energy portals. |
| 199 | 9 | Google News (EN/ZH) - 亞洲維運廠商 (China WTG/O&M, SOEs & Marine EPC) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22O%26M%22%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5%20OR%20%E9%A3%8E%E7%94%B5)%20(site%3Adongfang.com%20OR%20site%3Ashanghai-electric.com%20OR%20site%3Aclypg.com.cn%20OR%20site%3Actg.com.cn%20OR%20site%3Acnoocengineering.com%20OR%20site%3Acccc3rd.com%20OR%20site%3Apowerchina.cn%20OR%20site%3Acssc.net.cn%20OR%20site%3Acoscoshipping.com%20OR%20site%3Adhhi.com.cn%20OR%20site%3Acimc-raffles.com%20OR%20site%3Azpmc.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22O%26M%22%20OR%20%E6%B5%B7%E4%B8%8A%E9%A3%8E%E7%94%B5%20OR%20%E6%BC%82%E6%B5%AE%E5%BC%8F%E9%A3%8E%E7%94%B5%20OR%20%E9%A3%8E%E7%94%B5)%20(site%3Adongfang.com%20OR%20site%3Ashanghai-electric.com%20OR%20site%3Aclypg.com.cn%20OR%20site%3Actg.com.cn%20OR%20site%3Acnoocengineering.com%20OR%20site%3Acccc3rd.com%20OR%20site%3Apowerchina.cn%20OR%20site%3Acssc.net.cn%20OR%20site%3Acoscoshipping.com%20OR%20site%3Adhhi.com.cn%20OR%20site%3Acimc-raffles.com%20OR%20site%3Azpmc.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 China: Dongfang Electric, Shanghai Electric Wind, China Longyuan, Three Gorges, COOEC, CCCC Third Harbor, PowerChina, CSSC, COSCO Shipping Heavy Industry, DHHI, CIMC Raffles, and ZPMC. |

> **Subcategory Subtotal / 子分類小計 (Google 新聞搜尋查詢（中國）):** **9 links** *(Category running count / 分類累計: 199 / 222)*

### 19.5 Google News Search Queries — Japan / Google 新聞搜尋查詢（日本） (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 200 | 1 | Google News (EN-US) - Japan Offshore Wind | [https://news.google.com/rss/search?q=Japan%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=Japan%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | English-language news on Japanese offshore and floating wind markets. |
| 201 | 2 | Google News (EN-US) - METI, Rounds & Utilities | [https://news.google.com/rss/search?q=(Akita%20OR%20Noshiro%20OR%20Yurihonjo%20OR%20Choshi%20OR%20Ishikari%20OR%20Goto%20OR%20Murakami%20OR%20Saikai%20OR%20Oga%20OR%20Happo%20OR%20Enoshima%20OR%20METI%20OR%20JERA%20OR%20TEPCO%20OR%20Renova%20OR%20Marubeni%20OR%20Mitsubishi)%20%22offshore%20wind%22%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(Akita%20OR%20Noshiro%20OR%20Yurihonjo%20OR%20Choshi%20OR%20Ishikari%20OR%20Goto%20OR%20Murakami%20OR%20Saikai%20OR%20Oga%20OR%20Happo%20OR%20Enoshima%20OR%20METI%20OR%20JERA%20OR%20TEPCO%20OR%20Renova%20OR%20Marubeni%20OR%20Mitsubishi)%20%22offshore%20wind%22%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks Akita, Noshiro, Choshi, Ishikari, Goto, METI, JERA, TEPCO, Renova, Marubeni, and Mitsubishi. |
| 202 | 3 | Google News (EN-US) - Japan Press & Research | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Arenewable-ei.org%20OR%20site%3Ajapantimes.co.jp%20OR%20site%3Aasia.nikkei.com)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Arenewable-ei.org%20OR%20site%3Ajapantimes.co.jp%20OR%20site%3Aasia.nikkei.com)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Renewable Energy Institute, The Japan Times, and Nikkei Asia on Japanese offshore wind. |
| 203 | 4 | Google News (JA) - Core 洋上風力 | [https://news.google.com/rss/search?q=%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B&hl=ja&gl=JP&ceid=JP:ja](https://news.google.com/rss/search?q=%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B&hl=ja&gl=JP&ceid=JP:ja) | Active Feed ✅ | Core Japanese-language offshore wind feed across Nikkei, NHK, Denki Shimbun, and regional press. |
| 204 | 5 | Google News (JA) - METI Public Tenders & Consortia | [https://news.google.com/rss/search?q=(%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%E6%B5%AE%E4%BD%93%E5%BC%8F%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20FLOWRA)%20(%E7%B5%8C%E7%94%A3%E7%9C%81%20OR%20%E5%85%AC%E5%8B%9F%20OR%20%E5%86%8D%E5%85%AC%E5%8B%9F%20OR%20%E6%B5%B7%E5%9F%9F%E5%88%A9%E7%94%A8%E6%B3%95%E6%94%B9%E6%AD%A3%20OR%20%E3%82%BB%E3%83%B3%E3%83%88%E3%83%A9%E3%83%AB%E6%96%B9%E5%BC%8F%20OR%20%E7%A7%8B%E7%94%B0%20OR%20%E9%95%B7%E5%B4%8E%20OR%20%E5%8C%97%E6%B5%B7%E9%81%93%20OR%20%E5%8D%83%E8%91%89%20OR%20%E6%96%B0%E6%BD%9F%20OR%20%E9%9D%92%E6%A3%AE%20OR%20%E5%8C%97%E4%B9%9D%E5%B7%9E%20OR%20JERA%20OR%20%E6%9D%B1%E4%BA%AC%E9%9B%BB%E5%8A%9B%20OR%20%E4%B8%89%E8%8F%B1%E5%95%86%E4%BA%8B%20OR%20%E4%B8%B8%E7%B4%85%20OR%20%E4%BD%8F%E5%8F%8B%E5%95%86%E4%BA%8B%20OR%20%E3%83%AC%E3%83%8E%E3%83%90%20OR%20ENEOS)%20when%3A7d&hl=ja&gl=JP&ceid=JP:ja](https://news.google.com/rss/search?q=(%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%E6%B5%AE%E4%BD%93%E5%BC%8F%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20FLOWRA)%20(%E7%B5%8C%E7%94%A3%E7%9C%81%20OR%20%E5%85%AC%E5%8B%9F%20OR%20%E5%86%8D%E5%85%AC%E5%8B%9F%20OR%20%E6%B5%B7%E5%9F%9F%E5%88%A9%E7%94%A8%E6%B3%95%E6%94%B9%E6%AD%A3%20OR%20%E3%82%BB%E3%83%B3%E3%83%88%E3%83%A9%E3%83%AB%E6%96%B9%E5%BC%8F%20OR%20%E7%A7%8B%E7%94%B0%20OR%20%E9%95%B7%E5%B4%8E%20OR%20%E5%8C%97%E6%B5%B7%E9%81%93%20OR%20%E5%8D%83%E8%91%89%20OR%20%E6%96%B0%E6%BD%9F%20OR%20%E9%9D%92%E6%A3%AE%20OR%20%E5%8C%97%E4%B9%9D%E5%B7%9E%20OR%20JERA%20OR%20%E6%9D%B1%E4%BA%AC%E9%9B%BB%E5%8A%9B%20OR%20%E4%B8%89%E8%8F%B1%E5%95%86%E4%BA%8B%20OR%20%E4%B8%B8%E7%B4%85%20OR%20%E4%BD%8F%E5%8F%8B%E5%95%86%E4%BA%8B%20OR%20%E3%83%AC%E3%83%8E%E3%83%90%20OR%20ENEOS)%20when%3A7d&hl=ja&gl=JP&ceid=JP:ja) | Active Feed ✅ | Tracks Japanese floating wind, FLOWRA, METI promotion zones, re-auctions, EEZ law amendment, prefectural projects, and utilities. |
| 205 | 6 | Google News (JA) - Major JP Industry, JWPA & JWEA Outlets | [https://news.google.com/rss/search?q=(%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%E6%B5%AE%E4%BD%93%E5%BC%8F%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B)%20(site%3Anewswitch.jp%20OR%20site%3Anikkan.co.jp%20OR%20site%3Anikkei.com%20OR%20site%3Adenkishimbun.com%20OR%20site%3Akankyo-business.jp%20OR%20site%3Axtech.nikkei.com%20OR%20site%3Ajwpa.jp%20OR%20site%3Ajwea.or.jp%20OR%20site%3Anhk.or.jp)%20when%3A7d&hl=ja&gl=JP&ceid=JP:ja](https://news.google.com/rss/search?q=(%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B%20OR%20%E6%B5%AE%E4%BD%93%E5%BC%8F%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B)%20(site%3Anewswitch.jp%20OR%20site%3Anikkan.co.jp%20OR%20site%3Anikkei.com%20OR%20site%3Adenkishimbun.com%20OR%20site%3Akankyo-business.jp%20OR%20site%3Axtech.nikkei.com%20OR%20site%3Ajwpa.jp%20OR%20site%3Ajwea.or.jp%20OR%20site%3Anhk.or.jp)%20when%3A7d&hl=ja&gl=JP&ceid=JP:ja) | Active Feed ✅ | Indexes Newswitch, Nikkan Kogyo Shimbun, Nikkei, Denki Shimbun, Kankyo Business, Nikkei xTECH, JWPA, JWEA, and NHK. |
| 206 | 7 | Google News (EN/JA) - 亞洲維運廠商 (Japan O&M, BoP & WTG Services) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22O%26M%22%20OR%20%22CTV%22%20OR%20%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B)%20(site%3Aokaoge.co.jp%20OR%20site%3Ajwd.co.jp%20OR%20site%3Ahokutaku-co.jp%20OR%20site%3Ahorizon-om.com%20OR%20site%3Ajfe-eng.co.jp%20OR%20site%3Amarubeni.com%20OR%20site%3Anyk.com%20OR%20site%3Aeos-es.co.jp%20OR%20site%3Aakimoku.co.jp%20OR%20site%3Ahosaka.co.jp)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22O%26M%22%20OR%20%22CTV%22%20OR%20%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B)%20(site%3Aokaoge.co.jp%20OR%20site%3Ajwd.co.jp%20OR%20site%3Ahokutaku-co.jp%20OR%20site%3Ahorizon-om.com%20OR%20site%3Ajfe-eng.co.jp%20OR%20site%3Amarubeni.com%20OR%20site%3Anyk.com%20OR%20site%3Aeos-es.co.jp%20OR%20site%3Aakimoku.co.jp%20OR%20site%3Ahosaka.co.jp)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 Japan O&M Batch 1: Akita Maritime Service, AOWS, Hokutaku, Horizon Ocean Management, JFE Engineering, Marubeni, NYK/JOS, EOS, Akimoku Tekko, and Hosaka. |
| 207 | 8 | Google News (EN/JA) - 亞洲維運廠商 (Japan Developers, Vessels & Marine) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22O%26M%22%20OR%20%22marine%22%20OR%20%22salvage%22%20OR%20%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B)%20(site%3Aeneos-re.com%20OR%20site%3Atohoku-epco.co.jp%20OR%20site%3Amol.co.jp%20OR%20site%3Atokyokisen.co.jp%20OR%20site%3Afukadasalvage.co.jp%20OR%20site%3Anipponsalvage.co.jp%20OR%20site%3Apenta-ocean.co.jp%20OR%20site%3Ayorigami.co.jp%20OR%20site%3Anakabohtec.co.jp)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22O%26M%22%20OR%20%22marine%22%20OR%20%22salvage%22%20OR%20%E6%B4%8B%E4%B8%8A%E9%A2%A8%E5%8A%9B)%20(site%3Aeneos-re.com%20OR%20site%3Atohoku-epco.co.jp%20OR%20site%3Amol.co.jp%20OR%20site%3Atokyokisen.co.jp%20OR%20site%3Afukadasalvage.co.jp%20OR%20site%3Anipponsalvage.co.jp%20OR%20site%3Apenta-ocean.co.jp%20OR%20site%3Ayorigami.co.jp%20OR%20site%3Anakabohtec.co.jp)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 Japan Batch 2: ENEOS Renewable Energy, Tohoku Electric, MOL, Tokyo Kisen, Fukada Salvage, Nippon Salvage, Penta-Ocean, Yorigami Maritime, and Nakabohtec. |

> **Subcategory Subtotal / 子分類小計 (Google 新聞搜尋查詢（日本）):** **8 links** *(Category running count / 分類累計: 207 / 222)*

### 19.6 Google News Search Queries — Korea / Google 新聞搜尋查詢（韓國） (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 208 | 1 | Google News (EN-US) - Korea Offshore Wind | [https://news.google.com/rss/search?q=(%22South%20Korea%22%20OR%20Korea)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22South%20Korea%22%20OR%20Korea)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22%20OR%20%22wind%20power%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | English-language coverage of South Korean fixed-bottom and floating offshore wind. |
| 209 | 2 | Google News (EN-US) - Sinan, Ulsan, MOTIE & OEMs | [https://news.google.com/rss/search?q=(Sinan%20OR%20Shinan%20OR%20Anma%20OR%20Jeonnam%20OR%20Ulsan%20OR%20Boryeong%20OR%20Haeundae%20OR%20Bandibuli%20OR%20Firefly%20OR%20KEPCO%20OR%20Doosan%20OR%20Hanwha%20OR%20Equinor%20OR%20%22CS%20Wind%22%20OR%20MOTIE)%20(%22offshore%20wind%22%20OR%20wind)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(Sinan%20OR%20Shinan%20OR%20Anma%20OR%20Jeonnam%20OR%20Ulsan%20OR%20Boryeong%20OR%20Haeundae%20OR%20Bandibuli%20OR%20Firefly%20OR%20KEPCO%20OR%20Doosan%20OR%20Hanwha%20OR%20Equinor%20OR%20%22CS%20Wind%22%20OR%20MOTIE)%20(%22offshore%20wind%22%20OR%20wind)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks Sinan, Anma, Jeonnam, Ulsan Firefly/Bandibuli, KEPCO, Doosan, Hanwha, Equinor, CS Wind, and MOTIE. |
| 210 | 3 | Google News (EN-US) - Korea Business Press & KWEIA | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Abusinesskorea.co.kr%20OR%20site%3Akoreaherald.com%20OR%20site%3Akoreajoongangdaily.joins.com%20OR%20site%3Akedglobal.com%20OR%20site%3Akweia.or.kr)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22)%20(site%3Abusinesskorea.co.kr%20OR%20site%3Akoreaherald.com%20OR%20site%3Akoreajoongangdaily.joins.com%20OR%20site%3Akedglobal.com%20OR%20site%3Akweia.or.kr)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes Business Korea, The Korea Herald, Korea JoongAng Daily, KED Global, and KWEIA offshore wind coverage. |
| 211 | 4 | Google News (KO) - Core 해상풍력 | [https://news.google.com/rss/search?q=%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20when%3A7d&hl=ko&gl=KR&ceid=KR:ko](https://news.google.com/rss/search?q=%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20when%3A7d&hl=ko&gl=KR&ceid=KR:ko) | Active Feed ✅ | Core Korean-language offshore wind news across national and industry press. |
| 212 | 5 | Google News (KO) - Floating, OEMs & Tenders | [https://news.google.com/rss/search?q=(%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20OR%20%EB%B6%80%EC%9C%A0%EC%8B%9D)%20(%EC%8B%A0%EC%95%88%20OR%20%EC%95%88%EB%A7%88%20OR%20%EC%9A%B8%EC%82%B0%20OR%20%EC%A0%84%EB%82%A8%20OR%20%ED%83%9C%EC%95%88%20OR%20%EB%B3%B4%EB%A0%B9%20OR%20%EC%98%81%EA%B4%91%20OR%20%EC%B6%94%EC%9E%90%20OR%20%EC%A0%9C%EC%A3%BC%20OR%20%EB%82%99%EC%9B%94%20OR%20%ED%95%9C%EC%A0%84%20OR%20%EB%91%90%EC%82%B0%EC%97%90%EB%84%88%EB%B9%8C%EB%A6%AC%ED%8B%B0%20OR%20%ED%95%9C%ED%99%94%EC%98%A4%EC%85%98%20OR%20SK%EC%97%90%EC%BD%94%ED%94%8C%EB%9E%9C%ED%8A%B8%20OR%20SK%EC%9D%B4%ED%84%B0%EB%8B%89%EC%8A%A4%20OR%20SK%EC%98%A4%EC%85%98%ED%94%8C%EB%9E%9C%ED%8A%B8%20OR%20LS%EB%A7%88%EB%A6%B0%EC%86%94%EB%A3%A8%EC%85%98%20OR%20%EC%94%A8%EC%97%90%EC%8A%A4%EC%9C%88%EB%93%9C%20OR%20%EC%82%B0%EC%97%85%EB%B6%80%20OR%20%EA%B8%B0%ED%9B%84%EC%97%90%EB%84%88%EC%A7%80%ED%99%98%EA%B2%BD%EB%B6%80%20OR%20%EC%A4%91%EA%B8%B0%EA%B3%84%ED%9A%8D%20OR%20%EC%9E%85%EC%B0%B0)%20when%3A7d&hl=ko&gl=KR&ceid=KR:ko](https://news.google.com/rss/search?q=(%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20OR%20%EB%B6%80%EC%9C%A0%EC%8B%9D)%20(%EC%8B%A0%EC%95%88%20OR%20%EC%95%88%EB%A7%88%20OR%20%EC%9A%B8%EC%82%B0%20OR%20%EC%A0%84%EB%82%A8%20OR%20%ED%83%9C%EC%95%88%20OR%20%EB%B3%B4%EB%A0%B9%20OR%20%EC%98%81%EA%B4%91%20OR%20%EC%B6%94%EC%9E%90%20OR%20%EC%A0%9C%EC%A3%BC%20OR%20%EB%82%99%EC%9B%94%20OR%20%ED%95%9C%EC%A0%84%20OR%20%EB%91%90%EC%82%B0%EC%97%90%EB%84%88%EB%B9%8C%EB%A6%AC%ED%8B%B0%20OR%20%ED%95%9C%ED%99%94%EC%98%A4%EC%85%98%20OR%20SK%EC%97%90%EC%BD%94%ED%94%8C%EB%9E%9C%ED%8A%B8%20OR%20SK%EC%9D%B4%ED%84%B0%EB%8B%89%EC%8A%A4%20OR%20SK%EC%98%A4%EC%85%98%ED%94%8C%EB%9E%9C%ED%8A%B8%20OR%20LS%EB%A7%88%EB%A6%B0%EC%86%94%EB%A3%A8%EC%85%98%20OR%20%EC%94%A8%EC%97%90%EC%8A%A4%EC%9C%88%EB%93%9C%20OR%20%EC%82%B0%EC%97%85%EB%B6%80%20OR%20%EA%B8%B0%ED%9B%84%EC%97%90%EB%84%88%EC%A7%80%ED%99%98%EA%B2%BD%EB%B6%80%20OR%20%EC%A4%91%EA%B8%B0%EA%B3%84%ED%9A%8D%20OR%20%EC%9E%85%EC%B0%B0)%20when%3A7d&hl=ko&gl=KR&ceid=KR:ko) | Active Feed ✅ | Tracks Korean floating wind, regional hubs, 2035 medium-term roadmap (중기계획), Doosan Enerbility, Hanwha Ocean, SK, LS Marine, CS Wind, and MOTIE/MCEE auctions. |
| 213 | 6 | Google News (KO) - Major KR Dailies, Gov & Energy Press | [https://news.google.com/rss/search?q=(%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20OR%20%EB%B6%80%EC%9C%A0%EC%8B%9D)%20(site%3Amt.co.kr%20OR%20site%3Asegye.com%20OR%20site%3Asidae.com%20OR%20site%3Asisajournal-e.com%20OR%20site%3Anewstapa.org%20OR%20site%3Akorea.kr%20OR%20site%3Ayna.co.kr%20OR%20site%3Aetnews.com%20OR%20site%3Ahankyung.com%20OR%20site%3Amk.co.kr%20OR%20site%3Asedaily.com%20OR%20site%3Aekn.kr%20OR%20site%3Aenergydaily.co.kr%20OR%20site%3Akweia.or.kr)%20when%3A7d&hl=ko&gl=KR&ceid=KR:ko](https://news.google.com/rss/search?q=(%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5%20OR%20%EB%B6%80%EC%9C%A0%EC%8B%9D)%20(site%3Amt.co.kr%20OR%20site%3Asegye.com%20OR%20site%3Asidae.com%20OR%20site%3Asisajournal-e.com%20OR%20site%3Anewstapa.org%20OR%20site%3Akorea.kr%20OR%20site%3Ayna.co.kr%20OR%20site%3Aetnews.com%20OR%20site%3Ahankyung.com%20OR%20site%3Amk.co.kr%20OR%20site%3Asedaily.com%20OR%20site%3Aekn.kr%20OR%20site%3Aenergydaily.co.kr%20OR%20site%3Akweia.or.kr)%20when%3A7d&hl=ko&gl=KR&ceid=KR:ko) | Active Feed ✅ | Indexes Money Today, Segye, Sisa Journal-e, Newstapa, korea.kr, Yonhap, ETNews, Hankyung, Maeil Business, Seoul Economic Daily, EKN, Energy Daily, and KWEIA. |
| 214 | 7 | Google News (EN/KO) - 亞洲維運廠商 (Korea Foundations, Shipyards & EPC) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22substation%22%20OR%20%22O%26M%22%20OR%20%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5)%20(site%3Aactemium.com%20OR%20site%3Agsentech.co.kr%20OR%20site%3Askoceanplant.com%20OR%20site%3Adongkuksnc.co.kr%20OR%20site%3Ahsgsungdong.com%20OR%20site%3Adaewooenc.com%20OR%20site%3Agsenc.com%20OR%20site%3Ahanwhaocean.com%20OR%20site%3Aen.hdec.kr%20OR%20site%3Akolonglobal.com%20OR%20site%3Aposcoenc.com%20OR%20site%3Asamsungshi.com%20OR%20site%3Askecoplant.com%20OR%20site%3Akps.co.kr)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22substation%22%20OR%20%22O%26M%22%20OR%20%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5)%20(site%3Aactemium.com%20OR%20site%3Agsentech.co.kr%20OR%20site%3Askoceanplant.com%20OR%20site%3Adongkuksnc.co.kr%20OR%20site%3Ahsgsungdong.com%20OR%20site%3Adaewooenc.com%20OR%20site%3Agsenc.com%20OR%20site%3Ahanwhaocean.com%20OR%20site%3Aen.hdec.kr%20OR%20site%3Akolonglobal.com%20OR%20site%3Aposcoenc.com%20OR%20site%3Asamsungshi.com%20OR%20site%3Askecoplant.com%20OR%20site%3Akps.co.kr)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 Korea Batch 1: Actemium, GS Entec, SK Oceanplant, Dongkuk S&C, HSG Sungdong, Daewoo E&C, GS E&C, Hanwha Ocean, Hyundai E&C, Kolon Global, POSCO E&C, SHI, SK ecoplant, and KPS. |
| 215 | 8 | Google News (EN/KO) - 亞洲維運廠商 (Korea Cables, OEMs, Developers & O&M) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%20cable%22%20OR%20%22O%26M%22%20OR%20%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5)%20(site%3Ahyosungheavyindustries.com%20OR%20site%3Ailjinelectric.co.kr%20OR%20site%3Ataihan.com%20OR%20site%3Aciner.com.tr%20OR%20site%3Acip.com%20OR%20site%3Apacificoenergy.co.kr%20OR%20site%3Askinnovation.com%20OR%20site%3Aatwom.co.kr%20OR%20site%3Adoosanenerbility.com%20OR%20site%3Aunison.co.kr%20OR%20site%3Aklem.co.kr%20OR%20site%3Aowcltd.com%20OR%20site%3Awindetect.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20turbine%22%20OR%20%22subsea%20cable%22%20OR%20%22O%26M%22%20OR%20%ED%95%B4%EC%83%81%ED%92%8D%EB%A0%A5)%20(site%3Ahyosungheavyindustries.com%20OR%20site%3Ailjinelectric.co.kr%20OR%20site%3Ataihan.com%20OR%20site%3Aciner.com.tr%20OR%20site%3Acip.com%20OR%20site%3Apacificoenergy.co.kr%20OR%20site%3Askinnovation.com%20OR%20site%3Aatwom.co.kr%20OR%20site%3Adoosanenerbility.com%20OR%20site%3Aunison.co.kr%20OR%20site%3Aklem.co.kr%20OR%20site%3Aowcltd.com%20OR%20site%3Awindetect.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 Korea Batch 2: Hyosung, Iljin Electric, Taihan Cable, Ciner, CIP, Pacifico Energy Korea, SK Innovation E&S, AtwoM, Doosan Enerbility, Unison, KLEM, OWC, and Windetect. |

> **Subcategory Subtotal / 子分類小計 (Google 新聞搜尋查詢（韓國）):** **8 links** *(Category running count / 分類累計: 215 / 222)*

### 19.7 Google News Search Queries — Other APAC / Google 新聞搜尋查詢（亞太其他地區） (7 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 216 | 1 | Google News (EN-US) - Australia, Philippines, Vietnam & Singapore Wind | [https://news.google.com/rss/search?q=(Australia%20OR%20Gippsland%20OR%20Philippines%20OR%20%22GEA-5%22%20OR%20Vietnam%20OR%20Singapore)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(Australia%20OR%20Gippsland%20OR%20Philippines%20OR%20%22GEA-5%22%20OR%20Vietnam%20OR%20Singapore)%20(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22wind%20farm%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks offshore and floating wind auctions, leases, and projects across Australia (Gippsland), the Philippines (GEA-5), Vietnam, and Singapore. |
| 217 | 2 | Google News (EN-US) - APAC Cross-Border Imports, DPPA & Auctions | [https://news.google.com/rss/search?q=(Singapore%20(%22power%20import%22%20OR%20%22low-carbon%20imports%22%20OR%20%22Sun%20Cable%22%20OR%20%22ASEAN%20Power%20Grid%22%20OR%20EMA)%20OR%20Vietnam%20(DPPA%20OR%20%22corporate%20PPA%22%20OR%20EVN)%20OR%20Philippines%20(%22GEA-5%22%20OR%20%22offshore%20wind%22)%20OR%20Australia%20(%22Star%20of%20the%20South%22%20OR%20%22Gippsland%22%20OR%20%22offshore%20wind%22%20auction))%20when%3A7d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(Singapore%20(%22power%20import%22%20OR%20%22low-carbon%20imports%22%20OR%20%22Sun%20Cable%22%20OR%20%22ASEAN%20Power%20Grid%22%20OR%20EMA)%20OR%20Vietnam%20(DPPA%20OR%20%22corporate%20PPA%22%20OR%20EVN)%20OR%20Philippines%20(%22GEA-5%22%20OR%20%22offshore%20wind%22)%20OR%20Australia%20(%22Star%20of%20the%20South%22%20OR%20%22Gippsland%22%20OR%20%22offshore%20wind%22%20auction))%20when%3A7d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Tracks Singapore 6 GW low-carbon imports & Sun Cable, Vietnam DPPA, Philippines GEA-5, and Australian Star of the South / Gippsland rounds. |
| 218 | 3 | Google News (ZH-TW) - 亞太離岸風電與跨國輸電 | [https://news.google.com/rss/search?q=(%E6%BE%B3%E6%B4%B2%20OR%20%E8%8F%B2%E5%BE%8B%E8%B3%93%20OR%20%E8%B6%8A%E5%8D%97%20OR%20%E6%96%B0%E5%8A%A0%E5%9D%A1)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E8%B7%A8%E5%9C%8B%E8%BC%B8%E9%9B%BB%20OR%20%E9%9B%BB%E5%8A%9B%E9%80%B2%E5%8F%A3)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant](https://news.google.com/rss/search?q=(%E6%BE%B3%E6%B4%B2%20OR%20%E8%8F%B2%E5%BE%8B%E8%B3%93%20OR%20%E8%B6%8A%E5%8D%97%20OR%20%E6%96%B0%E5%8A%A0%E5%9D%A1)%20(%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB%20OR%20%E8%B7%A8%E5%9C%8B%E8%BC%B8%E9%9B%BB%20OR%20%E9%9B%BB%E5%8A%9B%E9%80%B2%E5%8F%A3)%20when%3A7d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant) | Active Feed ✅ | Tracks Traditional Chinese coverage of Australia, Philippines, Vietnam, and Singapore offshore wind and cross-border power imports. |
| 219 | 4 | Google News (EN-US) - Singapore, Australia & Vietnam Press and EPCs | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22power%20import%22%20OR%20%22Sun%20Cable%22%20OR%20DPPA%20OR%20%22GEA-5%22)%20(site%3Abusinesstimes.com.sg%20OR%20site%3Astraitstimes.com%20OR%20site%3Abusinessnewsaustralia.com%20OR%20site%3Avir.com.vn%20OR%20site%3Aptsc.com.vn%20OR%20site%3Asapuraenergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22power%20import%22%20OR%20%22Sun%20Cable%22%20OR%20DPPA%20OR%20%22GEA-5%22)%20(site%3Abusinesstimes.com.sg%20OR%20site%3Astraitstimes.com%20OR%20site%3Abusinessnewsaustralia.com%20OR%20site%3Avir.com.vn%20OR%20site%3Aptsc.com.vn%20OR%20site%3Asapuraenergy.com)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes The Business Times Singapore, The Straits Times, Business News Australia, Vietnam Investment Review, PTSC M&C, and Sapura Energy. |
| 220 | 5 | Google News (EN) - 亞洲維運廠商 (Australia & Singapore Survey, Vessels & O&M) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22survey%22%20OR%20%22O%26M%22)%20(site%3Aegssurvey.com.au%20OR%20site%3Aguardiangeomatics.com.au%20OR%20site%3Auteccorporation.com%20OR%20site%3Amuehlhan.com%20OR%20site%3Acyanrenewables.com%20OR%20site%3Apacificradiance.com%20OR%20site%3Aposh.com.sg%20OR%20site%3Asynergymarinegroup.com%20OR%20site%3Apsamarine.com%20OR%20site%3Afranklinoffshore.com%20OR%20site%3Adivetechoffshore.com%20OR%20site%3Amencast.com.sg)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22survey%22%20OR%20%22O%26M%22)%20(site%3Aegssurvey.com.au%20OR%20site%3Aguardiangeomatics.com.au%20OR%20site%3Auteccorporation.com%20OR%20site%3Amuehlhan.com%20OR%20site%3Acyanrenewables.com%20OR%20site%3Apacificradiance.com%20OR%20site%3Aposh.com.sg%20OR%20site%3Asynergymarinegroup.com%20OR%20site%3Apsamarine.com%20OR%20site%3Afranklinoffshore.com%20OR%20site%3Adivetechoffshore.com%20OR%20site%3Amencast.com.sg)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 APAC Batch 1: EGS Survey AU, Guardian Geomatics, UTEC Survey, Muehlhan Wind, Cyan Renewables, Pacific Radiance, POSH, Synergy Marine, PSA Marine, Franklin Offshore, Divetech, and Mencast. |
| 221 | 6 | Google News (EN) - 亞洲維運廠商 (Singapore & Vietnam Subsea, AUV & Developers) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22survey%22%20OR%20%22O%26M%22)%20(site%3Akimheng.com.sg%20OR%20site%3Ageonamics.com%20OR%20site%3Astr-subsea.com%20OR%20site%3Apageo.co.id%20OR%20site%3Asea-landtech.com%20OR%20site%3Abeex.sg%20OR%20site%3Asbss.com%20OR%20site%3Asubdimension.global%20OR%20site%3Awsoffshore.com%20OR%20site%3Asembcorp.com%20OR%20site%3Avietsov.com.vn%20OR%20site%3Aseahorse.com.vn)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22survey%22%20OR%20%22O%26M%22)%20(site%3Akimheng.com.sg%20OR%20site%3Ageonamics.com%20OR%20site%3Astr-subsea.com%20OR%20site%3Apageo.co.id%20OR%20site%3Asea-landtech.com%20OR%20site%3Abeex.sg%20OR%20site%3Asbss.com%20OR%20site%3Asubdimension.global%20OR%20site%3Awsoffshore.com%20OR%20site%3Asembcorp.com%20OR%20site%3Avietsov.com.vn%20OR%20site%3Aseahorse.com.vn)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 APAC Batch 2: Kim Heng (incl. Mazu Subsea), Geonamics, STR, Pageo, Sea & Land Tech, BeeX, SBSS, Subdimension, WS Offshore, Sembcorp, Vietsovpetro, and Seahorse Marine. |
| 222 | 7 | Google News (EN) - 亞洲維運廠商 (Malaysia, Thailand & Indonesia Marine/ROV) | [https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22subsea%22%20OR%20%22OSV%22)%20(site%3At7global.com.my%20OR%20site%3Adeleum.com%20OR%20site%3Aiconoffshore.com.my%20OR%20site%3Aclssubsea.com%20OR%20site%3Amermaid-group.com%20OR%20site%3Abeacon-offshore.com%20OR%20site%3Azea-quest.com%20OR%20site%3Avantrisenergy.com%20OR%20site%3Aatlantissubsea.com%20OR%20site%3Aseascapesubsea.co.id%20OR%20site%3Abskh.com.my)%20when%3A14d&hl=en-US&gl=US&ceid=US:en](https://news.google.com/rss/search?q=(%22offshore%20wind%22%20OR%20%22floating%20wind%22%20OR%20%22subsea%20cable%22%20OR%20%22ROV%22%20OR%20%22subsea%22%20OR%20%22OSV%22)%20(site%3At7global.com.my%20OR%20site%3Adeleum.com%20OR%20site%3Aiconoffshore.com.my%20OR%20site%3Aclssubsea.com%20OR%20site%3Amermaid-group.com%20OR%20site%3Abeacon-offshore.com%20OR%20site%3Azea-quest.com%20OR%20site%3Avantrisenergy.com%20OR%20site%3Aatlantissubsea.com%20OR%20site%3Aseascapesubsea.co.id%20OR%20site%3Abskh.com.my)%20when%3A14d&hl=en-US&gl=US&ceid=US:en) | Active Feed ✅ | Indexes 亞洲維運廠商 APAC Batch 3: T7 Global, Deleum, ICON Offshore, CLS Subsea, Mermaid Maritime, Beacon Offshore, Zeaquest, Vantris Energy, Atlantis Subsea, Seascape Subsea, and Bumi Subsea. |

> **Subcategory Subtotal / 子分類小計 (Google 新聞搜尋查詢（亞太其他地區）):** **7 links** *(Category running count / 分類累計: 222 / 222)*


## 20. Additional App-Monitored Regional & Intelligence Portals / 應用程式擴增區域與情報網站 — 24 links (24 unique URLs)

### 20.1 China Energy, Wind & Financial Portals / 中國能源、風電與財經媒體網站 (12 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 1 | 1 | National Energy Administration (国家能源局 NEA) | [https://www.nea.gov.cn/](https://www.nea.gov.cn/) | Indexed Portal 🔍 | China National Energy Administration five-year wind/renewable plans, green power policies, and provincial capacity notices (indexed via site:nea.gov.cn). |
| 2 | 2 | Polaris Wind Power Network (北极星风力发电网) | [https://wind.bjx.com.cn/](https://wind.bjx.com.cn/) | Indexed Portal 🔍 | Major Chinese wind industry trade portal covering offshore tenders, provincial allocations, and OEM bids (indexed via site:bjx.com.cn). |
| 3 | 3 | China Energy News (中国能源报) | [https://www.cnenergynews.cn/](https://www.cnenergynews.cn/) | Indexed Portal 🔍 | Official mainland energy industry newspaper covering offshore wind, UHV grid integration, and energy policy (indexed via site:cnenergynews.cn). |
| 4 | 4 | International Energy Network (国际能源网) | [https://www.in-en.com/](https://www.in-en.com/) | Indexed Portal 🔍 | Chinese renewable energy portal covering offshore wind construction, turbine contracts, and power markets (indexed via site:in-en.com). |
| 5 | 5 | China Wind News (每日风电) | [https://www.chinawindnews.com/](https://www.chinawindnews.com/) | Indexed Portal 🔍 | Dedicated Chinese wind news outlet covering offshore wind farms, turbine launches, and developer tenders (indexed via site:chinawindnews.com). |
| 6 | 6 | The Paper (澎湃新闻) | [https://www.thepaper.cn/](https://www.thepaper.cn/) | Indexed Portal 🔍 | Mainland news outlet covering energy transition, offshore wind projects, and provincial industrial policy (indexed via site:thepaper.cn). |
| 7 | 7 | Yicai (第一财经) | [https://www.yicai.com/](https://www.yicai.com/) | Indexed Portal 🔍 | Mainland financial daily covering offshore wind OEMs, power market reforms, and green finance (indexed via site:yicai.com). |
| 8 | 8 | Cailian Press (财联社) | [https://www.cls.cn/](https://www.cls.cn/) | Indexed Portal 🔍 | Real-time Chinese financial news wire covering listed wind OEMs, power grid investments, and tenders (indexed via site:cls.cn). |
| 9 | 9 | Caixin (财新) | [https://www.caixin.com/](https://www.caixin.com/) | Indexed Portal 🔍 | Chinese investigative business and policy reporting on power markets, carbon trading, and wind infrastructure (indexed via site:caixin.com). |
| 10 | 10 | China Securities Journal (中国证券报) | [https://www.cs.com.cn/](https://www.cs.com.cn/) | Indexed Portal 🔍 | Mainland securities newspaper covering listed wind turbine, cable, and utility announcements (indexed via site:cs.com.cn). |
| 11 | 11 | Securities Times (证券时报) | [https://www.stcn.com/](https://www.stcn.com/) | Indexed Portal 🔍 | Mainland financial outlet covering wind supply chain orders, exports, and renewable earnings (indexed via site:stcn.com). |
| 12 | 12 | Xinhuanet (新华网) | [https://www.news.cn/](https://www.news.cn/) | Indexed Portal 🔍 | National news wire covering China offshore wind commissioning milestones, UHV grids, and NEA announcements (indexed via site:news.cn). |

> **Subcategory Subtotal / 子分類小計 (中國能源、風電與財經媒體網站):** **12 links** *(Category running count / 分類累計: 12 / 24)*

### 20.2 Taiwan Financial & Technology Portals / 台灣財經與科技新聞網站 (4 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 13 | 1 | 中時新聞網 China Times / 旺得富 | [https://wantrich.chinatimes.com/](https://wantrich.chinatimes.com/) | Indexed Portal 🔍 | Taiwanese national daily and financial wire covering wind farm policy and supply chain news (indexed via site:chinatimes.com / wantrich.chinatimes.com). |
| 14 | 2 | Inside 硬塞的網路趨勢觀點 | [https://www.inside.com.tw/tag/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB](https://www.inside.com.tw/tag/%E9%9B%A2%E5%B2%B8%E9%A2%A8%E9%9B%BB) | Indexed Portal 🔍 | Dedicated Inside Taiwan offshore wind tag covering energy tech, AI/data-center power, and green electricity (indexed via site:inside.com.tw). |
| 15 | 3 | DIGITIMES | [https://www.digitimes.com/](https://www.digitimes.com/) | Indexed Portal 🔍 | English/Chinese tech supply-chain daily covering semiconductor RE100 green power demand and offshore CPPAs (indexed via site:digitimes.com). |
| 16 | 4 | CommonWealth Magazine (English) | [https://english.cw.com.tw/](https://english.cw.com.tw/) | Indexed Portal 🔍 | CommonWealth English edition covering Taiwan offshore wind bottlenecks, TSMC RE100, and energy transition (indexed via site:english.cw.com.tw). |

> **Subcategory Subtotal / 子分類小計 (台灣財經與科技新聞網站):** **4 links** *(Category running count / 分類累計: 16 / 24)*

### 20.3 Japan & International Intelligence Portals / 日本與國際能源、海事及法律情報網站 (8 links)

| # | Sub # | Source / 名稱 | Link / 網址 | Tracking / 系統狀態 | Notes / 備註 |
|---:|---:|---|---|---|---|
| 17 | 1 | Intellinews / bne | [https://www.intellinews.com/](https://www.intellinews.com/) | Indexed Portal 🔍 | Emerging Europe & Baltic Sea offshore wind infrastructure and project finance coverage (indexed via site:intellinews.com). |
| 18 | 2 | Enerdata Daily Energy News | [https://www.enerdata.net/publications/daily-energy-news/](https://www.enerdata.net/publications/daily-energy-news/) | Indexed Portal 🔍 | Daily energy intelligence on international capacity tenders, subsea interconnectors, and policy (indexed via site:enerdata.net). |
| 19 | 3 | Montel News | [https://www.montelnews.com/](https://www.montelnews.com/) | Indexed Portal 🔍 | European power market, North Sea grid, and offshore wind PPA/auction intelligence (indexed via site:montelnews.com). |
| 20 | 4 | Carbon Trust (Offshore Wind) | [https://www.carbontrust.com/our-work-and-impact/guides-reports-and-tools/financing-offshore-wind-in-taiwan](https://www.carbontrust.com/our-work-and-impact/guides-reports-and-tools/financing-offshore-wind-in-taiwan) | Indexed Portal 🔍 | Offshore Wind Accelerator, floating wind R&D, and Taiwan offshore wind financing guides (indexed via site:carbontrust.com). |
| 21 | 5 | Pinsent Masons Out-Law (Energy) | [https://www.pinsentmasons.com/out-law](https://www.pinsentmasons.com/out-law) | Indexed Portal 🔍 | Legal analysis of UK/EU CfD rounds, APAC offshore wind project finance, and regulatory reforms (indexed via site:pinsentmasons.com). |
| 22 | 6 | Current News | [https://www.current-news.co.uk/](https://www.current-news.co.uk/) | Indexed Portal 🔍 | UK clean power, grid connections, CfD allocation rounds, and offshore wind transmission (indexed via site:current-news.co.uk). |
| 23 | 7 | 日刊工業新聞 Newswitch | [https://newswitch.jp/](https://newswitch.jp/) | Indexed Portal 🔍 | Nikkan Kogyo Shimbun industrial portal covering Japanese turbine OEMs, shipyards, and supply chain (indexed via site:newswitch.jp). |
| 24 | 8 | Anatec | [https://www.anatec.com/](https://www.anatec.com/) | Indexed Portal 🔍 | Marine traffic, shipping risk assessment, and offshore wind maritime safety analytics (indexed via site:anatec.com). |

> **Subcategory Subtotal / 子分類小計 (日本與國際能源、海事及法律情報網站):** **8 links** *(Category running count / 分類累計: 24 / 24)*

