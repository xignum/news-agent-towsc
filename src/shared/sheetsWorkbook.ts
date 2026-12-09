import type {
  SyncedWorkbookSnapshot,
  WorkbookCategoryTab,
  WorkbookKeywordRow,
  WorkbookSourceRow,
} from '../types.ts';

export interface WorkbookCategorySpec {
  catNum: number;
  tabTitle: string;
  enTitle: string;
  zhTitle: string;
  part: 1 | 2;
}

export const SUMMARY_TAB_TITLE = '00. Summary · 分類總覽';
export const KEYWORD_TAB_TITLE = '21. Keywords & Rules · 關鍵字與篩選規則';

// All tab titles strictly avoid Google Sheets forbidden characters: / \ ? * : [ ]
export const WORKBOOK_CATEGORY_SPECS: readonly WorkbookCategorySpec[] = [
  {
    catNum: 1,
    tabTitle: '01. EU O&M · 歐洲運維廠商',
    enTitle: 'European O&M Contractors',
    zhTitle: '歐洲運維廠商',
    part: 1,
  },
  {
    catNum: 2,
    tabTitle: '02. Americas O&M · 美洲運維廠商',
    enTitle: 'Americas O&M Contractors',
    zhTitle: '美洲運維廠商',
    part: 1,
  },
  {
    catNum: 3,
    tabTitle: '03. APAC O&M · 亞洲維運廠商',
    enTitle: 'Asia-Pacific O&M Contractors',
    zhTitle: '亞洲維運廠商',
    part: 1,
  },
  {
    catNum: 4,
    tabTitle: '04. TW Media · 台灣媒體刊物',
    enTitle: 'Taiwan Media & Publications',
    zhTitle: '台灣媒體刊物',
    part: 1,
  },
  {
    catNum: 5,
    tabTitle: '05. TW Supply Chain · 台灣供應鏈',
    enTitle: 'Taiwan Supply Chain',
    zhTitle: '台灣供應鏈',
    part: 1,
  },
  {
    catNum: 6,
    tabTitle: '06. TW Gov & Think Tanks · 台灣協會政府智庫',
    enTitle: 'Taiwan Associations, Government & Think Tanks',
    zhTitle: '台灣協會政府智庫',
    part: 1,
  },
  {
    catNum: 7,
    tabTitle: '07. TW PPA-CPPA · 台灣綠電交易',
    enTitle: 'Taiwan PPA-CPPA & Green Power',
    zhTitle: '台灣 PPA-CPPA 綠電交易',
    part: 1,
  },
  {
    catNum: 8,
    tabTitle: '08. TW Wind Farms · 台灣風場開發商',
    enTitle: 'Taiwan Wind Farms, Developers & Shareholders',
    zhTitle: '台灣風場開發商與股東',
    part: 1,
  },
  {
    catNum: 9,
    tabTitle: '09. TW Tenders · 台灣標案採購',
    enTitle: 'Taiwan Tenders & Procurement',
    zhTitle: '台灣標案採購',
    part: 1,
  },
  {
    catNum: 10,
    tabTitle: '10. TW Grid · 台灣電網輸電',
    enTitle: 'Taiwan Power Grid & Transmission',
    zhTitle: '台灣電網輸電',
    part: 1,
  },
  {
    catNum: 11,
    tabTitle: '11. TW Storage · 台灣儲能調度',
    enTitle: 'Taiwan Energy Storage & Dispatch',
    zhTitle: '台灣儲能調度',
    part: 1,
  },
  {
    catNum: 12,
    tabTitle: '12. TW Project Finance · 台灣專案融資投資',
    enTitle: 'Taiwan Project Finance & Investment',
    zhTitle: '台灣專案融資投資',
    part: 1,
  },
  {
    catNum: 13,
    tabTitle: '13. Intl Media · 國際媒體',
    enTitle: 'International Media',
    zhTitle: '國際媒體',
    part: 1,
  },
  {
    catNum: 14,
    tabTitle: '14. Intl Associations · 國際協會',
    enTitle: 'International Associations & Research',
    zhTitle: '國際協會',
    part: 1,
  },
  {
    catNum: 15,
    tabTitle: '15. TW O&M · 台灣運維資產管理',
    enTitle: 'Taiwan O&M & Asset Management',
    zhTitle: '台灣運維資產管理',
    part: 1,
  },
  {
    catNum: 16,
    tabTitle: '16. TW Critical Materials · 台灣關鍵原料製造',
    enTitle: 'Taiwan Critical Materials & Manufacturing',
    zhTitle: '台灣關鍵原料製造',
    part: 1,
  },
  {
    catNum: 17,
    tabTitle: '17. TW Environment · 台灣環境漁業社會',
    enTitle: 'Taiwan Environment, Fisheries & Society',
    zhTitle: '台灣環境漁業社會',
    part: 1,
  },
  {
    catNum: 18,
    tabTitle: '18. Social Media · 社群媒體與企業專頁',
    enTitle: 'Social Media Profiles & Search Feeds',
    zhTitle: '社群媒體與企業專頁',
    part: 2,
  },
  {
    catNum: 19,
    tabTitle: '19. Active RSS & Search · 即時 RSS 與搜尋',
    enTitle: 'Active RSS Endpoints & Google News Search Queries',
    zhTitle: '即時 RSS 端點與 Google 新聞搜尋查詢',
    part: 2,
  },
  {
    catNum: 20,
    tabTitle: '20. Regional Extensions · 區域擴增來源',
    enTitle: 'Additional App-Monitored Regional & Intelligence Portals',
    zhTitle: '應用程式擴增區域與情報網站',
    part: 2,
  },
] as const;

export const SUMMARY_SHEET_HEADERS = [
  '#',
  'Tab Name · 分頁名稱',
  'Category (EN)',
  '分類名稱（繁體中文）',
  'Subcategories · 子分類數',
  'Live Rows · 即時筆數',
  'Unique URLs · 獨立網址數',
] as const;

export const SOURCE_SHEET_HEADERS = [
  '#',
  'Sub #',
  'Subcategory / 子分類',
  'Source / 名稱',
  'Link / 網址',
  'Tracking / 系統狀態',
  'Notes / 備註',
] as const;

export const KEYWORD_SHEET_HEADERS = [
  '#',
  'Sub #',
  'Subcategory / 子分類',
  'Rule / 分類名稱',
  'Target / 對應標籤與模組',
  'Status / 啟用狀態',
  'Keywords & Queries / 關鍵字與規則',
] as const;

export function normalizeUrlForCompare(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const path = parsed.pathname.replace(/\/+$/, '');
    return `${host}${path}${parsed.search}`.toLowerCase();
  } catch {
    return trimmed.toLowerCase().replace(/\/+$/, '');
  }
}

export function escapeSheetFormulaTitle(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
}

export function countUniqueUrls(rows: Pick<WorkbookSourceRow, 'link'>[]): number {
  const set = new Set<string>();
  for (const r of rows) {
    const norm = normalizeUrlForCompare(r.link);
    if (norm) set.add(norm);
  }
  return set.size;
}

export function countDistinctSubcategories(
  rows: Pick<WorkbookSourceRow, 'subcategory'>[]
): number {
  const set = new Set<string>();
  for (const r of rows) {
    const s = (r.subcategory || '').trim();
    if (s) set.add(s);
  }
  return set.size;
}

export function recalculateSourceRowNumbers(rows: WorkbookSourceRow[]): WorkbookSourceRow[] {
  const subCounters = new Map<string, number>();
  return rows.map((row, idx) => {
    const subKey = (row.subcategory || 'General').trim();
    const nextSub = (subCounters.get(subKey) || 0) + 1;
    subCounters.set(subKey, nextSub);
    return {
      ...row,
      subcategory: subKey,
      index: idx + 1,
      subIndex: nextSub,
    };
  });
}

export function recalculateKeywordRowNumbers(rows: WorkbookKeywordRow[]): WorkbookKeywordRow[] {
  const subCounters = new Map<string, number>();
  return rows.map((row, idx) => {
    const subKey = (row.subcategory || 'General Rules').trim();
    const nextSub = (subCounters.get(subKey) || 0) + 1;
    subCounters.set(subKey, nextSub);
    return {
      ...row,
      subcategory: subKey,
      index: idx + 1,
      subIndex: nextSub,
    };
  });
}

export function computeGlobalUniqueUrlCount(workbook: SyncedWorkbookSnapshot): number {
  const set = new Set<string>();
  for (const cat of workbook.categories) {
    for (const row of cat.rows) {
      const norm = normalizeUrlForCompare(row.link);
      if (norm) set.add(norm);
    }
  }
  return set.size;
}

export function buildSummarySheetMatrix(
  workbook: SyncedWorkbookSnapshot,
  useSheetFormulas: boolean
): string[][] {
  const header = [...SUMMARY_SHEET_HEADERS];
  const rows: string[][] = [header];

  let totalSubcategories = 0;
  let totalRows = 0;

  for (const cat of workbook.categories) {
    const subCount = countDistinctSubcategories(cat.rows);
    const uniqueCount = countUniqueUrls(cat.rows);
    totalSubcategories += subCount;
    totalRows += cat.rows.length;

    const countCell = useSheetFormulas
      ? `=COUNTA(${escapeSheetFormulaTitle(cat.tabTitle)}!E2:E)`
      : String(cat.rows.length);

    rows.push([
      String(cat.catNum),
      cat.tabTitle,
      cat.enTitle,
      cat.zhTitle,
      String(subCount),
      countCell,
      String(uniqueCount),
    ]);
  }

  const kwTitle = workbook.keywordTabTitle || KEYWORD_TAB_TITLE;
  const maxCatNum = workbook.categories.reduce((mx, c) => Math.max(mx, c.catNum), 0);
  const kwPrefixNum = matchTabNumberPrefix(kwTitle);
  const kwDisplayNum =
    kwPrefixNum !== null && kwPrefixNum > maxCatNum ? kwPrefixNum : maxCatNum + 1;

  const kwSubCount = new Set(
    workbook.keywords.map((k) => k.subcategory.trim()).filter(Boolean)
  ).size;
  totalSubcategories += kwSubCount;
  totalRows += workbook.keywords.length;

  const kwCountCell = useSheetFormulas
    ? `=COUNTA(${escapeSheetFormulaTitle(kwTitle)}!D2:D)`
    : String(workbook.keywords.length);

  rows.push([
    String(kwDisplayNum),
    kwTitle,
    'Classification Keywords & Screening Rules',
    '關鍵字與篩選規則',
    String(kwSubCount),
    kwCountCell,
    String(workbook.keywords.length),
  ]);

  const lastDataRow = 1 + workbook.categories.length + 1;
  const globalUnique = computeGlobalUniqueUrlCount(workbook);
  const isDefault20 = workbook.categories.length === 20 && maxCatNum === 20 && kwDisplayNum === 21;
  const paddedMax = String(kwDisplayNum).padStart(2, '0');
  const paddedCatEnd = String(Math.max(1, maxCatNum)).padStart(2, '0');

  rows.push([
    'Total',
    isDefault20 ? 'All Workbook Tabs (01–21)' : `All Workbook Tabs (01–${paddedMax})`,
    isDefault20
      ? '01–20 Sources + 21 Keyword Rules'
      : `01–${paddedCatEnd} Sources + ${kwDisplayNum} Keyword Rules`,
    isDefault20
      ? '全工作簿合計（含來源分頁 01–20 與關鍵字規則 21）'
      : `全工作簿合計（含來源分頁 01–${paddedCatEnd} 與關鍵字規則 ${kwDisplayNum}）`,
    useSheetFormulas ? `=SUM(E2:E${lastDataRow})` : String(totalSubcategories),
    useSheetFormulas ? `=SUM(F2:F${lastDataRow})` : String(totalRows),
    `${globalUnique} unique source URLs`,
  ]);

  return rows;
}

export interface SheetTabPayload {
  tabTitle: string;
  values: string[][];
}

export function workbookToSheetPayloads(workbook: SyncedWorkbookSnapshot): SheetTabPayload[] {
  const payloads: SheetTabPayload[] = [
    {
      tabTitle: SUMMARY_TAB_TITLE,
      values: buildSummarySheetMatrix(workbook, true),
    },
  ];

  for (const cat of workbook.categories) {
    const normalizedRows = recalculateSourceRowNumbers(cat.rows);
    const values: string[][] = [
      [...SOURCE_SHEET_HEADERS],
      ...normalizedRows.map((r) => [
        String(r.index),
        String(r.subIndex),
        r.subcategory,
        r.source,
        r.link,
        r.tracking,
        r.notes,
      ]),
    ];
    payloads.push({
      tabTitle: cat.tabTitle,
      values,
    });
  }

  const normalizedKeywords = recalculateKeywordRowNumbers(workbook.keywords);
  payloads.push({
    tabTitle: workbook.keywordTabTitle || KEYWORD_TAB_TITLE,
    values: [
      [...KEYWORD_SHEET_HEADERS],
      ...normalizedKeywords.map((k) => [
        String(k.index),
        String(k.subIndex),
        k.subcategory,
        k.ruleName,
        k.target,
        k.status,
        k.keywords,
      ]),
    ],
  });

  return payloads;
}

function matchTabNumberPrefix(title: string): number | null {
  const m = title.trim().match(/^(\d{1,2})\s*[.\-:·\s]/);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isInteger(n) ? n : null;
}

function hasNonEmptySheetRow(matrix: string[][] | undefined): boolean {
  if (!matrix || matrix.length === 0) return false;
  return matrix.some((row) => Array.isArray(row) && row.some((cell) => String(cell || '').trim().length > 0));
}

export function isSummarySheetTab(title: string, matrix?: string[][]): boolean {
  const num = matchTabNumberPrefix(title);
  if (num === 0) return true;
  if (/^(?:00\s*[.\-:·\s]*)?(?:summary|分類總覽|總覽|overview)\b/i.test(title.trim())) {
    return true;
  }
  const row0 = matrix?.[0] || [];
  return (
    row0.some((c) => /tab name|分頁名稱/i.test(String(c || ''))) &&
    row0.some((c) => /live rows|即時筆數|unique urls|獨立網址數/i.test(String(c || '')))
  );
}

export function isMasterSourcesSheetTab(title: string): boolean {
  return /^(?:\d{1,2}\s*[.\-:·\s]*)?(?:master\s*sources?|all\s*sources|主來源總表|來源總表|總表)(?:\s*[·\-:(].*)?$/i.test(
    title.trim()
  );
}

export function isResultsSheetTab(title: string, matrix?: string[][]): boolean {
  if (
    /^(?:\d{1,2}\s*[.\-:·\s]*)?(?:results|news results|article results|新聞結果)(?=$|[\s(·\-:])/i.test(
      title.trim()
    )
  ) {
    return true;
  }
  const row0 = (matrix?.[0] || []).map((c) => String(c || '').trim().toLowerCase());
  return (
    row0.includes('title') &&
    row0.includes('published') &&
    row0.includes('topics') &&
    row0.includes('link')
  );
}

export function shouldIgnoreWorkbookSheetTab(title: string, matrix?: string[][]): boolean {
  return (
    isSummarySheetTab(title, matrix) ||
    isResultsSheetTab(title, matrix) ||
    isMasterSourcesSheetTab(title)
  );
}

function isKeywordSheetTab(title: string, matrix: string[][] | undefined): boolean {
  const num = matchTabNumberPrefix(title);
  if (num === 21 && /keyword|關鍵字|rule|篩選/i.test(title)) return true;
  if (/keywords?\s*(?:&|and)?\s*rules?|關鍵字與篩選規則|篩選規則/i.test(title)) return true;
  const row0 = matrix?.[0] || [];
  return (
    row0.some((c) => /keywords?\s*(?:&|and)?\s*queries?|關鍵字與規則/i.test(String(c || ''))) &&
    row0.some((c) => /\brule\b|規則|target/i.test(String(c || '')))
  );
}

export function extractBilingualTitlesFromTabName(tabTitle: string): {
  enTitle: string;
  zhTitle: string;
} {
  const exactSpec = WORKBOOK_CATEGORY_SPECS.find(
    (s) => s.tabTitle.toLowerCase() === tabTitle.trim().toLowerCase()
  );
  if (exactSpec) {
    return { enTitle: exactSpec.enTitle, zhTitle: exactSpec.zhTitle };
  }

  const stripped = tabTitle.trim().replace(/^\d{1,2}\s*[.\-:·\s]+/, '').trim() || tabTitle.trim();
  const splitParts = stripped
    .split(/\s*[·/|]\s*|\s+-\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (splitParts.length >= 2) {
    const zhPart = splitParts.find((p) => /[\u4e00-\u9fff]/.test(p));
    const nonZhPart = splitParts.find((p) => !/[\u4e00-\u9fff]/.test(p));
    return {
      enTitle: nonZhPart || splitParts[0],
      zhTitle: zhPart || splitParts[splitParts.length - 1],
    };
  }

  return {
    enTitle: stripped,
    zhTitle: stripped,
  };
}

function findHeaderColumnIndices(headerRow: string[]) {
  const normalized = headerRow.map((h) => String(h || '').trim().toLowerCase());
  const findCol = (patterns: RegExp[], fallback: number): number => {
    const idx = normalized.findIndex((col) => patterns.some((re) => re.test(col)));
    return idx >= 0 ? idx : fallback;
  };
  return {
    subIdxCol: findCol([/^sub\s*#?$/, /^子序號/], 1),
    subcatCol: findCol([/subcat|子分類|group|群組/], 2),
    sourceCol: findCol([/^(?:source|rule)\b|名稱|website/], 3),
    linkCol: findCol([/link|url|網址|target|目標|對應/], 4),
    trackingCol: findCol([/tracking|狀態|status|啟用/], 5),
    notesCol: findCol([/keyword|關鍵字|note|備註|desc/], 6),
  };
}

function parseSourceTabMatrix(rawMatrix: string[][] | undefined): WorkbookSourceRow[] {
  if (!rawMatrix || rawMatrix.length < 1) return [];
  const row0 = rawMatrix[0] || [];
  const looksLikeHeader = row0.some((cell) =>
    /source|名稱|link|網址|subcategory|子分類|website/i.test(String(cell || ''))
  );
  const cols = looksLikeHeader
    ? findHeaderColumnIndices(row0)
    : { subIdxCol: 1, subcatCol: 2, sourceCol: 3, linkCol: 4, trackingCol: 5, notesCol: 6 };
  const dataRows = looksLikeHeader ? rawMatrix.slice(1) : rawMatrix;

  const parsed: WorkbookSourceRow[] = [];
  for (const r of dataRows) {
    if (!r || r.every((c) => !String(c || '').trim())) continue;
    const isCompact =
      looksLikeHeader &&
      row0.length <= 4 &&
      row0.some((c) => /website|category/i.test(String(c || '')));

    let subcategory = '';
    let source = '';
    let link = '';
    let tracking = '';
    let notes = '';

    if (isCompact) {
      subcategory = String(r[0] || '').trim() || 'General';
      source = String(r[1] || '').trim();
      link = String(r[2] || '').trim();
      tracking = /news\.google\.com|\/feed|\/rss|\.xml/i.test(link)
        ? 'Active Feed ✅'
        : 'Indexed Portal 🔍';
      notes = String(r[3] || '').trim();
    } else if (row0.length === 0 && r.length <= 3) {
      // Bare URL or Name + URL sheet rows entered manually
      const c0 = String(r[0] || '').trim();
      const c1 = String(r[1] || '').trim();
      const c2 = String(r[2] || '').trim();
      if (/^https?:\/\//i.test(c0)) {
        link = c0;
        source = c1 || c0;
        notes = c2;
      } else {
        source = c0;
        link = c1;
        notes = c2;
      }
      subcategory = 'General';
      tracking = /news\.google\.com|\/feed|\/rss|\.xml/i.test(link)
        ? 'Active Feed ✅'
        : 'Indexed Portal 🔍';
    } else {
      subcategory = String(r[cols.subcatCol] || '').trim() || 'General';
      source = String(r[cols.sourceCol] || '').trim();
      link = String(r[cols.linkCol] || '').trim();
      tracking =
        String(r[cols.trackingCol] || '').trim() ||
        (/news\.google\.com|\/feed|\/rss|\.xml/i.test(link)
          ? 'Active Feed ✅'
          : 'Indexed Portal 🔍');
      notes = String(r[cols.notesCol] || '').trim();
    }

    if (/^total$/i.test(String(r[0] || '').trim()) || (!source && !link)) continue;

    parsed.push({
      index: parsed.length + 1,
      subIndex: parsed.length + 1,
      subcategory,
      source: source || link,
      link,
      tracking,
      notes,
    });
  }

  return recalculateSourceRowNumbers(parsed);
}

export function parseGoogleSheetTabsToWorkbook(
  tabValuesByTitle: Record<string, string[][]>,
  fallbackWorkbook: SyncedWorkbookSnapshot
): {
  workbook: SyncedWorkbookSnapshot;
  matchedTabs: string[];
} {
  const matchedTabs: string[] = [];
  const entries = Object.entries(tabValuesByTitle);

  let keywordRowsMatrix: string[][] | null = null;
  let parsedKeywordTabTitle = fallbackWorkbook.keywordTabTitle || KEYWORD_TAB_TITLE;
  const candidateCategoryTabs: { title: string; matrix: string[][] }[] = [];

  for (const [title, matrix] of entries) {
    if (shouldIgnoreWorkbookSheetTab(title, matrix)) {
      continue;
    }
    if (isKeywordSheetTab(title, matrix)) {
      keywordRowsMatrix = matrix;
      parsedKeywordTabTitle = title;
      matchedTabs.push(title);
      continue;
    }
    candidateCategoryTabs.push({ title, matrix });
  }

  // Drop empty default "Sheet1" placeholder if the user has other real category tabs
  const effectiveCategoryTabs =
    candidateCategoryTabs.length > 1
      ? candidateCategoryTabs.filter(
          (t) => !(/^sheet\d+$/i.test(t.title.trim()) && !hasNonEmptySheetRow(t.matrix))
        )
      : candidateCategoryTabs;

  // Determine whether all tabs carry unique explicit numeric prefixes (1..60); otherwise assign 1..N sequentially
  const rawPrefixes = effectiveCategoryTabs.map((t) => matchTabNumberPrefix(t.title));
  const allValidUniquePrefixes =
    rawPrefixes.length > 0 &&
    rawPrefixes.every((n): n is number => n !== null && n >= 1 && n <= 60) &&
    new Set(rawPrefixes).size === rawPrefixes.length;

  let nextCategories: WorkbookCategoryTab[];
  if (effectiveCategoryTabs.length > 0) {
    nextCategories = effectiveCategoryTabs.map((tab, idx) => {
      matchedTabs.push(tab.title);
      const catNum = allValidUniquePrefixes ? rawPrefixes[idx]! : idx + 1;
      const parsedRows = parseSourceTabMatrix(tab.matrix);
      const { enTitle, zhTitle } = extractBilingualTitlesFromTabName(tab.title);
      return {
        catNum,
        tabTitle: tab.title.trim(),
        enTitle,
        zhTitle,
        rows: parsedRows,
      };
    });
  } else {
    nextCategories = fallbackWorkbook.categories.filter(
      (c) => !shouldIgnoreWorkbookSheetTab(c.tabTitle)
    );
  }

  let nextKeywords: WorkbookKeywordRow[];
  if (keywordRowsMatrix && keywordRowsMatrix.length >= 1) {
    const row0 = keywordRowsMatrix[0] || [];
    const looksLikeHeader = row0.some((cell) =>
      /keyword|關鍵字|rule|規則|target|對應|subcategory|子分類/i.test(String(cell || ''))
    );
    const cols = looksLikeHeader
      ? findHeaderColumnIndices(row0)
      : { subIdxCol: 1, subcatCol: 2, sourceCol: 3, linkCol: 4, trackingCol: 5, notesCol: 6 };
    const dataRows = looksLikeHeader ? keywordRowsMatrix.slice(1) : keywordRowsMatrix;

    const parsedKw: WorkbookKeywordRow[] = [];
    for (const r of dataRows) {
      if (!r || r.every((c) => !String(c || '').trim())) continue;
      const subcategory = String(r[cols.subcatCol] || '').trim() || 'General Rules';
      const ruleName = String(r[cols.sourceCol] || '').trim();
      const target = String(r[cols.linkCol] || '').trim();
      const status = String(r[cols.trackingCol] || '').trim() || 'Active ✅';
      const keywords = String(r[cols.notesCol] || '').trim();
      if (!ruleName && !keywords) continue;
      parsedKw.push({
        index: parsedKw.length + 1,
        subIndex: parsedKw.length + 1,
        subcategory,
        ruleName: ruleName || target || 'Custom Rule',
        target,
        status,
        keywords,
      });
    }

    const activeCatSet = new Set(nextCategories.map((c) => c.tabTitle.trim().toLowerCase()));
    const matchedKeyCount = parsedKw.filter((k) =>
      activeCatSet.has(k.subcategory.trim().toLowerCase())
    ).length;
    const hasIgnoredGroupKey = parsedKw.some((k) => shouldIgnoreWorkbookSheetTab(k.subcategory));

    if (
      nextCategories.length > 0 &&
      parsedKw.length > 0 &&
      (matchedKeyCount / parsedKw.length < 0.15 || hasIgnoredGroupKey)
    ) {
      nextKeywords = alignKeywordsToCategoryTabs(
        parsedKw,
        nextCategories,
        matchedKeyCount / parsedKw.length < 0.15
      );
    } else {
      nextKeywords = recalculateKeywordRowNumbers(parsedKw);
    }
  } else {
    nextKeywords =
      nextCategories.length > 0
        ? alignKeywordsToCategoryTabs(fallbackWorkbook.keywords, nextCategories, false)
        : recalculateKeywordRowNumbers(fallbackWorkbook.keywords);
  }

  return {
    workbook: {
      categories: nextCategories,
      keywords: nextKeywords,
      keywordTabTitle: parsedKeywordTabTitle,
    },
    matchedTabs,
  };
}

export interface TabDiffDetail {
  tabTitle: string;
  catNum: number;
  added: number;
  removed: number;
  modified: number;
  addedLabels: string[];
  removedLabels: string[];
  modifiedLabels: string[];
}

export interface WorkbookDiffSummary {
  totalAdded: number;
  totalRemoved: number;
  totalModified: number;
  changedTabs: TabDiffDetail[];
}

function sourceRowSignature(r: WorkbookSourceRow): string {
  return `${r.subcategory.trim()}||${r.source.trim()}||${normalizeUrlForCompare(r.link)}||${r.tracking.trim()}||${r.notes.trim()}`;
}

function keywordRowSignature(k: WorkbookKeywordRow): string {
  return `${k.subcategory.trim()}||${k.ruleName.trim()}||${k.target.trim()}||${k.status.trim()}||${k.keywords.trim()}`;
}

export function diffWorkbooks(
  baseline: SyncedWorkbookSnapshot,
  incoming: SyncedWorkbookSnapshot
): WorkbookDiffSummary {
  const changedTabs: TabDiffDetail[] = [];
  let totalAdded = 0;
  let totalRemoved = 0;
  let totalModified = 0;

  const matchedBaselineCats = new Set<WorkbookCategoryTab>();

  // First pass: match incoming tabs by exact normalized tabTitle, then by catNum fallback
  const pairMap = new Map<WorkbookCategoryTab, WorkbookCategoryTab | undefined>();
  for (const nextCat of incoming.categories) {
    const exactTitleMatch = baseline.categories.find(
      (b) =>
        !matchedBaselineCats.has(b) &&
        b.tabTitle.trim().toLowerCase() === nextCat.tabTitle.trim().toLowerCase()
    );
    if (exactTitleMatch) {
      matchedBaselineCats.add(exactTitleMatch);
      pairMap.set(nextCat, exactTitleMatch);
    }
  }
  for (const nextCat of incoming.categories) {
    if (pairMap.has(nextCat)) continue;
    const catNumMatch = baseline.categories.find(
      (b) => !matchedBaselineCats.has(b) && b.catNum === nextCat.catNum
    );
    if (catNumMatch) {
      matchedBaselineCats.add(catNumMatch);
    }
    pairMap.set(nextCat, catNumMatch);
  }

  for (const nextCat of incoming.categories) {
    const baseCat = pairMap.get(nextCat);
    const baseRows = baseCat?.rows || [];
    const nextRows = nextCat.rows || [];

    const baseByKey = new Map<string, WorkbookSourceRow[]>();
    for (const r of baseRows) {
      const key = normalizeUrlForCompare(r.link) || `src:${r.source.trim().toLowerCase()}`;
      const list = baseByKey.get(key) || [];
      list.push(r);
      baseByKey.set(key, list);
    }

    const addedLabels: string[] = [];
    const removedLabels: string[] = [];
    const modifiedLabels: string[] = [];

    if (baseCat && baseCat.tabTitle.trim() !== nextCat.tabTitle.trim()) {
      modifiedLabels.push(`Tab renamed: "${baseCat.tabTitle}" → "${nextCat.tabTitle}"`);
    }

    for (const r of nextRows) {
      const key = normalizeUrlForCompare(r.link) || `src:${r.source.trim().toLowerCase()}`;
      const matchedList = baseByKey.get(key);
      if (!matchedList || matchedList.length === 0) {
        addedLabels.push(`${r.source} (${r.link || r.subcategory})`);
      } else {
        const sig = sourceRowSignature(r);
        const exactIdx = matchedList.findIndex((b) => sourceRowSignature(b) === sig);
        if (exactIdx >= 0) {
          matchedList.splice(exactIdx, 1);
        } else {
          matchedList.shift();
          modifiedLabels.push(`${r.source} [${r.subcategory}]`);
        }
      }
    }

    for (const remaining of baseByKey.values()) {
      for (const r of remaining) {
        removedLabels.push(`${r.source} (${r.link || r.subcategory})`);
      }
    }

    if (addedLabels.length > 0 || removedLabels.length > 0 || modifiedLabels.length > 0) {
      totalAdded += addedLabels.length;
      totalRemoved += removedLabels.length;
      totalModified += modifiedLabels.length;
      changedTabs.push({
        tabTitle: nextCat.tabTitle,
        catNum: nextCat.catNum,
        added: addedLabels.length,
        removed: removedLabels.length,
        modified: modifiedLabels.length,
        addedLabels,
        removedLabels,
        modifiedLabels,
      });
    }
  }

  // Report deleted tabs from baseline
  for (const leftoverCat of baseline.categories) {
    if (matchedBaselineCats.has(leftoverCat)) continue;
    const removedLabels = leftoverCat.rows.map((r) => `${r.source} (${r.link || r.subcategory})`);
    if (removedLabels.length > 0) {
      totalRemoved += removedLabels.length;
      changedTabs.push({
        tabTitle: `${leftoverCat.tabTitle} (Tab Removed)`,
        catNum: leftoverCat.catNum,
        added: 0,
        removed: removedLabels.length,
        modified: 0,
        addedLabels: [],
        removedLabels,
        modifiedLabels: [],
      });
    }
  }

  // Diff Tab 21 Keywords & Rules
  const baseKwMap = new Map<string, WorkbookKeywordRow>();
  for (const k of baseline.keywords) {
    baseKwMap.set(`${k.subcategory.trim().toLowerCase()}::${k.ruleName.trim().toLowerCase()}`, k);
  }
  const kwAdded: string[] = [];
  const kwRemoved: string[] = [];
  const kwModified: string[] = [];

  for (const k of incoming.keywords) {
    const key = `${k.subcategory.trim().toLowerCase()}::${k.ruleName.trim().toLowerCase()}`;
    const prev = baseKwMap.get(key);
    if (!prev) {
      kwAdded.push(`${k.ruleName} [${k.subcategory}]`);
    } else {
      baseKwMap.delete(key);
      if (keywordRowSignature(prev) !== keywordRowSignature(k)) {
        kwModified.push(`${k.ruleName} [${k.subcategory}]`);
      }
    }
  }
  for (const leftover of baseKwMap.values()) {
    kwRemoved.push(`${leftover.ruleName} [${leftover.subcategory}]`);
  }

  if (kwAdded.length > 0 || kwRemoved.length > 0 || kwModified.length > 0) {
    totalAdded += kwAdded.length;
    totalRemoved += kwRemoved.length;
    totalModified += kwModified.length;
    changedTabs.push({
      tabTitle: incoming.keywordTabTitle || KEYWORD_TAB_TITLE,
      catNum: incoming.categories.length + 1,
      added: kwAdded.length,
      removed: kwRemoved.length,
      modified: kwModified.length,
      addedLabels: kwAdded,
      removedLabels: kwRemoved,
      modifiedLabels: kwModified,
    });
  }

  return {
    totalAdded,
    totalRemoved,
    totalModified,
    changedTabs,
  };
}

export type CategorizeSheetMode = 'fill_unassigned' | 'recategorize_all';

export interface CategorizeBySheetTitlesResult {
  workbook: SyncedWorkbookSnapshot;
  matchedTabs: string[];
  assignedCount: number;
  keptExistingCount: number;
  keywordsCategorizedCount: number;
  perTabSummary: { tabTitle: string; existingCount: number; assignedCount: number; totalCount: number }[];
}

interface ConceptSignal {
  titlePattern: RegExp;
  positivePattern: RegExp;
  weight: number;
  negativePattern?: RegExp;
  negativePenalty?: number;
}

const SHEET_TITLE_CONCEPT_SIGNALS: ConceptSignal[] = [
  {
    titlePattern: /\b(?:eu|europe|european)\b|歐洲/i,
    positivePattern: /\b(?:europe|european|uk|norway|denmark|germany|netherlands|france|belgium|poland|scotland|ireland)\b|歐洲|英國|挪威|丹麥|德國|荷蘭|\.(?:uk|dk|no|de|nl|eu|fr|ie|pl)\b/i,
    weight: 28,
    negativePattern: /台灣|臺灣|\.tw\b|americas|美洲|美國|japan|日本|korea|韓國|china|中國/i,
    negativePenalty: 18,
  },
  {
    titlePattern: /\b(?:americas|north america|us|usa)\b|美洲|美國/i,
    positivePattern: /\b(?:americas|america|usa|us|boem|canada|brazil|atlantic|ny bight|california)\b|美洲|美國|加拿大|巴西/i,
    weight: 30,
    negativePattern: /台灣|臺灣|\.tw\b|歐洲|歐洲運維|japan|日本|korea|韓國/i,
    negativePenalty: 16,
  },
  {
    titlePattern: /\b(?:apac|asia|pacific|jp|japan|kr|korea|cn|china|vietnam|australia)\b|亞洲|亞太|日本|韓國|中國/i,
    positivePattern: /\b(?:apac|asia|asian|japan|korea|korean|china|australia|singapore|vietnam|malaysia|thailand|indonesia|india)\b|亞洲|亞太|日本|韓國|中國|澳洲|新加坡|越南|\.(?:jp|kr|cn|au|sg|vn|my|id)\b/i,
    weight: 28,
    negativePattern: /\beu o&m\b|歐洲運維|美洲運維/i,
    negativePenalty: 16,
  },
  {
    titlePattern: /\b(?:tw|taiwan)\b|台灣|臺灣/i,
    positivePattern: /\b(?:taiwan|taipei|taichung|changhua|kaohsiung|tw)\b|台灣|臺灣|台北|台中|彰化|高雄|經濟部|台電|台幣|\.tw\b/i,
    weight: 26,
    negativePattern: /\b(?:european o&m|americas o&m)\b|歐洲運維|美洲運維/i,
    negativePenalty: 14,
  },
  {
    titlePattern: /\b(?:intl|international|global|world)\b|國際|全球/i,
    positivePattern: /\b(?:global|international|world|irena|gwec|offshorewind\.biz|recharge|windpower|upstream|lloyds|bnef|woodmac|rystad|ember)\b|國際|全球/i,
    weight: 22,
  },
  {
    titlePattern: /\b(?:o&m|om|maintenance|operations?|asset management|asset)\b|運維|維運|資產管理/i,
    positivePattern: /\b(?:o&m|maintenance|operation|asset management|inspection|rov|auv|blade|scada|imr|ctv|sov|csov|service)\b|運維|維運|資產管理|檢測|葉片維修|水下|潛水/i,
    weight: 32,
  },
  {
    titlePattern: /\b(?:media|press|news|publications?|journal|magazine|outlet)\b|媒體|刊物|新聞|雜誌/i,
    positivePattern: /\b(?:media|news|press|journal|magazine|daily|times|post|reporter|rss|tv|radio|podcast|broadcast)\b|媒體|刊物|新聞|日報|時報|週刊|雜誌|雜誌社|電視/i,
    weight: 34,
  },
  {
    titlePattern: /\b(?:supply chain|suppliers?|manufacturing|manufacturers?|materials?|components?|oem)\b|供應鏈|製造|原料|關鍵原料|零組件/i,
    positivePattern: /\b(?:supply chain|supplier|manufacturing|manufacturer|steel|foundation|monopile|jacket|blade|turbine|cable|transformer|switchgear|nacelle|bearing|critical minerals?|rare earth|magnet|oem)\b|供應鏈|製造|原料|鋼構|水下基礎|海纜|變壓器|葉片|風機|鑄件|稀土|永磁/i,
    weight: 34,
    negativePattern: /(?:金融平台|銀行|保險|壽險|聯貸|\bbank\b|\bbanking\b|\binsurance\b)(?!.*(?:鋼構|製造|海纜|風機|turbine|steel))/i,
    negativePenalty: 48,
  },
  {
    titlePattern: /\b(?:gov|government|ministry|authorities|regulators?|policy|associations?|think tanks?|research|institutes?)\b|政府|部會|監理|政策|協會|公會|智庫|研究/i,
    positivePattern: /\b(?:gov|government|ministry|bureau|agency|regulator|authority|association|council|institute|think tank|research|university|academic)\b|\.gov\b|\.org\.tw\b|政府|經濟部|能源署|部會|局|會|協會|公會|智庫|研究院|研究|大學/i,
    weight: 34,
  },
  {
    titlePattern: /\b(?:ppa|cppa|green power|certificates?|t-?rec|re100|offtaker)\b|綠電|售電|購電|憑證/i,
    positivePattern: /\b(?:ppa|cppa|dppa|green power|t-?rec|re100|wheeling|offtaker|corporate|electricity trading|renewable certificate)\b|綠電|售電|購電|轉供|憑證|企業購電|再生能源/i,
    weight: 38,
  },
  {
    titlePattern: /\b(?:wind farms?|projects?|developers?|owners?|shareholders?)\b|風場|開發商|股東|業主/i,
    positivePattern: /\b(?:wind farm|developer|shareholder|sponsor|orsted|cip|synera|northland|vena|jera|rwe|edf|corio|totalenergies|skyborn)\b|風場|開發商|股東|業主|海龍|渢妙|大彰化|中能|允能|彰芳|西島/i,
    weight: 36,
  },
  {
    titlePattern: /\b(?:tenders?|procurement|auctions?|bidding|bids?|cfd|round)\b|標案|採購|招標|選商|競標/i,
    positivePattern: /\b(?:tender|procurement|auction|bid|bidding|pcc\.gov|orstedprocurement|cfd)\b|標案|採購|招標|決標|選商|競標/i,
    weight: 42,
  },
  {
    titlePattern: /\b(?:grid|transmission|power system|interconnection|hvdc|substation)\b|電網|輸電|變電/i,
    positivePattern: /\b(?:grid|transmission|hvdc|substation|interconnection|taipower|neso|entsoe|cigre|t&d)\b|電網|輸電|變電|升壓|併網|強韌/i,
    weight: 38,
  },
  {
    titlePattern: /\b(?:storage|bess|battery|batteries|dispatch|dreg)\b|儲能|調度|電池/i,
    positivePattern: /\b(?:storage|bess|battery|dispatch|dreg|sreg|e-dreg|microgrid|fluence|catl|sungrow|ldescouncil)\b|儲能|調度|電池|光儲|電力交易/i,
    weight: 40,
  },
  {
    titlePattern: /\b(?:finance|financing|banks?|banking|insurance|investment|capital|funds?|eca|legal)\b|融資|銀行|保險|壽險|投資|基金|法務/i,
    positivePattern: /\b(?:finance|financial|bank|banking|insurance|investor|investment|capital|fund|eca|export credit|loan|syndicat|bond|law|legal)\b|融資|金融平台|銀行|聯貸|保險|壽險|投資|金控|資本|信託|保證|法律/i,
    weight: 46,
    negativePattern: /\b(?:wind farm projects?|wind farms?)\b(?!.*(?:finance|bank|insurance|invest|fund|capital|融資|銀行|投資|保險))/i,
    negativePenalty: 28,
  },
  {
    titlePattern: /\b(?:environment|ecology|fisheries|society|ngo|wildlife|marine|eia)\b|環境|生態|漁業|社會|環評|保育|鯨豚|鳥/i,
    positivePattern: /\b(?:environment|ecology|biodiversity|fisheries|eia|wildlife|whale|dolphin|cetacean|bird|conservation|iucn|tethys|ices)\b|環境|生態|漁業|環評|保育|鯨豚|海保|野鳥|綠色和平|民間團體/i,
    weight: 40,
  },
  {
    titlePattern: /\b(?:vessel|vessels|maritime|marine|ship|shipping|ports?|subsea|cables?|hydrography)\b|船舶|海事|海運|港|水下|海纜|水文/i,
    positivePattern: /\b(?:vessel|maritime|marine|ship|shipping|port|wtiv|csov|sov|ctv|subsea|cable|hydrograph|boskalis|deme|jan de nul|van oord|cadeler|seaway|fugro|cdwe)\b|船舶|海事|航運|港|水下|海纜|工作船|佈纜|安裝船|水文/i,
    weight: 34,
  },
  {
    titlePattern: /\b(?:floating|deepwater)\b|浮動|漂浮|浮式/i,
    positivePattern: /\b(?:floating|semi-submersible|spar|tlp|flowra|bluefloat|bw ideol|principle power)\b|浮動|漂浮|浮式|深遠海/i,
    weight: 72,
  },
  {
    titlePattern: /\b(?:social|linkedin|facebook|community)\b|社群|專頁/i,
    positivePattern: /linkedin\.com|facebook\.com|active social feed|社群/i,
    weight: 48,
  },
  {
    titlePattern: /\b(?:rss|feeds?|endpoints?|google news|search quer)\b|即時|端點|搜尋|查詢/i,
    positivePattern: /active feed ✅|news\.google\.com\/rss\/search|\/feed\b|\/rss\b|\.xml\b/i,
    weight: 42,
  },
  {
    titlePattern: /\b(?:hydrogen|ammonia|ccus|ccs|ptx)\b|氫能|綠氫|氨|碳捕捉/i,
    positivePattern: /\b(?:hydrogen|ammonia|ccus|ccs|ptx|nelhydrogen|itm-power|airliquide|linde)\b|氫能|綠氫|氨|碳封存/i,
    weight: 42,
  },
  {
    titlePattern: /\b(?:solar|pv|photovoltaic)\b|太陽能|太陽光電|光電/i,
    positivePattern: /\b(?:solar|pv|photovoltaic|pv-magazine|pv-tech|motech|tsecpv|longi|trinasolar)\b|太陽能|太陽光電|光電|茂迪/i,
    weight: 42,
  },
  {
    titlePattern: /\b(?:other|misc|general|extensions?|regional)\b|其他|擴增|綜合/i,
    positivePattern: /.*/,
    weight: 6,
  },
];

function tokenizeBilingual(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/^\d{1,2}\s*[.\-:·\s]+/, '')
    .replace(/https?:\/\/(?:www\.)?/g, ' ');

  const latinTokens = cleaned
    .split(/[^a-z0-9&+]+/)
    .filter((t) => t.length >= 2 && !['the', 'and', 'for', 'with', 'from', 'http', 'https', 'com', 'org'].includes(t));

  const cjkRuns = cleaned.match(/[\u4e00-\u9fff]{2,}/g) || [];
  const cjkTokens: string[] = [];
  for (const run of cjkRuns) {
    cjkTokens.push(run);
    for (let i = 0; i <= run.length - 2; i++) {
      cjkTokens.push(run.slice(i, i + 2));
    }
  }

  return Array.from(new Set([...latinTokens, ...cjkTokens]));
}

interface CandidateSourceItem {
  row: WorkbookSourceRow;
  origTabTitle: string;
  origEnTitle: string;
  origZhTitle: string;
  normKey: string;
}

function scoreCandidateForTab(
  item: CandidateSourceItem,
  targetTab: WorkbookCategoryTab,
  targetTokens: string[],
  targetSeedTokenSet: Set<string>
): number {
  const { row, origTabTitle, origEnTitle, origZhTitle } = item;
  const rowOwnText = [row.source, row.link, row.subcategory, row.notes, row.tracking]
    .join(' ')
    .toLowerCase();
  const origMetaText = [origTabTitle, origEnTitle, origZhTitle].join(' ').toLowerCase();
  const candidateSearchText = `${rowOwnText} ${origMetaText}`;

  let score = 0;

  // 1. Exact or high similarity with original category title
  const origClean = origTabTitle.replace(/^\d{1,2}\s*[.\-:·\s]+/, '').trim().toLowerCase();
  const targetClean = targetTab.tabTitle.replace(/^\d{1,2}\s*[.\-:·\s]+/, '').trim().toLowerCase();
  if (origClean && targetClean && (origClean === targetClean || origTabTitle.toLowerCase() === targetTab.tabTitle.toLowerCase())) {
    score += 90;
  }

  // 2. Bilingual token overlap between sheet title and row metadata / original category
  for (const tok of targetTokens) {
    if (tok.length >= 3 && rowOwnText.includes(tok)) {
      score += 14;
    } else if (tok.length === 2 && /[\u4e00-\u9fff]{2}/.test(tok) && rowOwnText.includes(tok)) {
      score += 12;
    } else if (tok.length >= 2 && origMetaText.includes(tok)) {
      score += 5;
    }
  }

  // 3. Semantic bilingual concept rules (prioritize row's own metadata so multi-listed banks/entities aren't trapped in old buckets)
  for (const sig of SHEET_TITLE_CONCEPT_SIGNALS) {
    if (!sig.titlePattern.test(targetTab.tabTitle)) continue;
    const matchText = sig.weight >= 34 ? rowOwnText : candidateSearchText;
    if (sig.positivePattern.test(matchText)) {
      score += sig.weight;
    } else if (sig.weight >= 34 && sig.positivePattern.test(origMetaText)) {
      score += Math.round(sig.weight * 0.35);
    }
    if (sig.negativePattern && sig.negativePattern.test(candidateSearchText)) {
      score -= sig.negativePenalty ?? 12;
    }
  }

  // 4. Positive example-row learning from items the user already placed in this tab
  if (targetSeedTokenSet.size > 0) {
    const itemTokens = tokenizeBilingual(`${row.subcategory} ${row.notes} ${row.source}`);
    let overlapHits = 0;
    for (const t of itemTokens) {
      if (targetSeedTokenSet.has(t)) {
        overlapHits++;
      }
    }
    score += Math.min(28, overlapHits * 4);
  }

  return score;
}

const RSS_BOILERPLATE_TOKENS = new Set([
  'rss',
  'google',
  'news',
  'search',
  'query',
  'queries',
  'endpoint',
  'endpoints',
  'feed',
  'feeds',
  '新聞',
  '搜尋',
  '查詢',
  '即時',
  '端點',
]);

function matchKeywordRuleToSheetTab(
  kw: WorkbookKeywordRow,
  targetTabs: WorkbookCategoryTab[]
): WorkbookCategoryTab | null {
  const eligibleTabs = targetTabs.filter((t) => !shouldIgnoreWorkbookSheetTab(t.tabTitle));
  if (eligibleTabs.length === 0) return null;

  const ruleCoreText = `${kw.ruleName} ${kw.keywords}`.toLowerCase();
  const targetHint = `${kw.target}`.toLowerCase();
  const fullKwText = `${ruleCoreText} ${targetHint}`.toLowerCase();

  const isSocialQuery = /site:linkedin\.com|site:facebook\.com|\blinkedin\b|\bfacebook\b|社群/i.test(
    ruleCoreText
  );
  const isCoreGateRule =
    /evaluatewindgate|wind_context|weather_noise|onshoreonly|non_wind_energy/i.test(targetHint) ||
    /strong offshore wind gate|ambiguous wind context|weather & typhoon noise|pure onshore|non-wind energy scope/i.test(
      ruleCoreText
    );
  const isBroadCatchmentQuery =
    /\b(?:broad|core|catchment|general)\b|綜合|全域/i.test(kw.ruleName) &&
    !/linkedin|facebook|finance|融資|bank|銀行|cppa|綠電|supply|供應鏈|grid|電網|storage|儲能|tender|標案|float|浮動|vessel|船舶|ecology|白海豚/i.test(
      ruleCoreText
    );

  const isTaiwanFocused =
    /google news rss\s*·\s*taiwan|evaluatetaiwan/i.test(targetHint) ||
    /\b(?:taiwan|taipei|taichung|changhua|kaohsiung|taipower|moea|formosa|yunneng|hailong|fengmiao|dong_fang|cdwe|pkr|ports)\b|台灣|臺灣|台北|台中|彰化|高雄|台電|經濟部|能源署|海龍|渢妙|大彰化|允能|中能|彰芳|台船|世紀鋼|東方風能|嘉時航運/i.test(
      `${ruleCoreText} ${targetHint}`
    );
  const isNonTwApacFocused =
    /google news rss\s*·\s*(china|japan|korea|other apac)|evaluate(?:china|japan|korea|apac)|entity:(?:meti|motie|nea_china|tepco|renova|mitsubishi|marubeni|sumitomo|jera|kepco|doosan|hanwha|posco|cs_wind|ls_cable|sk_ocean|envision|mingyang|goldwind)/i.test(
      targetHint
    ) ||
    /\b(?:japan|korea|china|vietnam|australia|philippines|singapore|india|indonesia|malaysia|jogmec|motie|meti|gx-ets|k-ets)\b|日本|韓國|中國|越南|澳洲|菲律賓|新加坡|印度|印尼|洋上風力|해상풍력/i.test(
      ruleCoreText
    );
  const isEuFocused =
    /entity:crown_estate/i.test(targetHint) ||
    /\b(?:europe|european|north sea|uk|scotland|denmark|norway|germany|netherlands|windeurope|celtic sea|utsira|bnetza|desnz|ofgem|crown estate|ar6|ar7|dogger bank|hornsea|eu ets|eu cbam)\b|歐洲|英國|挪威|丹麥|德國|荷蘭/i.test(
      ruleCoreText
    );
  const isAmericasFocused =
    /entity:boem/i.test(targetHint) ||
    /\b(?:americas|north america|u\.s\.|usa|boem|new york bight|california|atlantic coast|brazil|canada)\b|美洲|美國|加拿大|巴西/i.test(
      ruleCoreText
    );

  const isRegionalEnergyGateRule = /evaluate(?:taiwan|china|japan|korea|apac)energysystemgate/i.test(
    targetHint
  );
  const isCriticalMaterialsRule =
    !/topictag:\s*supply chain/i.test(targetHint) &&
    /\b(?:critical minerals?|rare earths?|ndfeb|permanent magnets?|anti-dumping|countervailing|section 232|301|crma|feoc|wto|security,\s*legal|security_legal|carbon_pricing|carbon fee|cbam|emissions trading|thick steel plate)\b|關鍵礦物|稀土|重稀土|釹鐵硼|永磁|永久磁鐵|反傾銷|出口管制|關稅|世界貿易組織|碳費|碳稅|碳邊境|厚鋼板/i.test(
      fullKwText
    );
  const isSupplyChainOemRule =
    !isCriticalMaterialsRule &&
    (/topictag:\s*supply chain/i.test(targetHint) ||
      /\b(?:supply chain|suppliers?|localization|local content|monopile|jacket|blade|nacelle|turbine|transformer|vestas|siemens|ge vernova|goldwind|mingyang|century wind|yeong guan|hsinda|swancor|tien li|walsin|nkt|fortune electric|teco|chem|shinfox)\b|供應鏈|國產化|水下基礎|套筒|單樁|葉片|風機|變壓器|海纜|世紀鋼|世紀風電|永冠|興達海基|上緯|天力|華新麗華|華城|東元|中興電|森崴|富崴/i.test(
        fullKwText
      ));
  const isWindFarmDeveloperRule =
    !isCoreGateRule &&
    /\b(?:wind farm|developers?|hai long|fengmiao|greater changhua|formosa|yunneng|zhong neng|changfang|xidao|haisheng|haiding|youde|hai xia|chu[\s-]*feng|yushan|dadu|azure|huanyang|orsted|synera|cip|taiya|vena|northland|rwe|edf|corio|jera)\b|風場|開發商|業主|海龍|渢妙|大彰化|海洋風電|允能|中能|彰芳|西島|台電二期|海盛|海鼎|又德|海峽風場|竹風|玉山風場|大肚風場|蔚藍海|環洋|沃旭|風睿|台亞|韋能|北陸|科理歐|捷熱/i.test(
      fullKwText
    );
  const isFinanceRule =
    !/entity:(?:solar_pv|geothermal|ocean_energy)/i.test(targetHint) &&
    /\b(?:finance|financial|bank|bankability|lender|eca|insurance|insurer|m&a|divestment|farm-down|stake sale|cathay life|risk & exits|risk_exits|termination|performance bond)\b|融資|聯貸|國家融資保證|融保|銀行|保險|壽險|國泰人壽|併購|股權出售|退場|解約|違約|終止行政契約/i.test(
      fullKwText
    );
  const isPpaRule =
    !isRegionalEnergyGateRule &&
    /\b(?:cppa|ppa|dppa|tsee|t-rec|re100|24\/7 cfe|green power|wheeling)\b|綠電|購售電|企業購電|小額綠電|轉供|台灣智慧電能|台智電|憑證/i.test(
      fullKwText
    );
  const isTenderRule =
    /\b(?:tender|procurement|auction|bid|bidding|zonal dev|round 3|cfd|permitting|consent)\b|標案|採購|招標|決標|選商|競標|區塊開發|3之3|籌設許可|電業執照|優分析/i.test(
      fullKwText
    );
  const isGridRule =
    /\b(?:grid|transmission|interconnection|substation|hvdc|curtailment|cable_security|subsea cable sabotage|tsmc)\b|電網|輸電|併網|併聯點|變電站|升壓站|強韌電網|特高壓|柔直|棄風|限電|海纜安全|海纜斷裂|電價|用電成長|備轉容量|台電/i.test(
      fullKwText
    );
  const isStorageRule =
    /\b(?:storage|bess|dreg|sreg|battery|ldes|hydrogen|ammonia|ccus|ccs|ptx)\b|儲能|調度|表後儲能|表前儲能|構網型儲能|氫能|綠氫|綠氨|碳捕捉|碳封存/i.test(
      fullKwText
    );
  const isOmVesselWorkforceRule =
    /\b(?:o&m|maintenance|asset management|wind farm update|vessel|maritime|port|wtiv|csov|sov|ctv|cable-lay|jack-up|workforce|gwo|tiwtc|mtic|nkust|opito|safety|incident|typhoon|iec class t|circularity|decommission|blade recycling|dong_fang|pkr|cdwe|boskalis|deme|van oord|jan de nul|cadeler|seaway)\b|運維|維運|商轉|完工|併聯|吊裝|船舶|海事|工作船|港口|台中港|台北港|興達港|高雄港|東方風能|台船環海|嘉時航運|人才|風訓中心|工安|事故|葉片斷裂|耐颱|順槳|葉片回收|除役/i.test(
      fullKwText
    );
  const isEnvironmentRule =
    !/topictag:\s*(?:safety|vessel)/i.test(targetHint) &&
    /\b(?:ecology|environment|biodiversity|fisheries|fishermen|cetacean|whale|dolphin|bird|moenv|eia)\b|生態|環境|環評|白海豚|鯨豚|鳥類|候鳥|漁業|漁會|漁民|漁權|漁業補償|水下噪音|打樁噪音/i.test(
      fullKwText
    );
  const isMediaRule =
    /\b(?:media|press|journal|publication|offshorewind\.biz|recharge|windpower|upstream|splash247|gcaptain|udn|cna|digitimes|ctee)\b|媒體|刊物|經濟日報|工商時報|中央社|日報|新聞網/i.test(
      fullKwText
    );
  const isPolicyGovRule =
    /\b(?:government & policy|energy mix|moea|motie|meti|boem|crown estate|desnz|bnetza|policy|regulatory|law|gwec|windeurope|irena|iea)\b|政府|政策|法規|電業法|能源署|產發署|能源配比|非核家園|核電延役|協會|towia/i.test(
      fullKwText
    );
  const isFloatingRule = /\b(?:floating|semi-submersible|spar|tlp|flowra|bluefloat|bw ideol|principle power)\b|浮動|漂浮|浮式|深遠海/i.test(
    fullKwText
  );

  let bestTab = eligibleTabs[0];
  let bestScore = -Infinity;

  for (const tab of eligibleTabs) {
    let score = 0;
    const titleLower = tab.tabTitle.toLowerCase();
    const titleTokens = tokenizeBilingual(`${tab.tabTitle} ${tab.enTitle} ${tab.zhTitle}`).filter(
      (t) => !RSS_BOILERPLATE_TOKENS.has(t)
    );
    for (const tok of titleTokens) {
      if (tok.length >= 2 && ruleCoreText.includes(tok)) {
        score += 12;
      }
    }

    for (const sig of SHEET_TITLE_CONCEPT_SIGNALS) {
      if (!sig.titlePattern.test(tab.tabTitle)) continue;
      // Avoid handing RSS tab an automatic +42 solely from target='Google News RSS' unless it's a core gate or broad feed
      if (sig.titlePattern.test('19. Active RSS & Search')) {
        if (isCoreGateRule || isBroadCatchmentQuery) score += sig.weight;
        continue;
      }
      if (sig.positivePattern.test(ruleCoreText)) {
        score += sig.weight;
      }
      if (sig.negativePattern && sig.negativePattern.test(fullKwText)) {
        score -= sig.negativePenalty ?? 10;
      }
    }

    // Domain vertical alignment against arbitrary sheet titles
    if (isSocialQuery && /\bsocial\b|linkedin|facebook|社群/i.test(titleLower)) score += 75;
    if (isFloatingRule && /\bfloating\b|浮動|漂浮|浮式/i.test(titleLower)) score += 65;
    if (isCriticalMaterialsRule && /\bcritical materials?\b|關鍵原料|稀土|raw material/i.test(titleLower)) {
      score += 62;
    } else if (isSupplyChainOemRule && /\bsupply chain\b|供應鏈/i.test(titleLower)) {
      score += 56;
    }
    if (isWindFarmDeveloperRule && /\bwind farms?\b|developers?|風場|開發商/i.test(titleLower)) {
      score += 54;
    }
    if (isFinanceRule && /\bfinance\b|融資|銀行|投資|風險/i.test(titleLower)) score += 60;
    if (isPpaRule && /\bppa\b|cppa|綠電|購電/i.test(titleLower)) score += 62;
    if (isTenderRule && /\btender\b|procurement|標案|採購|招標/i.test(titleLower)) score += 58;
    if (isGridRule && /\bgrid\b|transmission|電網|輸電/i.test(titleLower)) score += 58;
    if (isStorageRule && /\bstorage\b|bess|儲能|調度/i.test(titleLower)) score += 60;
    if (isEnvironmentRule && /\benvironment\b|fisheries|環境|漁業|生態/i.test(titleLower)) score += 62;
    if (isOmVesselWorkforceRule && /\bo&m\b|maintenance|運維|維運|資產管理/i.test(titleLower)) {
      score += 54;
    }
    if (isMediaRule && /\bmedia\b|press|媒體|刊物/i.test(titleLower)) score += 50;
    if (isPolicyGovRule) {
      if ((isEuFocused || isAmericasFocused || isNonTwApacFocused) && /\bintl associations?\b|國際協會/i.test(titleLower)) {
        score += 58;
      } else if (/\b(?:gov|associations?|think tanks?)\b|政府|協會|智庫/i.test(titleLower)) {
        score += 50;
      }
    }
    if (isCoreGateRule && /\b(?:rss|active rss|search)\b|即時.*rss|搜尋/i.test(titleLower)) {
      score += 95;
    } else if (isBroadCatchmentQuery && /\b(?:rss|active rss|search)\b|即時.*rss|搜尋/i.test(titleLower)) {
      score += 52;
    }
    if (isRegionalEnergyGateRule && !isTaiwanFocused && /\b(?:regional|extensions?)\b|區域擴增/i.test(titleLower)) {
      score += 54;
    }

    // Geography routing modifiers
    if (isNonTwApacFocused) {
      if (/\b(?:apac|regional|extensions?)\b|亞洲|區域擴增/i.test(titleLower)) score += 36;
      if (/\btw\b|taiwan|台灣/i.test(titleLower)) score -= 24;
      if (/\b(?:eu|americas)\b|歐洲|美洲/i.test(titleLower)) score -= 18;
    } else if (isTaiwanFocused) {
      if (/\btw\b|taiwan|台灣/i.test(titleLower)) score += 28;
      if (/\b(?:eu|americas|apac)\b|歐洲|美洲|亞洲/i.test(titleLower)) score -= 22;
    } else if (isEuFocused) {
      if (/\b(?:eu|intl)\b|歐洲|國際/i.test(titleLower)) score += 32;
      if (/\b(?:tw|americas|apac)\b|台灣|美洲|亞洲/i.test(titleLower)) score -= 22;
    } else if (isAmericasFocused) {
      if (/\b(?:americas|intl)\b|美洲|國際/i.test(titleLower)) score += 32;
      if (/\b(?:tw|eu|apac)\b|台灣|歐洲|亞洲/i.test(titleLower)) score -= 22;
    } else if (/google news rss\s*·\s*global/i.test(targetHint)) {
      if (/\b(?:intl|rss|eu)\b|國際|即時/i.test(titleLower)) score += 16;
    }

    if (score > bestScore) {
      bestScore = score;
      bestTab = tab;
    }
  }

  return bestTab;
}

export function alignKeywordsToCategoryTabs(
  keywords: WorkbookKeywordRow[],
  categories: WorkbookCategoryTab[],
  forceRecategorize = false
): WorkbookKeywordRow[] {
  const eligibleTabs = categories.filter((c) => !shouldIgnoreWorkbookSheetTab(c.tabTitle));
  if (eligibleTabs.length === 0) {
    return recalculateKeywordRowNumbers(keywords);
  }

  const canonicalByLower = new Map<string, string>();
  for (const tab of eligibleTabs) {
    canonicalByLower.set(tab.tabTitle.trim().toLowerCase(), tab.tabTitle);
  }

  return recalculateKeywordRowNumbers(
    keywords.map((kw) => {
      if (!forceRecategorize) {
        const canonical = canonicalByLower.get(kw.subcategory.trim().toLowerCase());
        if (canonical) {
          return canonical === kw.subcategory ? kw : { ...kw, subcategory: canonical };
        }
      }
      const matchedTab = matchKeywordRuleToSheetTab(kw, eligibleTabs);
      return matchedTab ? { ...kw, subcategory: matchedTab.tabTitle } : kw;
    })
  );
}

export function categorizeWorkbookBySheetTitles(
  tabValuesByTitle: Record<string, string[][]>,
  masterWorkbook: SyncedWorkbookSnapshot,
  options: {
    mode?: CategorizeSheetMode;
    categorizeKeywords?: boolean;
  } = {}
): CategorizeBySheetTitlesResult {
  const mode: CategorizeSheetMode = options.mode || 'fill_unassigned';
  const categorizeKeywords = options.categorizeKeywords ?? true;

  const parsedSheet = parseGoogleSheetTabsToWorkbook(tabValuesByTitle, masterWorkbook);
  const sheetTabs = parsedSheet.workbook.categories;

  // Build example-row seed tokens per sheet tab before adding new rows
  const seedTokensByTab = new Map<WorkbookCategoryTab, Set<string>>();
  const titleTokensByTab = new Map<WorkbookCategoryTab, string[]>();
  for (const tab of sheetTabs) {
    titleTokensByTab.set(tab, tokenizeBilingual(`${tab.tabTitle} ${tab.enTitle} ${tab.zhTitle}`));
    const seedSet = new Set<string>();
    for (const row of tab.rows) {
      for (const t of tokenizeBilingual(`${row.subcategory} ${row.notes}`)) {
        seedSet.add(t);
      }
    }
    seedTokensByTab.set(tab, seedSet);
  }

  // Index existing rows already placed in user's sheet tabs
  const existingKeysOnSheet = new Set<string>();
  const sheetEditsByKey = new Map<string, WorkbookSourceRow>();
  for (const tab of sheetTabs) {
    for (const row of tab.rows) {
      const key = normalizeUrlForCompare(row.link) || `src:${row.source.trim().toLowerCase()}`;
      existingKeysOnSheet.add(key);
      if (!sheetEditsByKey.has(key)) {
        sheetEditsByKey.set(key, row);
      }
    }
  }

  // Deduplicate master workbook entries to assign cleanly
  const masterCandidatesMap = new Map<string, CandidateSourceItem>();
  for (const origCat of masterWorkbook.categories) {
    for (const row of origCat.rows) {
      const key = normalizeUrlForCompare(row.link) || `src:${row.source.trim().toLowerCase()}`;
      const existingCandidate = masterCandidatesMap.get(key);
      const editedSheetRow = sheetEditsByKey.get(key);
      const mergedRow: WorkbookSourceRow = editedSheetRow
        ? {
            ...row,
            source: editedSheetRow.source || row.source,
            notes: editedSheetRow.notes || row.notes,
            tracking: editedSheetRow.tracking || row.tracking,
            subcategory:
              editedSheetRow.subcategory && editedSheetRow.subcategory !== 'General'
                ? editedSheetRow.subcategory
                : row.subcategory,
          }
        : row;

      if (!existingCandidate) {
        masterCandidatesMap.set(key, {
          row: mergedRow,
          origTabTitle: origCat.tabTitle,
          origEnTitle: origCat.enTitle,
          origZhTitle: origCat.zhTitle,
          normKey: key,
        });
      } else {
        // Combine multi-category hints so classifier has full context
        masterCandidatesMap.set(key, {
          ...existingCandidate,
          origTabTitle: `${existingCandidate.origTabTitle} ${origCat.tabTitle}`,
          origEnTitle: `${existingCandidate.origEnTitle} ${origCat.enTitle}`,
          origZhTitle: `${existingCandidate.origZhTitle} ${origCat.zhTitle}`,
        });
      }
    }
  }

  // Include sheet-only custom rows in recategorize_all mode too
  if (mode === 'recategorize_all') {
    for (const tab of sheetTabs) {
      for (const row of tab.rows) {
        const key = normalizeUrlForCompare(row.link) || `src:${row.source.trim().toLowerCase()}`;
        if (!masterCandidatesMap.has(key)) {
          masterCandidatesMap.set(key, {
            row,
            origTabTitle: tab.tabTitle,
            origEnTitle: tab.enTitle,
            origZhTitle: tab.zhTitle,
            normKey: key,
          });
        }
      }
    }
  }

  const buckets = new Map<WorkbookCategoryTab, WorkbookSourceRow[]>();
  const existingCounts = new Map<WorkbookCategoryTab, number>();
  const assignedCounts = new Map<WorkbookCategoryTab, number>();

  for (const tab of sheetTabs) {
    const initialRows = mode === 'fill_unassigned' ? [...tab.rows] : [];
    buckets.set(tab, initialRows);
    existingCounts.set(tab, initialRows.length);
    assignedCounts.set(tab, 0);
  }

  let keptExistingCount = 0;
  if (mode === 'fill_unassigned') {
    for (const tab of sheetTabs) keptExistingCount += tab.rows.length;
  }

  let totalAssigned = 0;
  for (const candidate of masterCandidatesMap.values()) {
    if (mode === 'fill_unassigned' && existingKeysOnSheet.has(candidate.normKey)) {
      continue;
    }

    let bestTab = sheetTabs[0];
    let bestScore = -Infinity;
    for (const tab of sheetTabs) {
      const s = scoreCandidateForTab(
        candidate,
        tab,
        titleTokensByTab.get(tab) || [],
        seedTokensByTab.get(tab) || new Set()
      );
      if (s > bestScore) {
        bestScore = s;
        bestTab = tab;
      }
    }

    buckets.get(bestTab)!.push({
      ...candidate.row,
      subcategory:
        candidate.row.subcategory && candidate.row.subcategory !== 'General'
          ? candidate.row.subcategory
          : bestTab.zhTitle || bestTab.enTitle || 'General',
    });
    assignedCounts.set(bestTab, (assignedCounts.get(bestTab) || 0) + 1);
    totalAssigned++;
  }

  const categorizedTabs: WorkbookCategoryTab[] = sheetTabs.map((tab) => ({
    ...tab,
    rows: recalculateSourceRowNumbers(buckets.get(tab) || []),
  }));

  let nextKeywords = parsedSheet.workbook.keywords;
  let keywordsCategorizedCount = 0;
  if (categorizeKeywords && categorizedTabs.length > 0) {
    nextKeywords = alignKeywordsToCategoryTabs(
      parsedSheet.workbook.keywords,
      categorizedTabs,
      true
    );
    keywordsCategorizedCount = nextKeywords.length;
  }

  const perTabSummary = categorizedTabs.map((tab, idx) => ({
    tabTitle: tab.tabTitle,
    existingCount: existingCounts.get(sheetTabs[idx]) || 0,
    assignedCount: assignedCounts.get(sheetTabs[idx]) || 0,
    totalCount: tab.rows.length,
  }));

  return {
    workbook: {
      categories: categorizedTabs,
      keywords: nextKeywords,
      keywordTabTitle: parsedSheet.workbook.keywordTabTitle,
    },
    matchedTabs: parsedSheet.matchedTabs,
    assignedCount: totalAssigned,
    keptExistingCount,
    keywordsCategorizedCount,
    perTabSummary,
  };
}

function escapeMdCell(value: string): string {
  return String(value || '')
    .replace(/\r?\n/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
}

function formatMdLinkCell(rawUrl: string): string {
  const clean = escapeMdCell(rawUrl);
  if (!clean) return '—';
  if (/^https?:\/\//i.test(clean)) {
    return `[${clean}](${clean})`;
  }
  return clean;
}

function toGitHubAnchor(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function serializeSourcesMarkdown(
  workbook: SyncedWorkbookSnapshot,
  syncedAtIso?: string | null
): string {
  const lines: string[] = [];
  const totalUnique = computeGlobalUniqueUrlCount(workbook);
  const totalSourceRows = workbook.categories.reduce((acc, c) => acc + c.rows.length, 0);
  const part1Rows = workbook.categories
    .filter((c) => c.catNum <= 17)
    .reduce((acc, c) => acc + c.rows.length, 0);
  const part2Rows = totalSourceRows - part1Rows;
  const summaryRows = buildSummarySheetMatrix(workbook, false);
  const isDefault20Cats =
    workbook.categories.length === 20 &&
    workbook.categories.every((c, idx) => c.catNum === idx + 1);
  const catEndPad = String(Math.max(1, workbook.categories.length)).padStart(2, '0');
  const kwDisplayEndPad = String(
    Math.max(workbook.categories.length + 1, isDefault20Cats ? 21 : workbook.categories.length + 1)
  ).padStart(2, '0');

  lines.push('# Master Intelligence Sources & Keywords Workbook / 離岸風電情報來源與關鍵字總表');
  lines.push('');
  lines.push(
    `This GitHub directory uses the **exact same multi-tab layout, tab names (\`00\`–\`${kwDisplayEndPad}\`), row numbering, and 7-column structure** generated by the app's **Sheets Sync** workbook so manual Google Sheet edits sync cleanly back and forth.`
  );
  lines.push('');
  lines.push(
    isDefault20Cats
      ? `- **Workbook Structure / 工作簿結構:** \`00. Summary\` + **20 Source Category Tabs (\`01\`–\`20\`)** (${totalSourceRows} rows · **${totalUnique} unique URLs**) + **Tab \`21. Keywords & Rules\`** (${workbook.keywords.length} rules).`
      : `- **Workbook Structure / 工作簿結構:** \`00. Summary\` + **${workbook.categories.length} Source Category Tabs (\`01\`–\`${catEndPad}\`)** (${totalSourceRows} rows · **${totalUnique} unique URLs**) + **Tab \`${workbook.keywordTabTitle || KEYWORD_TAB_TITLE}\`** (${workbook.keywords.length} rules).`
  );
  if (syncedAtIso) {
    lines.push(`- **Last Sheet Sync / 最近工作表同步時間:** \`${syncedAtIso}\``);
  }
  lines.push(
    '- **Companion References / 相關參考文件:** [README.md](./README.md) · [KEYWORDS.md](./KEYWORDS.md) · [KEYWORDS_BY_CATEGORY.md](./KEYWORDS_BY_CATEGORY.md)'
  );
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`## ${SUMMARY_TAB_TITLE}`);
  lines.push('');
  lines.push(`| ${SUMMARY_SHEET_HEADERS.join(' | ')} |`);
  lines.push('|---:|---|---|---|---:|---:|---:|');

  for (let i = 1; i < summaryRows.length; i++) {
    const r = summaryRows[i];
    const [numStr, tabTitle, enTitle, zhTitle, subCount, rowCount, uniqueStr] = r;
    if (numStr === 'Total') {
      const totalCol3 = isDefault20Cats
        ? `Part I (\`01–17\`): ${part1Rows} rows · Part II (\`18–20\`): ${part2Rows} rows · Tab \`21\`: ${workbook.keywords.length} rules`
        : `${workbook.categories.length} Category Tabs: ${totalSourceRows} rows · Keywords: ${workbook.keywords.length} rules`;
      lines.push(
        `| **${numStr}** | **${escapeMdCell(tabTitle)}** | **${totalCol3}** | **${escapeMdCell(zhTitle)}** | **${escapeMdCell(subCount)}** | **${escapeMdCell(rowCount)}** | **${escapeMdCell(uniqueStr)}** |`
      );
    } else {
      const anchor = toGitHubAnchor(tabTitle);
      lines.push(
        `| ${numStr} | [${escapeMdCell(tabTitle)}](#${anchor}) | ${escapeMdCell(enTitle)} | ${escapeMdCell(zhTitle)} | ${escapeMdCell(subCount)} | **${escapeMdCell(rowCount)}** | ${escapeMdCell(uniqueStr)} |`
      );
    }
  }

  lines.push('');
  lines.push('---');
  lines.push('');

  for (const cat of workbook.categories) {
    const normalized = recalculateSourceRowNumbers(cat.rows);
    const uniqueCount = countUniqueUrls(normalized);
    const subCount = countDistinctSubcategories(normalized);
    lines.push(`## ${cat.tabTitle}`);
    lines.push('');
    lines.push(
      `> **${cat.enTitle} / ${cat.zhTitle}** — **${normalized.length} links** (${uniqueCount} unique URLs · ${subCount} subcategories)`
    );
    lines.push('');
    lines.push(`| ${SOURCE_SHEET_HEADERS.join(' | ')} |`);
    lines.push('|---:|---:|---|---|---|---|---|');
    for (const row of normalized) {
      lines.push(
        `| ${row.index} | ${row.subIndex} | ${escapeMdCell(row.subcategory)} | ${escapeMdCell(row.source)} | ${formatMdLinkCell(row.link)} | ${escapeMdCell(row.tracking)} | ${escapeMdCell(row.notes)} |`
      );
    }
    lines.push('');
  }

  const kwTitle = workbook.keywordTabTitle || KEYWORD_TAB_TITLE;
  const normalizedKeywords = recalculateKeywordRowNumbers(workbook.keywords);
  lines.push('---');
  lines.push('');
  lines.push(`## ${kwTitle}`);
  lines.push('');
  lines.push(
    `> **Classification Keywords, Topic Rules, Gates & Tracked Entities / 主題標籤、篩選門檻與追蹤關鍵字規則** — **${normalizedKeywords.length} rules**`
  );
  lines.push('');
  lines.push(`| ${KEYWORD_SHEET_HEADERS.join(' | ')} |`);
  lines.push('|---:|---:|---|---|---|---|---|');
  for (const row of normalizedKeywords) {
    lines.push(
      `| ${row.index} | ${row.subIndex} | ${escapeMdCell(row.subcategory)} | ${escapeMdCell(row.ruleName)} | ${escapeMdCell(row.target)} | ${escapeMdCell(row.status)} | ${escapeMdCell(row.keywords)} |`
    );
  }
  lines.push('');

  return lines.join('\n');
}

export function serializeKeywordsByCategoryMarkdown(
  workbook: SyncedWorkbookSnapshot,
  syncedAtIso?: string | null
): string {
  const kwTitle = workbook.keywordTabTitle || KEYWORD_TAB_TITLE;
  const activeCategories = workbook.categories.filter(
    (c) => !shouldIgnoreWorkbookSheetTab(c.tabTitle)
  );
  const normalizedKeywords = recalculateKeywordRowNumbers(workbook.keywords);
  const rawSubCounts = new Map<string, number>();
  for (const r of normalizedKeywords) {
    rawSubCounts.set(r.subcategory, (rawSubCounts.get(r.subcategory) || 0) + 1);
  }

  // Order category key groups following the sheet's individual category segments first (excluding Master sources & Results)
  const orderedSubCounts = new Map<string, number>();
  for (const cat of activeCategories) {
    const cnt = rawSubCounts.get(cat.tabTitle);
    if (cnt && cnt > 0) {
      orderedSubCounts.set(cat.tabTitle, cnt);
      rawSubCounts.delete(cat.tabTitle);
    }
  }
  for (const [sub, cnt] of rawSubCounts.entries()) {
    if (!shouldIgnoreWorkbookSheetTab(sub)) {
      orderedSubCounts.set(sub, cnt);
    }
  }

  const catEndPad = String(Math.max(1, activeCategories.length)).padStart(2, '0');

  const lines: string[] = [
    '# Category-Based Keywords & Classification Rules / 分類關鍵字與篩選規則對照表',
    '',
    `This file uses the **exact same 7-column layout** as Google Sheet tab **\`${kwTitle}\`** (generated by **Sheets Sync**) and section **\`## ${kwTitle}\`** in [SOURCES.md](./SOURCES.md), so any edits you make on that sheet tab map 1:1 back to this document.`,
    '',
  ];
  if (syncedAtIso) {
    lines.push(`- **Last Sheet Sync / 最近工作表同步時間:** \`${syncedAtIso}\``);
  }
  lines.push(
    `- **Total Rule Rows / 規則總筆數:** **${normalizedKeywords.length}** across **${orderedSubCounts.size}** groups`
  );
  lines.push(
    `- **Source Directory Tabs (\`00\`–\`${catEndPad}\`) / 來源分頁總表:** See [SOURCES.md](./SOURCES.md) · Regional query view: [KEYWORDS.md](./KEYWORDS.md)`
  );
  lines.push('');
  lines.push('## Group Summary / 規則分組統計');
  lines.push('');
  lines.push('| # | Subcategory / 子分類 | Rule Count / 規則筆數 |');
  lines.push('|---:|---|---:|');
  let gIdx = 1;
  for (const [sub, cnt] of orderedSubCounts.entries()) {
    lines.push(`| ${gIdx++} | ${escapeMdCell(sub)} | **${cnt}** |`);
  }
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`## ${kwTitle}`);
  lines.push('');
  lines.push(`| ${KEYWORD_SHEET_HEADERS.join(' | ')} |`);
  lines.push('|---:|---:|---|---|---|---|---|');
  for (const row of normalizedKeywords) {
    lines.push(
      `| ${row.index} | ${row.subIndex} | ${escapeMdCell(row.subcategory)} | ${escapeMdCell(row.ruleName)} | ${escapeMdCell(row.target)} | ${escapeMdCell(row.status)} | ${escapeMdCell(row.keywords)} |`
    );
  }
  lines.push('');
  return lines.join('\n');
}
