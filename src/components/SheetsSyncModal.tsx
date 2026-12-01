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
} from 'lucide-react';
import {
  connectGoogleWorkspace,
  clearWorkspaceAccessToken,
  subscribeWorkspaceAccessToken,
} from '../firebase';
import {
  Article,
  FeedCategory,
  FeedSourceRow,
  SourcesResponse,
} from '../types';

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

type SyncMode = 'append' | 'replace';
type PreviewTab = 'sources' | 'articles';

function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch) return urlMatch[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

function normalizeUrlForCompare(raw: string): string {
  const trimmed = raw.trim();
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

function escapeSheetTitle(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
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
  const [catalogLoading, setCatalogLoading] = useState(false);

  const [previewTab, setPreviewTab] = useState<PreviewTab>('sources');
  const [previewSearch, setPreviewSearch] = useState('');
  const [includeIndexedPortals, setIncludeIndexedPortals] = useState(true);
  const [includeArticlesTab, setIncludeArticlesTab] = useState(true);

  const [driveFiles, setDriveFiles] = useState<DriveSpreadsheetFile[]>([]);
  const [driveLoading, setDriveLoading] = useState(false);
  const [driveFilter, setDriveFilter] = useState('');

  const [sheetInput, setSheetInput] = useState('');
  const [loadedSheet, setLoadedSheet] = useState<LoadedSpreadsheet | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>('');
  const [newTabName, setNewTabName] = useState('');
  const [creatingTab, setCreatingTab] = useState(false);

  const [confirmingGenerate, setConfirmingGenerate] = useState(false);
  const [creatingSheet, setCreatingSheet] = useState(false);

  const [existingRows, setExistingRows] = useState<string[][]>([]);
  const [loadingTabData, setLoadingTabData] = useState(false);

  const [syncMode, setSyncMode] = useState<SyncMode>('append');
  const [confirmingWrite, setConfirmingWrite] = useState(false);
  const [writing, setWriting] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    return subscribeWorkspaceAccessToken((token) => {
      setAccessToken(token);
    });
  }, []);

  // Load master sources catalog from backend whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setSuccessInfo(null);
    setConfirmingWrite(false);
    setConfirmingGenerate(false);

    if (catalog.length === 0) {
      setCatalogLoading(true);
      fetch('/api/sources')
        .then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return (await res.json()) as SourcesResponse;
        })
        .then((data) => {
          setCatalog(data.sources || []);
        })
        .catch((err) => {
          setError(err?.message || 'Failed to load master news sources.');
        })
        .finally(() => {
          setCatalogLoading(false);
        });
    }
  }, [isOpen, catalog.length]);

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

  const fetchTabValues = useCallback(
    async (spreadsheetId: string, tabTitle: string, token: string) => {
      setLoadingTabData(true);
      setError(null);
      setConfirmingWrite(false);
      try {
        const range = encodeURIComponent(`${escapeSheetTitle(tabTitle)}!A1:Z1000`);
        const res = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        if (!res.ok) {
          handleApiError(res.status, data?.error?.message);
        }
        setExistingRows(Array.isArray(data.values) ? data.values : []);
      } catch (err: any) {
        setError(err?.message || 'Unable to read worksheet contents.');
        setExistingRows([]);
      } finally {
        setLoadingTabData(false);
      }
    },
    [handleApiError]
  );

  const loadSpreadsheetById = useCallback(
    async (spreadsheetId: string) => {
      if (!accessToken) {
        setError('Please sign in with Google first.');
        return;
      }
      setError(null);
      setSuccessInfo(null);
      setConfirmingWrite(false);
      setConfirmingGenerate(false);
      setLoadingTabData(true);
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

        const preferredTab =
          tabs.find((t) => /mi_sources|sources/i.test(t.title))?.title ||
          tabs[0]?.title ||
          '';
        setSelectedTab(preferredTab);
        if (preferredTab) {
          await fetchTabValues(data.spreadsheetId, preferredTab, accessToken);
        }
      } catch (err: any) {
        setError(err?.message || 'Unable to load spreadsheet metadata.');
        setLoadedSheet(null);
      } finally {
        setLoadingTabData(false);
      }
    },
    [accessToken, fetchTabValues, handleApiError]
  );

  const handleLoadFromInput = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractSpreadsheetId(sheetInput);
    if (!id) {
      setError('Paste a valid Google Sheets URL or Spreadsheet ID.');
      return;
    }
    await loadSpreadsheetById(id);
  };

  const targetSources = useMemo(() => {
    return includeIndexedPortals
      ? catalog
      : catalog.filter((s) => s.kind === 'feed');
  }, [catalog, includeIndexedPortals]);

  const filteredPreviewSources = useMemo(() => {
    const q = previewSearch.trim().toLowerCase();
    if (!q) return targetSources;
    return targetSources.filter(
      (s) =>
        s.category.toLowerCase().includes(q) ||
        s.website.toLowerCase().includes(q) ||
        s.links.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [targetSources, previewSearch]);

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

  const styleSheetHeader = useCallback(
    async (
      spreadsheetId: string,
      sheetId: number,
      columnCount: number,
      token: string
    ) => {
      await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requests: [
              {
                repeatCell: {
                  range: {
                    sheetId,
                    startRowIndex: 0,
                    endRowIndex: 1,
                    startColumnIndex: 0,
                    endColumnIndex: columnCount,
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
                    sheetId,
                    gridProperties: { frozenRowCount: 1 },
                  },
                  fields: 'gridProperties.frozenRowCount',
                },
              },
            ],
          }),
        }
      );
    },
    []
  );

  const handleGenerateNewGoogleSheet = async () => {
    if (!accessToken) return;
    setError(null);
    setSuccessInfo(null);
    setCreatingSheet(true);

    const sourcesTabTitle = 'Master Sources';
    const resultsTabTitle = `Results (${currentCategory.toUpperCase()})`;
    const shouldIncludeArticles = includeArticlesTab && articles.length > 0;

    try {
      const sheetDefs = [{ properties: { title: sourcesTabTitle } }];
      if (shouldIncludeArticles) {
        sheetDefs.push({ properties: { title: resultsTabTitle } });
      }

      const createRes = await fetch(
        'https://sheets.googleapis.com/v4/spreadsheets',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            properties: {
              title: `Offshore Wind News - Feeds & Results (${new Date()
                .toISOString()
                .slice(0, 10)})`,
            },
            sheets: sheetDefs,
          }),
        }
      );
      const created = await createRes.json();
      if (!createRes.ok) {
        handleApiError(createRes.status, created?.error?.message);
      }

      const spreadsheetId: string = created.spreadsheetId;
      const spreadsheetUrl: string =
        created.spreadsheetUrl ||
        `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;

      // Populate Tab 1: Master Sources
      const sourceValues = [
        ['Category', 'Website', 'Links', 'Description'],
        ...targetSources.map((s) => [
          s.category,
          s.website,
          s.links,
          s.description,
        ]),
      ];
      const sourcesRange = encodeURIComponent(
        `${escapeSheetTitle(sourcesTabTitle)}!A1`
      );
      const putSourcesRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${sourcesRange}?valueInputOption=USER_ENTERED`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ values: sourceValues }),
        }
      );
      const putSourcesData = await putSourcesRes.json();
      if (!putSourcesRes.ok) {
        handleApiError(putSourcesRes.status, putSourcesData?.error?.message);
      }

      const sourcesSheetId = created.sheets?.[0]?.properties?.sheetId;
      if (typeof sourcesSheetId === 'number') {
        await styleSheetHeader(spreadsheetId, sourcesSheetId, 4, accessToken);
      }

      // Populate Tab 2: Fetched Article Results (if enabled)
      if (shouldIncludeArticles) {
        const articleValues = [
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
        ];
        const resultsRange = encodeURIComponent(
          `${escapeSheetTitle(resultsTabTitle)}!A1`
        );
        const putResultsRes = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${resultsRange}?valueInputOption=USER_ENTERED`,
          {
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ values: articleValues }),
          }
        );
        const putResultsData = await putResultsRes.json();
        if (!putResultsRes.ok) {
          handleApiError(putResultsRes.status, putResultsData?.error?.message);
        }

        const resultsSheetId = created.sheets?.[1]?.properties?.sheetId;
        if (typeof resultsSheetId === 'number') {
          await styleSheetHeader(spreadsheetId, resultsSheetId, 7, accessToken);
        }
      }

      setConfirmingGenerate(false);
      setSheetInput(spreadsheetUrl);
      await loadDriveSpreadsheets(accessToken);
      await loadSpreadsheetById(spreadsheetId);
      setSuccessInfo({
        message: shouldIncludeArticles
          ? `Generated a new Google Sheet with ${targetSources.length} source rows and ${articles.length} fetched article results.`
          : `Generated a new Google Sheet with ${targetSources.length} master source rows.`,
        url: spreadsheetUrl,
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to generate Google Sheet.');
    } finally {
      setCreatingSheet(false);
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
      if (!res.ok) {
        handleApiError(res.status, data?.error?.message);
      }
      setNewTabName('');
      await loadSpreadsheetById(loadedSheet.spreadsheetId);
      setSelectedTab(trimmed);
      await fetchTabValues(loadedSheet.spreadsheetId, trimmed, accessToken);
      setSyncMode('replace');
    } catch (err: any) {
      setError(err?.message || 'Failed to create worksheet tab.');
    } finally {
      setCreatingTab(false);
    }
  };

  // Compute diff between existingRows in selected tab and targetSources
  const diffSummary = useMemo(() => {
    const nonEmptyRows = existingRows.filter((row) =>
      row.some((cell) => String(cell || '').trim().length > 0)
    );
    const headerRow = nonEmptyRows[0] || [];
    const linkColIdx = Math.max(
      0,
      headerRow.findIndex((h) => /link|url/i.test(String(h || '')))
    );
    const actualLinkCol = headerRow.some((h) => /link|url/i.test(String(h || '')))
      ? linkColIdx
      : 2;
    const hasHeader = headerRow.some((h) =>
      /category|website|links?/i.test(String(h || ''))
    );
    const dataRows = hasHeader ? nonEmptyRows.slice(1) : nonEmptyRows;

    const existingUrlSet = new Set<string>();
    for (const row of dataRows) {
      const rawCell = String(row[actualLinkCol] || '');
      const matches = rawCell.match(/https?:\/\/[^\s)]+/gi) || [rawCell];
      for (const m of matches) {
        const norm = normalizeUrlForCompare(m);
        if (norm) existingUrlSet.add(norm);
      }
    }

    const missingSources = targetSources.filter((src) => {
      const norm = normalizeUrlForCompare(src.links);
      return norm && !existingUrlSet.has(norm);
    });

    const missingDescriptionHeader =
      hasHeader && !headerRow.some((h) => /desc/i.test(String(h || '')));

    return {
      totalExistingRows: nonEmptyRows.length,
      existingDataRows: dataRows.length,
      hasHeader,
      headerRow,
      missingDescriptionHeader,
      missingSources,
    };
  }, [existingRows, targetSources]);

  const executeWriteToSheet = async () => {
    if (!accessToken || !loadedSheet || !selectedTab) return;
    setWriting(true);
    setError(null);
    setSuccessInfo(null);

    const spreadsheetId = loadedSheet.spreadsheetId;
    const tabObj = loadedSheet.tabs.find((t) => t.title === selectedTab);
    const quotedTab = escapeSheetTitle(selectedTab);

    try {
      if (syncMode === 'append') {
        if (diffSummary.totalExistingRows === 0) {
          const values = [
            ['Category', 'Website', 'Links', 'Description'],
            ...targetSources.map((s) => [
              s.category,
              s.website,
              s.links,
              s.description,
            ]),
          ];
          const range = encodeURIComponent(`${quotedTab}!A1`);
          const res = await fetch(
            `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?valueInputOption=USER_ENTERED`,
            {
              method: 'PUT',
              headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ values }),
            }
          );
          const data = await res.json();
          if (!res.ok) handleApiError(res.status, data?.error?.message);

          setSuccessInfo({
            message: `Wrote header and ${targetSources.length} source rows to "${selectedTab}".`,
            url: loadedSheet.spreadsheetUrl,
          });
        } else {
          if (diffSummary.missingDescriptionHeader) {
            const d1Range = encodeURIComponent(`${quotedTab}!D1`);
            const headerRes = await fetch(
              `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${d1Range}?valueInputOption=USER_ENTERED`,
              {
                method: 'PUT',
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ values: [['Description']] }),
              }
            );
            const hData = await headerRes.json();
            if (!headerRes.ok) handleApiError(headerRes.status, hData?.error?.message);
          }

          if (diffSummary.missingSources.length > 0) {
            const values = diffSummary.missingSources.map((s) => [
              s.category,
              s.website,
              s.links,
              s.description,
            ]);
            const range = encodeURIComponent(`${quotedTab}!A:D`);
            const appendRes = await fetch(
              `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
              {
                method: 'POST',
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ values }),
              }
            );
            const aData = await appendRes.json();
            if (!appendRes.ok) handleApiError(appendRes.status, aData?.error?.message);
          }

          setSuccessInfo({
            message: `Appended ${diffSummary.missingSources.length} new source rows to "${selectedTab}" while keeping all ${diffSummary.existingDataRows} existing rows intact.`,
            url: loadedSheet.spreadsheetUrl,
          });
        }
      } else {
        const clearRange = encodeURIComponent(`${quotedTab}!A1:Z2000`);
        const clearRes = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${clearRange}:clear`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          }
        );
        const clearData = await clearRes.json();
        if (!clearRes.ok) handleApiError(clearRes.status, clearData?.error?.message);

        const values = [
          ['Category', 'Website', 'Links', 'Description'],
          ...targetSources.map((s) => [
            s.category,
            s.website,
            s.links,
            s.description,
          ]),
        ];
        const updateRange = encodeURIComponent(`${quotedTab}!A1`);
        const updateRes = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${updateRange}?valueInputOption=USER_ENTERED`,
          {
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ values }),
          }
        );
        const updateData = await updateRes.json();
        if (!updateRes.ok) handleApiError(updateRes.status, updateData?.error?.message);

        if (tabObj) {
          await styleSheetHeader(spreadsheetId, tabObj.sheetId, 4, accessToken);
        }

        setSuccessInfo({
          message: `Replaced "${selectedTab}" with ${targetSources.length} formatted master source rows.`,
          url: loadedSheet.spreadsheetUrl,
        });
      }

      setConfirmingWrite(false);
      await fetchTabValues(spreadsheetId, selectedTab, accessToken);
    } catch (err: any) {
      setError(err?.message || 'Failed to update Google Sheet.');
    } finally {
      setWriting(false);
    }
  };

  const filteredDriveFiles = useMemo(() => {
    const q = driveFilter.trim().toLowerCase();
    if (!q) return driveFiles;
    return driveFiles.filter((f) => f.name.toLowerCase().includes(q));
  }, [driveFiles, driveFilter]);

  if (!isOpen) return null;

  const activeFeedCount = catalog.filter((c) => c.kind === 'feed').length;
  const portalCount = catalog.filter((c) => c.kind === 'indexed_portal').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-xl text-gray-900 dark:text-gray-100"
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
                Review Feeds &amp; Generate Google Sheet
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {catalogLoading
                  ? 'Loading master sources catalog...'
                  : `${activeFeedCount} active feeds + ${portalCount} indexed portals · ${articles.length} loaded articles (${currentCategory.toUpperCase()})`}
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
              <a
                href={successInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-emerald-600 px-3 py-1 font-semibold text-white hover:bg-emerald-700"
              >
                <span>Open &amp; Review in Google Sheets</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Always-visible in-app Review Table */}
          <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-950/50 p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setPreviewTab('sources')}
                  className={`rounded px-2.5 py-1 font-medium cursor-pointer transition-colors ${
                    previewTab === 'sources'
                      ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  All Sources ({targetSources.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('articles')}
                  className={`rounded px-2.5 py-1 font-medium cursor-pointer transition-colors ${
                    previewTab === 'articles'
                      ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  Feed Results ({articles.length})
                </button>
              </div>

              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={previewSearch}
                  onChange={(e) => setPreviewSearch(e.target.value)}
                  placeholder={
                    previewTab === 'sources'
                      ? 'Filter sources by category, name, URL...'
                      : 'Filter loaded articles...'
                  }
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
                    setConfirmingWrite(false);
                    setConfirmingGenerate(false);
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
                  Include <strong>Results ({currentCategory.toUpperCase()})</strong> tab ({articles.length} articles) when generating a new sheet
                </span>
              </label>
            </div>

            <div className="max-h-52 overflow-y-auto rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              {previewTab === 'sources' ? (
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-800 text-white sticky top-0">
                    <tr>
                      <th className="px-2.5 py-1.5 w-8">#</th>
                      <th className="px-2.5 py-1.5">Category</th>
                      <th className="px-2.5 py-1.5">Website</th>
                      <th className="px-2.5 py-1.5">Links</th>
                      <th className="px-2.5 py-1.5">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {filteredPreviewSources.map((row, idx) => (
                      <tr
                        key={`${row.category}-${row.links}-${idx}`}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/40"
                      >
                        <td className="px-2.5 py-1.5 text-gray-400">{idx + 1}</td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-medium">
                          {row.category}
                        </td>
                        <td className="px-2.5 py-1.5">{row.website}</td>
                        <td className="px-2.5 py-1.5 max-w-[180px] truncate">
                          <a
                            href={row.links}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-sky-400 hover:underline"
                          >
                            {row.links}
                          </a>
                        </td>
                        <td className="px-2.5 py-1.5 text-gray-600 dark:text-gray-400">
                          {row.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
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
                      <tr
                        key={art.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/40"
                      >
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

          {/* Google Sign-In or Generate / Sync Controls */}
          {!accessToken ? (
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/60 p-4 text-center space-y-2.5">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Sign in with Google to Generate or Update Your Google Sheet
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
                With your permission, this creates a new Google Sheet containing the feeds and article results above, or updates your existing spreadsheet (such as <code className="px-1 py-0.5 rounded bg-gray-200 dark:bg-gray-800">MI_sources</code>).
              </p>
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={handleConnectGoogle}
                  disabled={authLoading}
                  className="gsi-material-button inline-flex items-center gap-3 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 shadow-xs hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer disabled:opacity-60"
                >
                  <span className="gsi-material-button-icon w-5 h-5 block shrink-0">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                    >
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
                      <path fill="none" d="M0 0h48v48H0z" />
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
              {/* Quick Generate New Google Sheet Card */}
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      Option A: Generate a Brand-New Google Sheet to Review
                    </div>
                    <p className="text-[11px] text-emerald-800 dark:text-emerald-300/90">
                      Creates a formatted spreadsheet in your Google Drive with <strong>{targetSources.length} sources</strong>
                      {includeArticlesTab && articles.length > 0
                        ? ` and ${articles.length} loaded article results`
                        : ''}
                      .
                    </p>
                  </div>
                  {!confirmingGenerate && (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmingGenerate(true);
                        setConfirmingWrite(false);
                      }}
                      disabled={creatingSheet || catalogLoading}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Generate Google Sheet</span>
                    </button>
                  )}
                </div>

                {confirmingGenerate && (
                  <div className="rounded-md border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 p-3 text-xs space-y-2">
                    <p className="font-semibold text-amber-900 dark:text-amber-200">
                      Confirm Creating New Google Sheet in Your Drive
                    </p>
                    <p className="text-amber-800 dark:text-amber-300">
                      This will create a new spreadsheet titled &ldquo;Offshore Wind News - Feeds &amp; Results&rdquo; with tab &ldquo;Master Sources&rdquo; ({targetSources.length} rows)
                      {includeArticlesTab && articles.length > 0
                        ? ` and tab "Results (${currentCategory.toUpperCase()})" (${articles.length} rows)`
                        : ''}
                      .
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleGenerateNewGoogleSheet}
                        disabled={creatingSheet}
                        className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                      >
                        {creatingSheet
                          ? 'Generating Google Sheet...'
                          : 'Confirm & Create Google Sheet'}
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

              {/* Option B: Update Existing Google Sheet */}
              <div className="space-y-2.5 pt-1 border-t border-gray-200 dark:border-gray-800">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Option B: Update an Existing Google Sheet (paste link or pick from Drive)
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
                    disabled={loadingTabData}
                    className="rounded-lg bg-gray-900 dark:bg-gray-100 px-3 py-1.5 text-xs font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 cursor-pointer disabled:opacity-60"
                  >
                    Load Sheet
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
                      title="Refresh Google Drive list"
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
                      No matching Google Sheets found. Paste a link above or use Option A to generate one.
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
                              void loadSpreadsheetById(file.id);
                            }}
                            className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-sky-950/60 text-blue-800 dark:text-sky-200 font-semibold'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200'
                            }`}
                          >
                            <span className="truncate">{file.name}</span>
                            <span className="text-[11px] text-gray-400 shrink-0">
                              {isSelected ? 'Loaded' : 'Select'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Selected Sheet Tab Diff & Confirmation */}
              {loadedSheet && (
                <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3.5 space-y-3 bg-gray-50/70 dark:bg-gray-950/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-gray-900 dark:text-gray-100">
                      Worksheet Tab in &ldquo;{loadedSheet.title}&rdquo;
                    </div>
                    <a
                      href={loadedSheet.spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-sky-400 hover:underline"
                    >
                      <span>View in Sheets</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={selectedTab}
                      onChange={(e) => {
                        const nextTab = e.target.value;
                        setSelectedTab(nextTab);
                        void fetchTabValues(loadedSheet.spreadsheetId, nextTab, accessToken);
                      }}
                      className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1 text-xs text-gray-900 dark:text-gray-100"
                    >
                      {loadedSheet.tabs.map((tab) => (
                        <option key={tab.sheetId} value={tab.title}>
                          {tab.title}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-1.5 ml-auto">
                      <input
                        type="text"
                        value={newTabName}
                        onChange={(e) => setNewTabName(e.target.value)}
                        placeholder="New tab name..."
                        className="w-36 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleCreateNewTab}
                        disabled={creatingTab || !newTabName.trim()}
                        className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2.5 py-1 text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer disabled:opacity-50"
                      >
                        {creatingTab ? 'Adding...' : '+ Add Tab'}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1 border-t border-gray-200 dark:border-gray-800 text-xs">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="syncMode"
                        checked={syncMode === 'append'}
                        onChange={() => {
                          setSyncMode('append');
                          setConfirmingWrite(false);
                        }}
                      />
                      <span className="font-medium">
                        Append Missing Sources Only (keeps existing rows)
                      </span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="syncMode"
                        checked={syncMode === 'replace'}
                        onChange={() => {
                          setSyncMode('replace');
                          setConfirmingWrite(false);
                        }}
                      />
                      <span className="font-medium">
                        Replace Tab with Full Master List
                      </span>
                    </label>
                  </div>

                  {loadingTabData ? (
                    <p className="text-xs text-gray-500">
                      Reading current rows from &ldquo;{selectedTab}&rdquo;...
                    </p>
                  ) : (
                    <div className="rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3 text-xs space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold">
                          {syncMode === 'append'
                            ? `Diff: ${diffSummary.missingSources.length} new source${
                                diffSummary.missingSources.length === 1 ? '' : 's'
                              } to append`
                            : `Overwrite: ${targetSources.length} master rows will replace ${diffSummary.totalExistingRows} existing row(s)`}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">
                          Existing data rows: {diffSummary.existingDataRows}
                        </span>
                      </div>
                      {syncMode === 'append' && diffSummary.missingDescriptionHeader && (
                        <p className="text-amber-700 dark:text-amber-300">
                          • Column D header <code>Description</code> will also be added to row 1.
                        </p>
                      )}
                      {syncMode === 'append' &&
                        diffSummary.missingSources.length === 0 &&
                        !diffSummary.missingDescriptionHeader && (
                          <p className="text-emerald-700 dark:text-emerald-400">
                            ✓ All {targetSources.length} master sources are already present in &ldquo;{selectedTab}&rdquo;.
                          </p>
                        )}
                    </div>
                  )}

                  {confirmingWrite ? (
                    <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs space-y-2.5">
                      <p className="font-semibold text-amber-900 dark:text-amber-200">
                        Confirm Update to &ldquo;{loadedSheet.title}&rdquo; → Tab &ldquo;{selectedTab}&rdquo;
                      </p>
                      <p className="text-amber-800 dark:text-amber-300">
                        {syncMode === 'append'
                          ? `This will append ${diffSummary.missingSources.length} missing source row(s)${
                              diffSummary.missingDescriptionHeader
                                ? ' and add the "Description" header in cell D1'
                                : ''
                            } while preserving your existing ${diffSummary.existingDataRows} rows.`
                          : `This will clear all ${diffSummary.totalExistingRows} existing row(s) in tab "${selectedTab}" and write ${targetSources.length} formatted source rows. This overwrites the current contents of that tab.`}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={executeWriteToSheet}
                          disabled={writing}
                          className="rounded-md bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                        >
                          {writing
                            ? 'Updating Google Sheet...'
                            : 'Confirm & Update Google Sheet'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingWrite(false)}
                          disabled={writing}
                          className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmingWrite(true);
                          setConfirmingGenerate(false);
                        }}
                        disabled={
                          loadingTabData ||
                          catalogLoading ||
                          (syncMode === 'append' &&
                            diffSummary.missingSources.length === 0 &&
                            !diffSummary.missingDescriptionHeader &&
                            diffSummary.totalExistingRows > 0)
                        }
                        className="rounded-lg bg-gray-900 dark:bg-gray-100 px-4 py-1.5 text-xs font-semibold text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 cursor-pointer disabled:opacity-50"
                      >
                        Review &amp; Update Selected Sheet
                      </button>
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
