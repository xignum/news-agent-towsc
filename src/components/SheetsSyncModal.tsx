import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  X,
  FileSpreadsheet,
  RefreshCw,
  Plus,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Search,
  Download,
  Copy,
  Check,
  ArrowDownToLine,
  ArrowUpFromLine,
  RotateCcw,
  Layers,
} from 'lucide-react';
import {
  auth,
  connectGoogleWorkspace,
  clearWorkspaceAccessToken,
  subscribeWorkspaceAccessToken,
} from '../firebase';
import type {
  Article,
  FeedCategory,
  FeedSourceRow,
  SourcesResponse,
  SyncedWorkbookSnapshot,
  WorkbookSyncMetadata,
} from '../types';
import {
  KEYWORD_SHEET_HEADERS,
  KEYWORD_TAB_TITLE,
  SOURCE_SHEET_HEADERS,
  SUMMARY_SHEET_HEADERS,
  SUMMARY_TAB_TITLE,
  buildSummarySheetMatrix,
  categorizeWorkbookBySheetTitles,
  diffWorkbooks,
  escapeSheetFormulaTitle,
  parseGoogleSheetTabsToWorkbook,
  recalculateKeywordRowNumbers,
  recalculateSourceRowNumbers,
  serializeKeywordsByCategoryMarkdown,
  serializeSourcesMarkdown,
  workbookToSheetPayloads,
  type CategorizeBySheetTitlesResult,
  type CategorizeSheetMode,
  type WorkbookDiffSummary,
} from '../shared/sheetsWorkbook';

interface SheetsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  currentCategory: FeedCategory;
}

interface DriveSpreadsheetFile {
  id: string;
  name: string;
  webViewLink?: string;
  modifiedTime?: string;
}

interface SheetTabInfo {
  sheetId: number;
  title: string;
  rowCount: number;
}

interface LoadedSpreadsheet {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  tabs: SheetTabInfo[];
}

function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch) return urlMatch[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

function triggerMarkdownDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function SheetsSyncModal({
  isOpen,
  onClose,
  articles,
  currentCategory,
}: SheetsSyncModalProps) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [catalog, setCatalog] = useState<FeedSourceRow[]>([]);
  const [workbook, setWorkbook] = useState<SyncedWorkbookSnapshot | null>(null);
  const [syncMeta, setSyncMeta] = useState<WorkbookSyncMetadata | null>(null);
  const [catalogLoading, setCatalogLoading] = useState(false);

  // Preview state: 'summary' | 'cat:1'..'cat:20' | 'keywords' | 'articles'
  const [previewKey, setPreviewKey] = useState<string>('summary');
  const [previewSearch, setPreviewSearch] = useState('');
  const [includeIndexedPortals, setIncludeIndexedPortals] = useState(true);
  const [includeArticlesTab, setIncludeArticlesTab] = useState(true);
  const [copiedMdType, setCopiedMdType] = useState<'sources' | 'keywords' | null>(null);

  const [driveFiles, setDriveFiles] = useState<DriveSpreadsheetFile[]>([]);
  const [driveLoading, setDriveLoading] = useState(false);
  const [driveFilter, setDriveFilter] = useState('');

  const [sheetInput, setSheetInput] = useState('');
  const [loadedSheet, setLoadedSheet] = useState<LoadedSpreadsheet | null>(null);
  const [newTabName, setNewTabName] = useState('');
  const [creatingTab, setCreatingTab] = useState(false);

  // Option A & Option B Confirmation / Busy States
  const [confirmingGenerate, setConfirmingGenerate] = useState(false);
  const [creatingSheet, setCreatingSheet] = useState(false);

  const [pullingSheet, setPullingSheet] = useState(false);
  const [pulledWorkbook, setPulledWorkbook] = useState<SyncedWorkbookSnapshot | null>(null);
  const [pulledDiff, setPulledDiff] = useState<WorkbookDiffSummary | null>(null);
  const [pulledMatchedTabsCount, setPulledMatchedTabsCount] = useState(0);
  const [categorizeMode, setCategorizeMode] = useState<CategorizeSheetMode>('fill_unassigned');
  const [categorizeKeywordsToo, setCategorizeKeywordsToo] = useState(true);
  const [categorizeReport, setCategorizeReport] = useState<CategorizeBySheetTitlesResult | null>(
    null
  );

  const [confirmingApplyPull, setConfirmingApplyPull] = useState(false);
  const [applyingPull, setApplyingPull] = useState(false);

  const [confirmingPushAll, setConfirmingPushAll] = useState(false);
  const [pushingAll, setPushingAll] = useState(false);

  const [confirmingResetDefault, setConfirmingResetDefault] = useState(false);
  const [resettingDefault, setResettingDefault] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    url?: string;
  } | null>(null);

  useEffect(() => {
    return subscribeWorkspaceAccessToken((token) => {
      setAccessToken(token);
    });
  }, []);

  const fetchSourcesCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const res = await fetch('/api/sources');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as SourcesResponse;
      setCatalog(data.sources || []);
      if (data.workbook) setWorkbook(data.workbook);
      if (data.syncMeta) setSyncMeta(data.syncMeta);
    } catch (err: any) {
      setError(err?.message || 'Failed to load master news sources workbook.');
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setSuccessInfo(null);
    setConfirmingGenerate(false);
    setConfirmingApplyPull(false);
    setConfirmingPushAll(false);
    setConfirmingResetDefault(false);
    void fetchSourcesCatalog();
  }, [isOpen, fetchSourcesCatalog]);

  const effectiveWorkbook = useMemo<SyncedWorkbookSnapshot | null>(() => {
    if (!workbook) return null;
    if (includeIndexedPortals) return workbook;
    return {
      ...workbook,
      categories: workbook.categories.map((cat) => ({
        ...cat,
        rows: recalculateSourceRowNumbers(
          cat.rows.filter(
            (r) =>
              /active feed|active social feed|direct feed|✅/i.test(r.tracking) ||
              /^https:\/\/news\.google\.com\/rss\/search\?/i.test(r.link)
          )
        ),
      })),
    };
  }, [workbook, includeIndexedPortals]);

  const handleApiError = useCallback((status: number, message?: string) => {
    if (status === 401) {
      clearWorkspaceAccessToken();
      throw new Error(
        'Your Google Sheets session expired. Please click "Sign in with Google" to reconnect.'
      );
    }
    throw new Error(message || `Google API request failed (HTTP ${status})`);
  }, []);

  const loadDriveSpreadsheets = useCallback(
    async (token: string) => {
      setDriveLoading(true);
      try {
        const q = encodeURIComponent(
          "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false"
        );
        const res = await fetch(
          `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,webViewLink,modifiedTime)&orderBy=modifiedTime desc&pageSize=25`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        if (!res.ok) {
          handleApiError(res.status, data?.error?.message);
        }
        setDriveFiles(data.files || []);
      } catch (err: any) {
        setError(err?.message || 'Could not list spreadsheets from Google Drive.');
      } finally {
        setDriveLoading(false);
      }
    },
    [handleApiError]
  );

  useEffect(() => {
    if (isOpen && accessToken) {
      void loadDriveSpreadsheets(accessToken);
    }
  }, [isOpen, accessToken, loadDriveSpreadsheets]);

  const handleConnectGoogle = async () => {
    setError(null);
    setAuthLoading(true);
    try {
      await connectGoogleWorkspace();
    } catch (err: any) {
      if (err?.code !== 'auth/popup-closed-by-user') {
        setError(err?.message || 'Failed to connect Google account.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const batchReadAllSheetTabs = useCallback(
    async (
      spreadsheetId: string,
      tabs: SheetTabInfo[],
      token: string
    ): Promise<Record<string, string[][]>> => {
      // Read all category & keyword tabs (skip only Summary and Results tabs so renamed/custom tabs are preserved)
      const targetTabs = tabs.filter((t) => {
        const title = t.title.trim();
        if (/^(?:00\s*[.\-:·\s]*)?(?:summary|分類總覽|總覽|overview)\b/i.test(title)) {
          return false;
        }
        if (/^(?:\d{1,2}\s*[.\-:·\s]*)?(?:results|news results|article results)\b/i.test(title)) {
          return false;
        }
        return true;
      });
      const out: Record<string, string[][]> = {};
      const chunkSize = 25;

      for (let i = 0; i < targetTabs.length; i += chunkSize) {
        const chunk = targetTabs.slice(i, i + chunkSize);
        const rangesParams = chunk
          .map((t) => `ranges=${encodeURIComponent(`${escapeSheetFormulaTitle(t.title)}!A1:Z2500`)}`)
          .join('&');
        const res = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchGet?${rangesParams}&majorDimension=ROWS`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        if (!res.ok) {
          handleApiError(res.status, data?.error?.message);
        }
        const valueRanges: { range?: string; values?: string[][] }[] = data.valueRanges || [];
        chunk.forEach((tab, idx) => {
          out[tab.title] = Array.isArray(valueRanges[idx]?.values) ? valueRanges[idx].values! : [];
        });
      }
      return out;
    },
    [handleApiError]
  );

  const loadSpreadsheetById = useCallback(
    async (spreadsheetId: string, alsoCompare = false) => {
      if (!accessToken) {
        setError('Please sign in with Google first.');
        return;
      }
      setError(null);
      setSuccessInfo(null);
      setConfirmingGenerate(false);
      setConfirmingApplyPull(false);
      setConfirmingPushAll(false);
      setPullingSheet(true);
      try {
        const res = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets(properties(sheetId,title,index,gridProperties))`,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
        const data = await res.json();
        if (!res.ok) {
          handleApiError(res.status, data?.error?.message);
        }
        const tabs: SheetTabInfo[] = (data.sheets || []).map((s: any) => ({
          sheetId: s.properties.sheetId,
          title: s.properties.title,
          rowCount: s.properties?.gridProperties?.rowCount || 1000,
        }));
        const nextSheet: LoadedSpreadsheet = {
          spreadsheetId: data.spreadsheetId,
          title: data.properties?.title || 'Untitled Spreadsheet',
          spreadsheetUrl:
            data.spreadsheetUrl ||
            `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}/edit`,
          tabs,
        };
        setLoadedSheet(nextSheet);

        if (alsoCompare && workbook) {
          const tabMatrixMap = await batchReadAllSheetTabs(
            data.spreadsheetId,
            tabs,
            accessToken
          );
          const parsed = parseGoogleSheetTabsToWorkbook(tabMatrixMap, workbook);
          const diff = diffWorkbooks(workbook, parsed.workbook);
          setPulledWorkbook(parsed.workbook);
          setPulledDiff(diff);
          setPulledMatchedTabsCount(parsed.matchedTabs.length);
          setCategorizeReport(null);
        } else {
          setPulledWorkbook(null);
          setPulledDiff(null);
          setPulledMatchedTabsCount(0);
          setCategorizeReport(null);
        }
      } catch (err: any) {
        setError(err?.message || 'Unable to load spreadsheet metadata.');
        setLoadedSheet(null);
      } finally {
        setPullingSheet(false);
      }
    },
    [accessToken, batchReadAllSheetTabs, handleApiError, workbook]
  );

  const handleLoadFromInput = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractSpreadsheetId(sheetInput);
    if (!id) {
      setError('Paste a valid Google Sheets URL or Spreadsheet ID.');
      return;
    }
    await loadSpreadsheetById(id, true);
  };

  const handlePullAndCompareAllTabs = async () => {
    if (!accessToken || !loadedSheet || !workbook) return;
    setError(null);
    setSuccessInfo(null);
    setConfirmingApplyPull(false);
    setCategorizeReport(null);
    setPullingSheet(true);
    try {
      const tabMatrixMap = await batchReadAllSheetTabs(
        loadedSheet.spreadsheetId,
        loadedSheet.tabs,
        accessToken
      );
      const parsed = parseGoogleSheetTabsToWorkbook(tabMatrixMap, workbook);
      const diff = diffWorkbooks(workbook, parsed.workbook);
      setPulledWorkbook(parsed.workbook);
      setPulledDiff(diff);
      setPulledMatchedTabsCount(parsed.matchedTabs.length);
    } catch (err: any) {
      setError(err?.message || 'Failed to read and compare worksheet tabs.');
    } finally {
      setPullingSheet(false);
    }
  };

  const handleCategorizeCurrentListBySheetTitles = async () => {
    if (!accessToken || !loadedSheet || !workbook) return;
    const masterBaseline = effectiveWorkbook || workbook;
    setError(null);
    setSuccessInfo(null);
    setConfirmingApplyPull(false);
    setConfirmingPushAll(false);
    setPullingSheet(true);
    try {
      const tabMatrixMap = await batchReadAllSheetTabs(
        loadedSheet.spreadsheetId,
        loadedSheet.tabs,
        accessToken
      );
      const result = categorizeWorkbookBySheetTitles(tabMatrixMap, masterBaseline, {
        mode: categorizeMode,
        categorizeKeywords: categorizeKeywordsToo,
      });
      const diff = diffWorkbooks(workbook, result.workbook);
      setPulledWorkbook(result.workbook);
      setPulledDiff(diff);
      setPulledMatchedTabsCount(result.matchedTabs.length);
      setCategorizeReport(result);
    } catch (err: any) {
      setError(err?.message || 'Failed to categorize current list by sheet titles.');
    } finally {
      setPullingSheet(false);
    }
  };

  const styleMultipleSheetsBatch = useCallback(
    async (
      spreadsheetId: string,
      sheetSpecs: { sheetId: number; columnCount: number }[],
      token: string
    ) => {
      if (sheetSpecs.length === 0) return;
      const requests: unknown[] = [];
      for (const spec of sheetSpecs) {
        requests.push(
          {
            repeatCell: {
              range: {
                sheetId: spec.sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
                startColumnIndex: 0,
                endColumnIndex: spec.columnCount,
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0.12, green: 0.23, blue: 0.37 },
                  textFormat: {
                    foregroundColor: { red: 1, green: 1, blue: 1 },
                    bold: true,
                  },
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)',
            },
          },
          {
            updateSheetProperties: {
              properties: {
                sheetId: spec.sheetId,
                gridProperties: { frozenRowCount: 1 },
              },
              fields: 'gridProperties.frozenRowCount',
            },
          }
        );
      }

      await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ requests }),
        }
      );
    },
    []
  );

  // Option A: Generate Brand-New Multi-Tab Workbook Sheet (00. Summary + 01-20 + 21. Keywords + Optional Results)
  const handleGenerateNewGoogleSheet = async () => {
    if (!accessToken || !effectiveWorkbook) return;
    setError(null);
    setSuccessInfo(null);
    setCreatingSheet(true);

    const payloads = workbookToSheetPayloads(effectiveWorkbook);
    const shouldIncludeArticles = includeArticlesTab && articles.length > 0;
    const resultsTabTitle = `22. Results (${currentCategory.toUpperCase()})`;

    if (shouldIncludeArticles) {
      payloads.push({
        tabTitle: resultsTabTitle,
        values: [
          ['Title', 'Source', 'Published', 'Language', 'Topics', 'Summary', 'Link'],
          ...articles.map((a) => [
            a.title,
            a.source,
            a.pubDate ? new Date(a.pubDate).toISOString().slice(0, 10) : '',
            (a.language || 'en').toUpperCase(),
            (a.topics || []).join(', '),
            a.summary || '',
            a.link,
          ]),
        ],
      });
    }

    try {
      const sheetDefs = payloads.map((p) => ({
        properties: {
          title: p.tabTitle,
          gridProperties: {
            rowCount: Math.max(100, p.values.length + 50),
            columnCount: Math.max(7, p.values[0]?.length || 7),
          },
        },
      }));

      // 1) Create spreadsheet with all 22+ tabs in 1 API call
      const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          properties: {
            title: `Offshore Wind MI Workbook - Sources & Keywords (${new Date()
              .toISOString()
              .slice(0, 10)})`,
          },
          sheets: sheetDefs,
        }),
      });
      const created = await createRes.json();
      if (!createRes.ok) {
        handleApiError(createRes.status, created?.error?.message);
      }

      const spreadsheetId: string = created.spreadsheetId;
      const spreadsheetUrl: string =
        created.spreadsheetUrl ||
        `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;

      // 2) Populate all tabs via 1 batched values:batchUpdate API call (USER_ENTERED for live =COUNTA & =SUM)
      const batchData = payloads.map((p) => ({
        range: `${escapeSheetFormulaTitle(p.tabTitle)}!A1`,
        values: p.values,
      }));
      const batchRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            valueInputOption: 'USER_ENTERED',
            data: batchData,
          }),
        }
      );
      const batchJson = await batchRes.json();
      if (!batchRes.ok) {
        handleApiError(batchRes.status, batchJson?.error?.message);
      }

      // 3) Style & freeze header row across all created tabs in 1 batchUpdate call
      const sheetSpecs = (created.sheets || [])
        .map((s: any, idx: number) => ({
          sheetId: s?.properties?.sheetId,
          columnCount: payloads[idx]?.values?.[0]?.length || 7,
        }))
        .filter((s: any) => typeof s.sheetId === 'number');
      await styleMultipleSheetsBatch(spreadsheetId, sheetSpecs, accessToken);

      setConfirmingGenerate(false);
      setSheetInput(spreadsheetUrl);
      await loadDriveSpreadsheets(accessToken);
      await loadSpreadsheetById(spreadsheetId, false);

      const totalRows = effectiveWorkbook.categories.reduce(
        (acc, c) => acc + c.rows.length,
        0
      );
      setSuccessInfo({
        message: `Generated a ${payloads.length}-tab Google Sheet workbook matching SOURCES.md layout (${totalRows} categorized source rows across Tabs 01–20 + ${effectiveWorkbook.keywords.length} keyword rules in Tab 21${
          shouldIncludeArticles ? ` + ${articles.length} loaded articles` : ''
        }).`,
        url: spreadsheetUrl,
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to generate multi-tab Google Sheet.');
    } finally {
      setCreatingSheet(false);
    }
  };

  // Option B1: Apply pulled manual edits back into app database + refresh live UI & catalog
  const handleApplyPulledEdits = async () => {
    if (!pulledWorkbook || !loadedSheet) return;
    setError(null);
    setSuccessInfo(null);
    setApplyingPull(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        throw new Error('Please sign in with Google to save synced changes to the live list.');
      }
      const res = await fetch('/api/sources/sync-from-sheet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          spreadsheetId: loadedSheet.spreadsheetId,
          spreadsheetUrl: loadedSheet.spreadsheetUrl,
          workbook: pulledWorkbook,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `HTTP ${res.status}`);
      }
      if (data.sources) setCatalog(data.sources);
      if (data.workbook) setWorkbook(data.workbook);
      if (data.syncMeta) setSyncMeta(data.syncMeta);
      setPulledWorkbook(null);
      setPulledDiff(null);
      setCategorizeReport(null);
      setConfirmingApplyPull(false);

      setSuccessInfo({
        message: `Synced changes from "${loadedSheet.title}" into the live app source & keyword lists! You can now copy or download updated Markdown for GitHub below.`,
        url: loadedSheet.spreadsheetUrl,
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to save synced Google Sheet changes.');
    } finally {
      setApplyingPull(false);
    }
  };

  // Option B2: Push target workbook tabs back into existing loaded Google Sheet (batched)
  const pushWorkbookToLoadedSheet = async (targetWorkbook: SyncedWorkbookSnapshot) => {
    if (!accessToken || !loadedSheet) return;
    setError(null);
    setSuccessInfo(null);
    setPushingAll(true);

    try {
      const payloads = workbookToSheetPayloads(targetWorkbook);
      const existingByNum = new Map<number, SheetTabInfo>();
      const existingByTitle = new Map<string, SheetTabInfo>();
      for (const t of loadedSheet.tabs) {
        existingByTitle.set(t.title.toLowerCase(), t);
        const m = t.title.trim().match(/^(\d{1,2})\s*[.\-:·\s]/);
        if (m) existingByNum.set(Number(m[1]), t);
      }

      // Create any missing tabs first (matching exact title first, then numeric prefix)
      const missingPayloads = payloads.filter((p) => {
        if (existingByTitle.has(p.tabTitle.toLowerCase())) return false;
        const numMatch = p.tabTitle.match(/^(\d{1,2})\s*[.\-:·\s]/);
        const num = numMatch ? Number(numMatch[1]) : null;
        return num === null || !existingByNum.has(num);
      });

      if (missingPayloads.length > 0) {
        const addRes = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${loadedSheet.spreadsheetId}:batchUpdate`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              requests: missingPayloads.map((p) => ({
                addSheet: { properties: { title: p.tabTitle } },
              })),
            }),
          }
        );
        const addData = await addRes.json();
        if (!addRes.ok) handleApiError(addRes.status, addData?.error?.message);
      }

      // Reload tab metadata so we have exact sheetIds & titles
      const metaRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${loadedSheet.spreadsheetId}?fields=sheets(properties(sheetId,title))`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      const metaJson = await metaRes.json();
      if (!metaRes.ok) handleApiError(metaRes.status, metaJson?.error?.message);
      const freshTabs: SheetTabInfo[] = (metaJson.sheets || []).map((s: any) => ({
        sheetId: s.properties.sheetId,
        title: s.properties.title,
        rowCount: 1000,
      }));

      const freshByNum = new Map<number, SheetTabInfo>();
      const freshByTitle = new Map<string, SheetTabInfo>();
      for (const t of freshTabs) {
        freshByTitle.set(t.title.toLowerCase(), t);
        const m = t.title.trim().match(/^(\d{1,2})\s*[.\-:·\s]/);
        if (m) freshByNum.set(Number(m[1]), t);
      }

      const clearRanges: string[] = [];
      const batchData: { range: string; values: string[][] }[] = [];
      const styleSpecs: { sheetId: number; columnCount: number }[] = [];

      for (const p of payloads) {
        const numMatch = p.tabTitle.match(/^(\d{1,2})\s*[.\-:·\s]/);
        const num = numMatch ? Number(numMatch[1]) : null;
        const target =
          freshByTitle.get(p.tabTitle.toLowerCase()) ||
          (num !== null ? freshByNum.get(num) : undefined);
        if (!target) continue;
        const quoted = escapeSheetFormulaTitle(target.title);
        clearRanges.push(`${quoted}!A1:Z2500`);
        batchData.push({
          range: `${quoted}!A1`,
          values: p.values,
        });
        styleSpecs.push({
          sheetId: target.sheetId,
          columnCount: p.values[0]?.length || 7,
        });
      }

      if (clearRanges.length > 0) {
        const clrRes = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${loadedSheet.spreadsheetId}/values:batchClear`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ranges: clearRanges }),
          }
        );
        const clrData = await clrRes.json();
        if (!clrRes.ok) handleApiError(clrRes.status, clrData?.error?.message);
      }

      const updRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${loadedSheet.spreadsheetId}/values:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            valueInputOption: 'USER_ENTERED',
            data: batchData,
          }),
        }
      );
      const updData = await updRes.json();
      if (!updRes.ok) handleApiError(updRes.status, updData?.error?.message);

      await styleMultipleSheetsBatch(loadedSheet.spreadsheetId, styleSpecs, accessToken);
      setConfirmingPushAll(false);
      await loadSpreadsheetById(loadedSheet.spreadsheetId, false);
      setSuccessInfo({
        message: `Pushed all ${batchData.length} workbook tabs (Summary, ${targetWorkbook.categories.length} category tabs, and Keywords & Rules) to "${loadedSheet.title}".`,
        url: loadedSheet.spreadsheetUrl,
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to push workbook to Google Sheet.');
    } finally {
      setPushingAll(false);
    }
  };

  const handlePushAllTabsToSheet = async () => {
    const target = pulledWorkbook || effectiveWorkbook;
    if (!target) return;
    await pushWorkbookToLoadedSheet(target);
  };

  const handleResetToDefault = async () => {
    setError(null);
    setSuccessInfo(null);
    setResettingDefault(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        throw new Error('Please sign in with Google to reset synced overrides.');
      }
      const res = await fetch('/api/sources/reset-default', {
        method: 'POST',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
      if (data.sources) setCatalog(data.sources);
      if (data.workbook) setWorkbook(data.workbook);
      if (data.syncMeta) setSyncMeta(data.syncMeta);
      setPulledWorkbook(null);
      setPulledDiff(null);
      setConfirmingResetDefault(false);
      setSuccessInfo({
        message: 'Restored source & keyword workbook to repository defaults.',
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to reset workbook overrides.');
    } finally {
      setResettingDefault(false);
    }
  };

  const handleCreateNewTab = async () => {
    if (!accessToken || !loadedSheet) return;
    const trimmed = newTabName.trim();
    if (!trimmed) return;
    setError(null);
    setCreatingTab(true);
    try {
      const res = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${loadedSheet.spreadsheetId}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requests: [{ addSheet: { properties: { title: trimmed } } }],
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) handleApiError(res.status, data?.error?.message);
      setNewTabName('');
      await loadSpreadsheetById(loadedSheet.spreadsheetId, false);
    } catch (err: any) {
      setError(err?.message || 'Failed to create worksheet tab.');
    } finally {
      setCreatingTab(false);
    }
  };

  const handleCopyMarkdown = async (kind: 'sources' | 'keywords') => {
    if (!effectiveWorkbook) return;
    const text =
      kind === 'sources'
        ? serializeSourcesMarkdown(effectiveWorkbook, syncMeta?.syncedAt)
        : serializeKeywordsByCategoryMarkdown(effectiveWorkbook, syncMeta?.syncedAt);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMdType(kind);
      setTimeout(() => setCopiedMdType(null), 2000);
    } catch {
      triggerMarkdownDownload(
        kind === 'sources' ? 'SOURCES.md' : 'KEYWORDS_BY_CATEGORY.md',
        text
      );
    }
  };

  const handleDownloadMarkdown = (kind: 'sources' | 'keywords') => {
    if (!effectiveWorkbook) return;
    const text =
      kind === 'sources'
        ? serializeSourcesMarkdown(effectiveWorkbook, syncMeta?.syncedAt)
        : serializeKeywordsByCategoryMarkdown(effectiveWorkbook, syncMeta?.syncedAt);
    triggerMarkdownDownload(
      kind === 'sources' ? 'SOURCES.md' : 'KEYWORDS_BY_CATEGORY.md',
      text
    );
  };

  const summaryMatrixRows = useMemo(() => {
    if (!effectiveWorkbook) return [];
    const matrix = buildSummarySheetMatrix(effectiveWorkbook, false);
    const q = previewSearch.trim().toLowerCase();
    const dataRows = matrix.slice(1);
    if (!q) return dataRows;
    return dataRows.filter((row) => row.some((cell) => cell.toLowerCase().includes(q)));
  }, [effectiveWorkbook, previewSearch]);

  const activeCategoryTab = useMemo(() => {
    if (!effectiveWorkbook || !previewKey.startsWith('cat:')) return null;
    const catNum = Number(previewKey.slice(4));
    return effectiveWorkbook.categories.find((c) => c.catNum === catNum) || null;
  }, [effectiveWorkbook, previewKey]);

  const filteredCategoryRows = useMemo(() => {
    if (!activeCategoryTab) return [];
    const rows = recalculateSourceRowNumbers(activeCategoryTab.rows);
    const q = previewSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.subcategory.toLowerCase().includes(q) ||
        r.source.toLowerCase().includes(q) ||
        r.link.toLowerCase().includes(q) ||
        r.tracking.toLowerCase().includes(q) ||
        r.notes.toLowerCase().includes(q)
    );
  }, [activeCategoryTab, previewSearch]);

  const filteredKeywordRows = useMemo(() => {
    if (!effectiveWorkbook) return [];
    const rows = recalculateKeywordRowNumbers(effectiveWorkbook.keywords);
    const q = previewSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (k) =>
        k.subcategory.toLowerCase().includes(q) ||
        k.ruleName.toLowerCase().includes(q) ||
        k.target.toLowerCase().includes(q) ||
        k.status.toLowerCase().includes(q) ||
        k.keywords.toLowerCase().includes(q)
    );
  }, [effectiveWorkbook, previewSearch]);

  const filteredPreviewArticles = useMemo(() => {
    const q = previewSearch.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q) ||
        (a.topics || []).some((t) => t.toLowerCase().includes(q)) ||
        a.summary.toLowerCase().includes(q)
    );
  }, [articles, previewSearch]);

  const filteredDriveFiles = useMemo(() => {
    const q = driveFilter.trim().toLowerCase();
    if (!q) return driveFiles;
    return driveFiles.filter((f) => f.name.toLowerCase().includes(q));
  }, [driveFiles, driveFilter]);

  if (!isOpen) return null;

  const activeFeedCount = catalog.filter((c) => c.kind === 'feed').length;
  const portalCount = catalog.filter((c) => c.kind === 'indexed_portal').length;
  const totalKeywordRules = effectiveWorkbook?.keywords.length || 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-xl text-gray-900 dark:text-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/60 p-2 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/80">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">
                Sheets Sync &amp; Multi-Tab Sources / Keywords Workbook
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {catalogLoading
                  ? 'Loading workbook...'
                  : `${activeFeedCount} active feeds + ${portalCount} indexed portals · ${(effectiveWorkbook?.categories.length || 20) + 2} synchronized tabs (Summary, ${effectiveWorkbook?.categories.length || 20} Category tabs, Keywords with ${totalKeywordRules} rules)`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm">
          {/* Active Custom Sheet Sync Banner */}
          {syncMeta?.isCustomSynced && (
            <div className="rounded-lg border border-blue-200 dark:border-sky-800/70 bg-blue-50/70 dark:bg-sky-950/30 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="font-semibold text-blue-900 dark:text-sky-200">
                  Live List Synced From Google Sheet
                </div>
                <div className="text-blue-700 dark:text-sky-300/90">
                  Last synced: {syncMeta.syncedAt ? new Date(syncMeta.syncedAt).toLocaleString() : 'Active'}
                  {syncMeta.syncedByEmail ? ` by ${syncMeta.syncedByEmail}` : ''}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {syncMeta.spreadsheetUrl && (
                  <a
                    href={syncMeta.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-blue-300 dark:border-sky-700 bg-white dark:bg-gray-900 px-2.5 py-1 font-medium text-blue-700 dark:text-sky-300 hover:bg-blue-50"
                  >
                    <span>Open Source Sheet</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {!confirmingResetDefault ? (
                  <button
                    type="button"
                    onClick={() => setConfirmingResetDefault(true)}
                    className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1 font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset to Default</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleResetToDefault}
                      disabled={resettingDefault}
                      className="rounded bg-red-600 px-2.5 py-1 font-semibold text-white hover:bg-red-700 cursor-pointer disabled:opacity-60"
                    >
                      {resettingDefault ? 'Resetting...' : 'Confirm Reset'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingResetDefault(false)}
                      className="rounded border border-gray-300 dark:border-gray-700 px-2 py-1 text-gray-600 dark:text-gray-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 dark:border-red-800/70 bg-red-50 dark:bg-red-950/40 p-3 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successInfo && (
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <span>{successInfo.message}</span>
              </div>
              {successInfo.url && (
                <a
                  href={successInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded bg-emerald-600 px-3 py-1 font-semibold text-white hover:bg-emerald-700"
                >
                  <span>Open &amp; Edit in Google Sheets</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Always-visible Multi-Tab Preview matching Sheets & GitHub 1:1 */}
          <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-950/50 p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={previewKey}
                  onChange={(e) => setPreviewKey(e.target.value)}
                  aria-label="Select workbook tab to preview"
                  className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1.5 text-xs font-semibold text-gray-900 dark:text-gray-100 max-w-xs"
                >
                  <option value="summary">{SUMMARY_TAB_TITLE}</option>
                  {effectiveWorkbook?.categories.map((cat) => (
                    <option key={cat.catNum} value={`cat:${cat.catNum}`}>
                      {cat.tabTitle} ({cat.rows.length})
                    </option>
                  ))}
                  <option value="keywords">
                    {effectiveWorkbook?.keywordTabTitle || KEYWORD_TAB_TITLE} ({totalKeywordRules})
                  </option>
                  <option value="articles">
                    22. Results ({currentCategory.toUpperCase()}) ({articles.length})
                  </option>
                </select>

                <div className="inline-flex items-center gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => handleDownloadMarkdown('sources')}
                    disabled={!effectiveWorkbook}
                    title="Download identical SOURCES.md for GitHub"
                    className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3 h-3" />
                    <span>SOURCES.md</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyMarkdown('sources')}
                    disabled={!effectiveWorkbook}
                    title="Copy SOURCES.md Markdown to clipboard"
                    className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer disabled:opacity-50"
                  >
                    {copiedMdType === 'sources' ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedMdType === 'sources' ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadMarkdown('keywords')}
                    disabled={!effectiveWorkbook}
                    title="Download identical KEYWORDS_BY_CATEGORY.md for GitHub"
                    className="inline-flex items-center gap-1 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3 h-3" />
                    <span>KEYWORDS_BY_CATEGORY.md</span>
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={previewSearch}
                  onChange={(e) => setPreviewSearch(e.target.value)}
                  placeholder="Filter rows in current sheet tab..."
                  className="w-full rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 pl-8 pr-2.5 py-1 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 dark:text-gray-300">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeIndexedPortals}
                  onChange={(e) => {
                    setIncludeIndexedPortals(e.target.checked);
                    setConfirmingGenerate(false);
                    setConfirmingPushAll(false);
                  }}
                />
                <span>
                  Include <code>site:</code> indexed portals ({portalCount})
                </span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeArticlesTab}
                  onChange={(e) => {
                    setIncludeArticlesTab(e.target.checked);
                    setConfirmingGenerate(false);
                  }}
                />
                <span>
                  Append <strong>22. Results ({currentCategory.toUpperCase()})</strong> tab ({articles.length} articles)
                </span>
              </label>
            </div>

            <div className="max-h-60 overflow-y-auto rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              {previewKey === 'summary' && (
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-800 text-white sticky top-0">
                    <tr>
                      {SUMMARY_SHEET_HEADERS.map((h) => (
                        <th key={h} className="px-2.5 py-1.5 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {summaryMatrixRows.map((row, idx) => {
                      const isTotal = row[0] === 'Total';
                      const isKwRow =
                        !isTotal &&
                        row[1] === (effectiveWorkbook?.keywordTabTitle || KEYWORD_TAB_TITLE);
                      const numVal = Number(row[0]);
                      const clickableKey = isKwRow
                        ? 'keywords'
                        : !isTotal && Number.isInteger(numVal) && numVal >= 1
                          ? `cat:${numVal}`
                          : null;
                      return (
                        <tr
                          key={`${row[0]}-${idx}`}
                          onClick={() => clickableKey && setPreviewKey(clickableKey)}
                          className={`${
                            isTotal
                              ? 'bg-slate-50 dark:bg-slate-800/70 font-semibold'
                              : clickableKey
                                ? 'hover:bg-blue-50/70 dark:hover:bg-gray-800/60 cursor-pointer'
                                : ''
                          }`}
                        >
                          <td className="px-2.5 py-1.5 text-gray-500">{row[0]}</td>
                          <td className="px-2.5 py-1.5 font-medium text-blue-700 dark:text-sky-400">
                            {row[1]}
                          </td>
                          <td className="px-2.5 py-1.5">{row[2]}</td>
                          <td className="px-2.5 py-1.5">{row[3]}</td>
                          <td className="px-2.5 py-1.5 text-right">{row[4]}</td>
                          <td className="px-2.5 py-1.5 text-right font-semibold">{row[5]}</td>
                          <td className="px-2.5 py-1.5 text-right text-gray-500">{row[6]}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {activeCategoryTab && (
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-800 text-white sticky top-0">
                    <tr>
                      {SOURCE_SHEET_HEADERS.map((h) => (
                        <th key={h} className="px-2.5 py-1.5 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {filteredCategoryRows.map((row) => (
                      <tr
                        key={`${row.index}-${row.link}`}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/40"
                      >
                        <td className="px-2.5 py-1.5 text-gray-400">{row.index}</td>
                        <td className="px-2.5 py-1.5 text-gray-400">{row.subIndex}</td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-medium">
                          {row.subcategory}
                        </td>
                        <td className="px-2.5 py-1.5">{row.source}</td>
                        <td className="px-2.5 py-1.5 max-w-[180px] truncate">
                          <a
                            href={row.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-sky-400 hover:underline"
                          >
                            {row.link}
                          </a>
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">{row.tracking}</td>
                        <td className="px-2.5 py-1.5 text-gray-600 dark:text-gray-400">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {previewKey === 'keywords' && (
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-800 text-white sticky top-0">
                    <tr>
                      {KEYWORD_SHEET_HEADERS.map((h) => (
                        <th key={h} className="px-2.5 py-1.5 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {filteredKeywordRows.map((row) => (
                      <tr
                        key={`${row.index}-${row.ruleName}`}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/40"
                      >
                        <td className="px-2.5 py-1.5 text-gray-400">{row.index}</td>
                        <td className="px-2.5 py-1.5 text-gray-400">{row.subIndex}</td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-medium">
                          {row.subcategory}
                        </td>
                        <td className="px-2.5 py-1.5 font-medium">{row.ruleName}</td>
                        <td className="px-2.5 py-1.5 text-gray-500">{row.target}</td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">{row.status}</td>
                        <td className="px-2.5 py-1.5 text-gray-600 dark:text-gray-300 max-w-md break-words">
                          {row.keywords}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {previewKey === 'articles' && (
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-800 text-white sticky top-0">
                    <tr>
                      <th className="px-2.5 py-1.5 w-8">#</th>
                      <th className="px-2.5 py-1.5">Title</th>
                      <th className="px-2.5 py-1.5">Source</th>
                      <th className="px-2.5 py-1.5">Published</th>
                      <th className="px-2.5 py-1.5">Topics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {filteredPreviewArticles.map((art, idx) => (
                      <tr key={art.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                        <td className="px-2.5 py-1.5 text-gray-400">{idx + 1}</td>
                        <td className="px-2.5 py-1.5">
                          <a
                            href={art.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-sky-400 hover:underline font-medium"
                          >
                            {art.title}
                          </a>
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">{art.source}</td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap text-gray-500">
                          {art.pubDate ? new Date(art.pubDate).toISOString().slice(0, 10) : ''}
                        </td>
                        <td className="px-2.5 py-1.5 text-gray-600 dark:text-gray-400">
                          {(art.topics || []).join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Google Sign-In or Option A / Option B Controls */}
          {!accessToken ? (
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 p-4 text-center space-y-2.5">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Sign in with Google to Generate Multi-Tab Sheets or Pull Manual Edits
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                Creates all 22+ tabs matching <code>SOURCES.md</code> and{' '}
                <code>KEYWORDS_BY_CATEGORY.md</code>, or reads back edits you made directly in Google Sheets so your live list stays updated.
              </p>
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={handleConnectGoogle}
                  disabled={authLoading}
                  className="gsi-material-button inline-flex items-center gap-3 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 shadow-xs hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer disabled:opacity-60"
                >
                  <span className="gsi-material-button-icon w-5 h-5 block shrink-0">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                    </svg>
                  </span>
                  <span className="gsi-material-button-contents">
                    {authLoading ? 'Connecting...' : 'Sign in with Google'}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Option A: Generate Multi-Tab Workbook Google Sheet */}
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      Option A: Generate Multi-Tab Workbook Google Sheet (Tabs 00–21)
                    </div>
                    <p className="text-[11px] text-emerald-800 dark:text-emerald-300/90">
                      Creates <code>00. Summary</code> (with live count formulas), 20 Category tabs (<code>01</code>–<code>20</code>), and <code>21. Keywords &amp; Rules</code> — matching your GitHub lists 1:1.
                    </p>
                  </div>
                  {!confirmingGenerate && (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmingGenerate(true);
                        setConfirmingApplyPull(false);
                        setConfirmingPushAll(false);
                      }}
                      disabled={creatingSheet || catalogLoading || !effectiveWorkbook}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Generate Multi-Tab Sheet</span>
                    </button>
                  )}
                </div>

                {confirmingGenerate && (
                  <div className="rounded-md border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 p-3 text-xs space-y-2">
                    <p className="font-semibold text-amber-900 dark:text-amber-200">
                      Confirm Creating Multi-Tab Google Sheet Workbook
                    </p>
                    <p className="text-amber-800 dark:text-amber-300">
                      This creates a 22-tab spreadsheet (<code>00. Summary</code>, Tabs <code>01–20</code>, <code>21. Keywords &amp; Rules</code>
                      {includeArticlesTab && articles.length > 0
                        ? `, plus "22. Results (${currentCategory.toUpperCase()})"`
                        : ''}
                      ) in your Google Drive.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleGenerateNewGoogleSheet}
                        disabled={creatingSheet}
                        className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                      >
                        {creatingSheet ? 'Creating Multi-Tab Sheet...' : 'Confirm & Generate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingGenerate(false)}
                        disabled={creatingSheet}
                        className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Option B: Two-Way Sync With Existing Google Sheet */}
              <div className="space-y-2.5 pt-1 border-t border-gray-200 dark:border-gray-800">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Option B: Two-Way Sync With Your Edited Google Sheet (Pull Manual Edits or Push Updates)
                </label>

                <form onSubmit={handleLoadFromInput} className="flex gap-2">
                  <input
                    type="text"
                    value={sheetInput}
                    onChange={(e) => setSheetInput(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/... or Spreadsheet ID"
                    className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-1.5 text-xs text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pullingSheet}
                    className="rounded-lg bg-gray-900 dark:bg-gray-100 px-3 py-1.5 text-xs font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 cursor-pointer disabled:opacity-60"
                  >
                    {pullingSheet ? 'Loading...' : 'Load & Compare'}
                  </button>
                </form>

                {/* Drive Recent Spreadsheets */}
                <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/50 p-2.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={driveFilter}
                        onChange={(e) => setDriveFilter(e.target.value)}
                        placeholder="Filter your Google Drive spreadsheets..."
                        className="w-full rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 pl-8 pr-2.5 py-1 text-xs focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => void loadDriveSpreadsheets(accessToken)}
                      disabled={driveLoading}
                      className="inline-flex items-center gap-1 rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-2 py-1 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <RefreshCw className={`w-3 h-3 ${driveLoading ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {driveLoading && driveFiles.length === 0 ? (
                    <p className="text-xs text-gray-500 py-2 text-center">
                      Loading spreadsheets from Google Drive...
                    </p>
                  ) : filteredDriveFiles.length === 0 ? (
                    <p className="text-xs text-gray-500 py-2 text-center">
                      No matching Google Sheets found. Generate one in Option A or paste a link above.
                    </p>
                  ) : (
                    <div className="max-h-28 overflow-y-auto divide-y divide-gray-200 dark:divide-gray-800 rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                      {filteredDriveFiles.map((file) => {
                        const isSelected = loadedSheet?.spreadsheetId === file.id;
                        return (
                          <button
                            key={file.id}
                            type="button"
                            onClick={() => {
                              setSheetInput(file.webViewLink || file.id);
                              void loadSpreadsheetById(file.id, true);
                            }}
                            className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-sky-950/60 text-blue-800 dark:text-sky-200 font-semibold'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200'
                            }`}
                          >
                            <span className="truncate">{file.name}</span>
                            <span className="text-[11px] text-gray-400 shrink-0">
                              {isSelected ? 'Loaded' : 'Select & Compare'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Loaded Spreadsheet Actions & Multi-Tab Diff Report */}
              {loadedSheet && (
                <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3.5 space-y-3 bg-gray-50/70 dark:bg-gray-950/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-gray-900 dark:text-gray-100">
                        Loaded Workbook: &ldquo;{loadedSheet.title}&rdquo; ({loadedSheet.tabs.length} tabs)
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={newTabName}
                          onChange={(e) => setNewTabName(e.target.value)}
                          placeholder="New tab name..."
                          className="w-32 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 text-xs"
                        />
                        <button
                          type="button"
                          onClick={handleCreateNewTab}
                          disabled={creatingTab || !newTabName.trim()}
                          className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer disabled:opacity-50"
                        >
                          + Tab
                        </button>
                      </div>
                      <a
                        href={loadedSheet.spreadsheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-sky-400 hover:underline"
                      >
                        <span>Open Sheet</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Two-Way Sync & Sheet-Title Categorization Controls */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePullAndCompareAllTabs}
                        disabled={pullingSheet || !workbook}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer disabled:opacity-60"
                      >
                        <ArrowDownToLine className="w-3.5 h-3.5" />
                        <span>
                          {pullingSheet ? 'Reading All Tabs...' : 'Pull & Compare Manual Sheet Edits'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCategorizeCurrentListBySheetTitles}
                        disabled={pullingSheet || !workbook}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer disabled:opacity-60"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Categorize Current List by Sheet Titles</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setConfirmingPushAll(true);
                          setConfirmingApplyPull(false);
                          setConfirmingGenerate(false);
                        }}
                        disabled={pushingAll || !effectiveWorkbook}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-xs font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer disabled:opacity-60"
                      >
                        <ArrowUpFromLine className="w-3.5 h-3.5" />
                        <span>
                          {pulledWorkbook
                            ? 'Push Categorized / Edited Tabs to Sheet'
                            : 'Push App Workbook Back to Sheet'}
                        </span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-600 dark:text-gray-300 bg-white/70 dark:bg-gray-900/60 rounded border border-gray-200 dark:border-gray-800 px-2.5 py-1.5">
                      <span className="font-semibold text-gray-700 dark:text-gray-200">
                        Auto-Categorize Mode:
                      </span>
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="categorizeMode"
                          checked={categorizeMode === 'fill_unassigned'}
                          onChange={() => setCategorizeMode('fill_unassigned')}
                        />
                        <span>Keep sheet rows &amp; place missing sources into sheet titles</span>
                      </label>
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="categorizeMode"
                          checked={categorizeMode === 'recategorize_all'}
                          onChange={() => setCategorizeMode('recategorize_all')}
                        />
                        <span>Re-categorize entire unique list by sheet titles</span>
                      </label>
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={categorizeKeywordsToo}
                          onChange={(e) => setCategorizeKeywordsToo(e.target.checked)}
                        />
                        <span>Group Keywords &amp; Rules by sheet titles</span>
                      </label>
                    </div>
                  </div>

                  {/* Categorization Breakdown Summary */}
                  {categorizeReport && (
                    <div className="rounded-lg border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/30 p-3 text-xs space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-indigo-900 dark:text-indigo-200">
                          Categorized Across {categorizeReport.perTabSummary.length} Sheet Titles (
                          {categorizeReport.assignedCount} assigned · {categorizeReport.keptExistingCount} kept · {categorizeReport.keywordsCategorizedCount} keyword rules grouped)
                        </span>
                      </div>
                      <div className="max-h-32 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {categorizeReport.perTabSummary.map((item) => (
                          <div
                            key={item.tabTitle}
                            className="flex items-center justify-between gap-2 rounded bg-white/80 dark:bg-gray-900/70 px-2 py-1 border border-indigo-100 dark:border-indigo-900/60"
                          >
                            <span className="truncate font-medium text-gray-800 dark:text-gray-200">
                              {item.tabTitle}
                            </span>
                            <span className="shrink-0 text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">
                              {item.totalCount} ({item.existingCount} + {item.assignedCount})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Confirm Push Back to Sheet */}
                  {confirmingPushAll && (pulledWorkbook || effectiveWorkbook) && (
                    <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs space-y-2">
                      <p className="font-semibold text-amber-900 dark:text-amber-200">
                        Confirm Writing Categorized Tabs to &ldquo;{loadedSheet.title}&rdquo;
                      </p>
                      <p className="text-amber-800 dark:text-amber-300">
                        This updates <code>00. Summary</code>, all{' '}
                        {(pulledWorkbook || effectiveWorkbook)!.categories.length} category tabs matching each sheet title, and{' '}
                        <code>{(pulledWorkbook || effectiveWorkbook)!.keywordTabTitle || KEYWORD_TAB_TITLE}</code> in Google Sheets.
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePushAllTabsToSheet}
                          disabled={pushingAll}
                          className="rounded bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700 cursor-pointer disabled:opacity-60"
                        >
                          {pushingAll ? 'Updating Tabs...' : 'Confirm & Push All Tabs'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingPushAll(false)}
                          disabled={pushingAll}
                          className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 font-medium text-gray-700 dark:text-gray-200 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Per-Tab Diff Results & Apply Pull Confirmation */}
                  {pulledDiff && (
                    <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3 text-xs space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold">
                          Comparison Result ({pulledMatchedTabsCount} matched sheet tabs inspected)
                        </span>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            +{pulledDiff.totalAdded} added
                          </span>
                          <span className="text-red-700 dark:text-red-400 font-semibold">
                            -{pulledDiff.totalRemoved} removed
                          </span>
                          <span className="text-amber-700 dark:text-amber-400 font-semibold">
                            ~{pulledDiff.totalModified} edited
                          </span>
                        </div>
                      </div>

                      {pulledDiff.changedTabs.length === 0 ? (
                        <p className="text-emerald-700 dark:text-emerald-400">
                          ✓ All {pulledMatchedTabsCount} workbook tabs already match the live app source &amp; keyword lists.
                        </p>
                      ) : (
                        <>
                          <div className="max-h-40 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800 rounded border border-gray-200 dark:border-gray-800">
                            {pulledDiff.changedTabs.map((tab) => (
                              <div key={tab.tabTitle} className="p-2 space-y-1">
                                <div className="flex items-center justify-between font-semibold">
                                  <span>{tab.tabTitle}</span>
                                  <span className="text-[11px] text-gray-500">
                                    +{tab.added} · -{tab.removed} · ~{tab.modified}
                                  </span>
                                </div>
                                {tab.addedLabels.slice(0, 4).map((l, i) => (
                                  <div key={`a-${i}`} className="text-emerald-700 dark:text-emerald-400 truncate">
                                    + {l}
                                  </div>
                                ))}
                                {tab.modifiedLabels.slice(0, 4).map((l, i) => (
                                  <div key={`m-${i}`} className="text-amber-700 dark:text-amber-400 truncate">
                                    ~ {l}
                                  </div>
                                ))}
                                {tab.removedLabels.slice(0, 4).map((l, i) => (
                                  <div key={`r-${i}`} className="text-red-700 dark:text-red-400 truncate">
                                    - {l}
                                  </div>
                                ))}
                                {tab.addedLabels.length +
                                  tab.modifiedLabels.length +
                                  tab.removedLabels.length >
                                  12 && (
                                  <div className="text-gray-400 italic">
                                    ...and additional edits in this tab
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          {!confirmingApplyPull ? (
                            <div className="flex flex-wrap justify-end gap-2">
                              {categorizeReport && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmingPushAll(true);
                                    setConfirmingApplyPull(false);
                                  }}
                                  className="rounded-lg border border-amber-500 bg-amber-50 dark:bg-amber-950/50 px-3 py-1.5 font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-100 cursor-pointer"
                                >
                                  Push Categorized Rows to Google Sheet
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => setConfirmingApplyPull(true)}
                                className="rounded-lg bg-emerald-600 px-3.5 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                              >
                                Apply Manual Sheet Edits to Live List
                              </button>
                            </div>
                          ) : (
                            <div className="rounded-md border border-blue-300 dark:border-sky-700 bg-blue-50 dark:bg-sky-950/40 p-2.5 space-y-2">
                              <p className="font-semibold text-blue-900 dark:text-sky-200">
                                Confirm Updating Live App Catalog &amp; Keyword Workbook
                              </p>
                              <p className="text-blue-800 dark:text-sky-300">
                                This saves your sheet categories, additions, edits, and deletions (+{pulledDiff.totalAdded}, -{pulledDiff.totalRemoved}, ~{pulledDiff.totalModified}) to the active app database and updates the exported Markdown lists immediately.
                              </p>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={handleApplyPulledEdits}
                                  disabled={applyingPull}
                                  className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                                >
                                  {applyingPull ? 'Saving Synced List...' : 'Confirm & Save Changes'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmingApplyPull(false)}
                                  disabled={applyingPull}
                                  className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 font-medium text-gray-700 dark:text-gray-200 cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
