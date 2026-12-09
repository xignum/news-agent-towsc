import type {
  FeedSourceRow,
  SyncedWorkbookSnapshot,
  WorkbookCategoryTab,
  WorkbookKeywordRow,
} from './src/types.ts';
import {
  KEYWORD_TAB_TITLE,
  WORKBOOK_CATEGORY_SPECS,
  alignKeywordsToCategoryTabs,
  normalizeUrlForCompare,
  recalculateKeywordRowNumbers,
  recalculateSourceRowNumbers,
} from './src/shared/sheetsWorkbook.ts';
import { DEFAULT_WORKBOOK_CATEGORY_ROWS } from './serverWorkbookData.ts';
import {
  AMBIGUOUS_WIND_TERMS,
  DECOMMISSIONING_CIRCULARITY_TERMS,
  ENTITY_FEATURE_PATTERNS,
  ENERGY_MIX_POLICY_TERMS,
  ENVIRONMENT_ECOLOGY_TERMS,
  FISHERIES_DISPUTE_TERMS,
  NON_WIND_ENERGY_KEYWORDS,
  POWER_MARKET_GRID_TERMS,
  SAFETY_INCIDENT_TERMS,
  SECURITY_LEGAL_TRADE_TERMS,
  TAIWAN_ENERGY_SYSTEM_ENTITIES,
  TAIWAN_ENERGY_SYSTEM_KEYWORDS,
  WEATHER_NOISE,
  WIND_CONTEXT,
  WIND_STRONG,
} from './serverTextUtils.ts';
import {
  ALL_FEEDS,
  APAC_FEEDS,
  CHINA_FEEDS,
  GLOBAL_FEEDS,
  JAPAN_FEEDS,
  KOREA_FEEDS,
  TAIWAN_FEEDS,
} from './hubIngest.ts';

function formatRegexReadable(re: RegExp, maxItems = 45): string {
  const cleaned = re.source
    .replace(/\(\?:/g, '(')
    .replace(/\(\?<![^)]+\)/g, '')
    .replace(/\(\?![^)]+\)/g, '')
    .replace(/\\b/g, '')
    .replace(/\\s\+/g, ' ')
    .replace(/\\s\*/g, ' ')
    .replace(/\[\\s-\]\+/g, ' ')
    .replace(/\\s\?/g, ' ')
    .replace(/\.\{0,\d+\}/g, ' … ')
    .replace(/\\\//g, '/')
    .replace(/\\\./g, '.')
    .replace(/\?/g, '')
    .replace(/[()]/g, '');

  const parts = Array.from(
    new Set(
      cleaned
        .split('|')
        .map((p) => p.trim())
        .filter((p) => p.length > 0 && p.length <= 64)
    )
  );
  if (parts.length <= maxItems) {
    return parts.join(', ');
  }
  return `${parts.slice(0, maxItems).join(', ')} (+${parts.length - maxItems} more)`;
}

function buildSearchQueryKeywordRows(): WorkbookKeywordRow[] {
  const rows: WorkbookKeywordRow[] = [];
  const regionGroups: { label: string; urls: string[] }[] = [
    { label: 'Global', urls: GLOBAL_FEEDS },
    { label: 'Taiwan', urls: TAIWAN_FEEDS },
    { label: 'China', urls: CHINA_FEEDS },
    { label: 'Japan', urls: JAPAN_FEEDS },
    { label: 'Korea', urls: KOREA_FEEDS },
    { label: 'Other APAC', urls: APAC_FEEDS },
  ];

  const seenQueries = new Set<string>();
  for (const group of regionGroups) {
    let qCounter = 1;
    for (const feedUrl of group.urls) {
      if (!feedUrl.startsWith('https://news.google.com/rss/search?')) continue;
      try {
        const u = new URL(feedUrl);
        const q = (u.searchParams.get('q') || '').trim();
        const hl = u.searchParams.get('hl') || 'en-US';
        if (!q || seenQueries.has(`${hl}::${q}`)) continue;
        seenQueries.add(`${hl}::${q}`);
        const isSocial = /linkedin\.com|facebook\.com/i.test(q);
        const isSiteBundle = /\bsite:/i.test(q) && q.split(/\bsite:/i).length > 3;
        const kindLabel = isSocial
          ? 'Social Search Query'
          : isSiteBundle
            ? 'Site-Indexed Query Batch'
            : 'Topic Search Query';
        rows.push({
          index: 0,
          subIndex: 0,
          subcategory: `Search Queries · Google 新聞搜尋查詢 (${group.label})`,
          ruleName: `${group.label} ${kindLabel} #${qCounter++} (${hl})`,
          target: `Google News RSS · ${group.label}`,
          status: 'Active ✅',
          keywords: q,
        });
      } catch {
        // Ignore malformed URLs
      }
    }
  }
  return rows;
}

export function buildDefaultKeywordRows(): WorkbookKeywordRow[] {
  const rawRows: WorkbookKeywordRow[] = [
    // 1. Core Gates & Exclusion Filters
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Core Gates & Exclusions / 核心風電門檻與排除規則',
      ruleName: 'Strong Offshore Wind Gate',
      target: 'evaluateWindGate (WIND_STRONG)',
      status: 'Active ✅',
      keywords: formatRegexReadable(WIND_STRONG, 48),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Core Gates & Exclusions / 核心風電門檻與排除規則',
      ruleName: 'Ambiguous Wind Context Terms',
      target: 'evaluateWindGate (AMBIGUOUS_WIND_TERMS + WIND_CONTEXT)',
      status: 'Active ✅',
      keywords: formatRegexReadable(AMBIGUOUS_WIND_TERMS, 45),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Core Gates & Exclusions / 核心風電門檻與排除規則',
      ruleName: 'Wind Context Anchor Terms',
      target: 'WIND_CONTEXT',
      status: 'Active ✅',
      keywords: formatRegexReadable(WIND_CONTEXT, 30),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Core Gates & Exclusions / 核心風電門檻與排除規則',
      ruleName: 'Weather & Typhoon Noise Guard',
      target: 'WEATHER_NOISE (exclude pure storm alerts)',
      status: 'Active ✅',
      keywords: formatRegexReadable(WEATHER_NOISE, 20),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Core Gates & Exclusions / 核心風電門檻與排除規則',
      ruleName: 'Pure Onshore Exclusion',
      target: 'isOnshoreOnlyArticle (preserve offshore substation / landing)',
      status: 'Active ✅',
      keywords: 'onshore, 陸域風電, 陸上風電, 陸上風力, 陸上風車, 육상 풍력, 陆上风电 (excludes unless offshore/floating markers present)',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Core Gates & Exclusions / 核心風電門檻與排除規則',
      ruleName: 'Non-Wind Energy Scope Guard',
      target: 'NON_WIND_ENERGY_KEYWORDS',
      status: 'Active ✅',
      keywords: formatRegexReadable(NON_WIND_ENERGY_KEYWORDS, 45),
    },

    // 2. Topic Classification Tags (15 UI Tags)
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Government & Policy / 政府與政策',
      target: 'TopicTag: Government & Policy',
      status: 'Active ✅',
      keywords:
        '經濟部, 能源署, 產發署, 行政院, 環境部, 交通部, 海委會, 海保署, 標檢局, 國發會, 立法院, TOWIA, 中長期離岸風電, 鬆綁國產化, GWO, TIWTC, NKUST, MTIC, OPITO, IMCA, 政策, 法規, 電業法, 國產化, 躉購, 行政契約, 経産省, 再エネ海域利用法, NEDO, 산업부, 기후에너지환경부, MCEE, 특별법, moea, motie, meti, boem, crown estate, desnz, neso, nzia, local content, localization',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Wind Farm Update / 風場進度與維運',
      target: 'TopicTag: Wind Farm Update',
      status: 'Active ✅',
      keywords:
        '商轉, 完工, 併聯, 全數併網, 安裝, 吊裝, 運維, 維運, 開工, 動工, 離岸風場, 海龍, 渢妙, 大彰化, 彰芳, 西島, 中能, 允能, 雲林離岸, 海洋風電, 台電二期, 海盛, 又德, 海鼎, 海峽風場, 竹風, 玉山, 大肚, 蔚藍海, 海廣, 海碩, 環洋, IEC Class T, 耐颱, 順槳, 響灘, Hibikinada, 신안, 안마, 낙월, 추자, 해송, wind farm, commissioned, o&m, construction, milestone, dogger bank, hornsea',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Floating Wind / 浮動式風電',
      target: 'TopicTag: Floating Wind',
      status: 'Active ✅',
      keywords:
        '浮動式, 浮式風, 漂浮式, 深遠海, 浮動平台, 浮式風機, 浮動式示範, 2+1案, 半潛式, 張力腿, 動態海纜, 浮体式, FLOWRA, 부유식, floating wind, floating offshore wind, semi-submersible, spar, tlp, tension-leg, dynamic cable, mooring, BlueFloat, Principle Power, BW Ideol, Hexicon, Celtic Sea, Utsira Nord',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Supply Chain & Contracts / 供應鏈與合約',
      target: 'TopicTag: Supply Chain & Contracts',
      status: 'Active ✅',
      keywords:
        '公開資訊觀測站, MTIC, 重訊, 在手訂單, 統包, turnkey, 世紀鋼, 世紀風電, 永冠, 森崴, 富崴, 台船, CSBC, DEME, 興達海基, 上緯, 華新麗華, NKT, 大亞, 天力, 金豐, 東元, 中興電, 華城, 水下基礎, 套筒, 單樁, 管架式, 葉片, 風機, 變壓器, 海纜, 厚鋼板, 釹鐵硼, 永磁, 두산에너빌리티, 한화오션, 씨에스윈드, 세아윈드, SK오션플랜트, LS전선, foundation, turbine, monopile, jacket, blade, nacelle, array cable, Siemens Gamesa, Vestas, GE Vernova, Goldwind',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Tenders & Permitting / 招標選商與許可',
      target: 'TopicTag: Tenders & Permitting',
      status: 'Active ✅',
      keywords:
        '區塊開發, Round 3.1-3.5, 3之3, 容量分配結果, 2+1, 選商, 競標, 招標, 決標, 標案, 政府電子採購網, 開發權, 籌設許可, 電業執照, 環評, 環差, 行政契約, 優分析, 公募, 再公募, 評価方式, セントラル方式, JOGMEC, 입찰, 공공주도, 집적화단지, 계획입지, AR6, AR7, AR8, Clean Industry Bonus, GEA-5, strike price, auction, tender, bid, cfd, permitting, consent, BNetzA, IJmuiden Ver, Nederwiek, New York Bight',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Vessel & Maritime / 船舶海事與港埠',
      target: 'TopicTag: Vessel & Maritime',
      status: 'Active ✅',
      keywords:
        `航港局, 漁業署, 海巡署, 礙航公告, 航行安全, 海事工程, 東方風能, 嘉時航運, 台船環海, 翡翠輪, Green Jade, 台中港, 台北港, 興達港, 高雄港, 安平港, WTIV, SOV, CSOV, CTV, cable-lay, jack-up, walk-to-work, W2W, DP2, DP3, Cadeler, Seaway 7, Subsea 7, Jan De Nul, Boskalis, Van Oord, MOL, NYK, Penta-Ocean, ${formatRegexReadable(FISHERIES_DISPUTE_TERMS, 12)}`,
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Finance & CPPA / 專案融資與綠電交易',
      target: 'TopicTag: Finance & CPPA',
      status: 'Active ✅',
      keywords:
        '聯貸, 融資, 國家融資保證, 融保, 專案融資, 綠色金融, 綠電交易, 企業購電, CPPA, PPA, 購售電, 綠電轉供, 小額綠電, 台灣智慧電能, 台智電, TSEE, T-REC, 再生能源憑證, POXA, RE100, 24/7 CFE, SBTi, 併購, 股權出售, 壽險, 國泰人壽, Cathay Life, 合資, bankability, wheeling, divestment, farm-down, joint venture, M&A, DPPA',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Grid & Storage / 電網與儲能',
      target: 'TopicTag: Grid & Storage',
      status: 'Active ✅',
      keywords:
        '併網, 併聯點, 電網強韌, 變電站, 升降壓站, 海上升壓站, 輸電, 特高壓, 柔直, 南電北送, 儲能, E-dReg, dReg, sReg, 構網型儲能, grid-forming, synchronous condenser, STATCOM, offshore converter, 海上換流站, 微電網, 棄風, 限電, 電網壅塞, LDES, flow battery, substation, HVDC, BESS, curtailment, interconnection queue',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Project Risk & Exits / 專案風險與退場',
      target: 'TopicTag: Project Risk & Exits',
      status: 'Active ✅',
      keywords:
        '終止行政契約, 解約, 撤案, 退場, 棄標, 履約保證金, 沒收保證金, 違約, 下市, 工程延宕, 法電再生能源, EDF Power Solutions, 工程會爭議調解, 停損, 虧損擴大, contract termination, project exit, delay, performance bond, delist, stop-work, lease suspension, force majeure, undersubscribed',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Safety & Incidents / 工安與事故',
      target: 'TopicTag: Safety & Incidents',
      status: 'Active ✅',
      keywords: formatRegexReadable(SAFETY_INCIDENT_TERMS, 35),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Security, Legal & Trade / 資安法務與貿易',
      target: 'TopicTag: Security, Legal & Trade',
      status: 'Active ✅',
      keywords: formatRegexReadable(SECURITY_LEGAL_TRADE_TERMS, 45),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Decommissioning & Circularity / 除役與循環再生',
      target: 'TopicTag: Decommissioning & Circularity',
      status: 'Active ✅',
      keywords: formatRegexReadable(DECOMMISSIONING_CIRCULARITY_TERMS, 30),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Environment & Ecology / 環境與生態保育',
      target: 'TopicTag: Environment & Ecology',
      status: 'Active ✅',
      keywords: formatRegexReadable(ENVIRONMENT_ECOLOGY_TERMS, 35),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Power Market & Grid / 電力市場與系統',
      target: 'TopicTag: Power Market & Grid',
      status: 'Active ✅',
      keywords: formatRegexReadable(POWER_MARKET_GRID_TERMS, 45),
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Topic Classifier Tags / 15 大主題標籤分類規則',
      ruleName: 'Energy Mix & Policy / 能源配比與碳政策',
      target: 'TopicTag: Energy Mix & Policy',
      status: 'Active ✅',
      keywords: formatRegexReadable(ENERGY_MIX_POLICY_TERMS, 45),
    },

    // 3. Regional Energy System & Relevance Gates
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Regional Energy System Gates / 區域能源系統閘門規則',
      ruleName: 'Taiwan Energy System & Entities Gate',
      target: 'evaluateTaiwanEnergySystemGate (scope: energy_system)',
      status: 'Active ✅',
      keywords: `${formatRegexReadable(TAIWAN_ENERGY_SYSTEM_ENTITIES, 25)} | ${formatRegexReadable(TAIWAN_ENERGY_SYSTEM_KEYWORDS, 35)}`,
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Regional Energy System Gates / 區域能源系統閘門規則',
      ruleName: 'China Energy System & PRC Isolation Gate',
      target: 'evaluateChinaEnergySystemGate & scoreChinaRelevance',
      status: 'Active ✅',
      keywords:
        '全国碳市场, 碳市场, CCER, 绿电, 绿证, 电力市场, 特高压, 柔性直流, 新型储能, 新能源消纳, 双碳, 绿氢, 绿氨, 绿色甲醇, CCUS, 算力中心, 阳江, 广东, 江苏, 盐城, 如东, 福建, 海南, 山东, 明阳智能, 金风科技, 远景能源, 三峡集团, 中广核, 国家能源局',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Regional Energy System Gates / 區域能源系統閘門規則',
      ruleName: 'Japan Energy System Gate',
      target: 'evaluateJapanEnergySystemGate & scoreJapanRelevance',
      status: 'Active ✅',
      keywords:
        'GX-ETS, GXリーグ, GX推進法, 排出量取引, 水素基本戦略, アンモニア混焼, CCS回収, 長期脱炭素電源オークション, エネルギー基本計画, OCCTO, 系統増強, 連系線, 出力制御, 再エネ賦課金, 経産省, JOGMEC, NEDO, 秋田, 能代, 銚子, 石狩, 五島, 響灘, 東京電力, レノバ, 三菱商事, 丸紅, JERA',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Regional Energy System Gates / 區域能源系統閘門規則',
      ruleName: 'Korea Energy System Gate',
      target: 'evaluateKoreaEnergySystemGate & scoreKoreaRelevance',
      status: 'Active ✅',
      keywords:
        'K-ETS, 배출권거래제, 탄소국경조정제도, CHPS, 청정수소, 암모니아 혼소, 탄소포집, 전력수급기본계획, 전기본, KPX, 계통연계, 계통포화, 출력제어, SMR, 데이터센터 전력, MOTIE, MCEE, 산업부, 기후에너지환경부, 신안, 안마, 울산, 반딧불이, 추자, 낙월, 두산에너빌리티, 한화오션, 씨에스윈드, 세아윈드, LS전선',
    },
    {
      index: 0,
      subIndex: 0,
      subcategory: 'Regional Energy System Gates / 區域能源系統閘門規則',
      ruleName: 'Other APAC Energy System Gate',
      target: 'evaluateApacEnergySystemGate & scoreApacRelevance',
      status: 'Active ✅',
      keywords:
        'Sun Cable, ASEAN Power Grid, Australia Gippsland, Star of the South, Philippines GEA-5, Vietnam DPPA, Singapore 6 GW electricity imports, India MNRE, Indonesia, Malaysia',
    },

    // 4. Tracked Entities (from live ENTITY_FEATURE_PATTERNS)
    ...ENTITY_FEATURE_PATTERNS.map((ent) => ({
      index: 0,
      subIndex: 0,
      subcategory: 'Tracked Entities & Topics / 實體追蹤特徵關鍵字',
      ruleName: ent.label,
      target: ent.key,
      status: 'Active ✅',
      keywords: formatRegexReadable(ent.pattern, 35),
    })),

    // 5. Live Google News Search Queries (from ALL_FEEDS)
    ...buildSearchQueryKeywordRows(),
  ];

  return recalculateKeywordRowNumbers(rawRows);
}

export function buildDefaultWorkbookData(): SyncedWorkbookSnapshot {
  const categories: WorkbookCategoryTab[] = WORKBOOK_CATEGORY_SPECS.map((spec) => {
    const rawRows = DEFAULT_WORKBOOK_CATEGORY_ROWS[spec.catNum] || [];
    return {
      catNum: spec.catNum,
      tabTitle: spec.tabTitle,
      enTitle: spec.enTitle,
      zhTitle: spec.zhTitle,
      rows: recalculateSourceRowNumbers(rawRows),
    };
  });

  return {
    categories,
    keywords: alignKeywordsToCategoryTabs(buildDefaultKeywordRows(), categories, true),
    keywordTabTitle: KEYWORD_TAB_TITLE,
  };
}

function inferKindFromTrackingAndUrl(
  tracking: string,
  link: string,
  baseKindMap: Map<string, 'feed' | 'indexed_portal'>
): 'feed' | 'indexed_portal' {
  const norm = normalizeUrlForCompare(link);
  const baseKind = baseKindMap.get(norm);
  if (baseKind) return baseKind;
  if (/direct feed|active feed|active social feed|✅/i.test(tracking)) {
    return 'feed';
  }
  if (/news\.google\.com\/rss\/search\?/i.test(link)) {
    return 'feed';
  }
  return 'indexed_portal';
}

export function mergeWorkbookIntoCatalog(
  baseSources: FeedSourceRow[],
  workbook: SyncedWorkbookSnapshot,
  isCustomSynced: boolean
): FeedSourceRow[] {
  if (!isCustomSynced) {
    return baseSources;
  }

  const baseByUrl = new Map<string, FeedSourceRow>();
  const baseKindByUrl = new Map<string, 'feed' | 'indexed_portal'>();
  for (const s of baseSources) {
    const norm = normalizeUrlForCompare(s.links);
    if (norm) {
      baseByUrl.set(norm, s);
      baseKindByUrl.set(norm, s.kind);
    }
  }

  const deduped = new Map<string, FeedSourceRow>();
  for (const cat of workbook.categories) {
    for (const row of cat.rows) {
      const link = (row.link || '').trim();
      if (!link || !/^https?:\/\//i.test(link)) continue;
      const norm = normalizeUrlForCompare(link);
      if (!norm) continue;

      const kind = inferKindFromTrackingAndUrl(row.tracking, link, baseKindByUrl);
      const existingBase = baseByUrl.get(norm);
      const nextEntry: FeedSourceRow = {
        category: cat.tabTitle,
        website: row.source || existingBase?.website || link,
        links: link,
        description: row.notes || existingBase?.description || '',
        kind,
      };

      const prev = deduped.get(norm);
      if (!prev) {
        deduped.set(norm, nextEntry);
      } else if (prev.kind !== 'feed' && nextEntry.kind === 'feed') {
        deduped.set(norm, nextEntry);
      }
    }
  }

  return Array.from(deduped.values());
}

export function extractSyncedDirectFeedUrls(workbook: SyncedWorkbookSnapshot): string[] {
  const urls: string[] = [];
  const builtInFeedSet = new Set(ALL_FEEDS.map((u) => normalizeUrlForCompare(u)));

  for (const cat of workbook.categories) {
    for (const row of cat.rows) {
      const link = (row.link || '').trim();
      if (!link || !/^https?:\/\//i.test(link)) continue;
      const norm = normalizeUrlForCompare(link);
      const looksLikeFeed =
        /active feed|active social feed|direct feed|✅/i.test(row.tracking) ||
        /news\.google\.com\/rss\/search\?/i.test(link);
      if (looksLikeFeed && !builtInFeedSet.has(norm)) {
        urls.push(link);
      }
    }
  }

  return Array.from(new Set(urls));
}
