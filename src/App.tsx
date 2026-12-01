import { useState, useEffect, useCallback, useMemo } from 'react';
import Nav from './components/Nav';
import ArticleList from './components/ArticleList';
import SheetsSyncModal from './components/SheetsSyncModal';
import { Article, FeedCategory, ArticlesResponse } from './types';
import { useSharedTraining } from './hooks/useSharedTraining';

export default function App() {
  const [category, setCategory] = useState<FeedCategory>(() => {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    if (hash === 'japan') return 'japan';
    if (hash === 'korea') return 'korea';
    if (hash === 'global') return 'global';
    if (hash === 'all') return 'all';
    // Default to 'taiwan'
    return 'taiwan';
  });

  const [articles, setArticles] = useState<Article[]>([]);
  const [failedFeedCount, setFailedFeedCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const shared = useSharedTraining();
  const [sheetsModalOpen, setSheetsModalOpen] = useState(false);
  const [domainInput, setDomainInput] = useState('');
  const [domainError, setDomainError] = useState<string | null>(null);
  const [domainSaving, setDomainSaving] = useState(false);

  useEffect(() => {
    setDomainInput(shared.allowedDomain);
  }, [shared.allowedDomain]);

  const handleSaveCompanyDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    setDomainError(null);
    setDomainSaving(true);
    try {
      const errMsg = await shared.updateCompanyDomain(domainInput);
      if (errMsg) {
        setDomainError(errMsg);
      }
    } finally {
      setDomainSaving(false);
    }
  };

  const fetchCategoryArticles = useCallback(async (cat: FeedCategory) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/articles?category=${cat}`);
      if (!res.ok) {
        throw new Error(`Failed to load articles (HTTP ${res.status})`);
      }
      const data: ArticlesResponse = await res.json();
      setArticles(data.articles || []);
      setFailedFeedCount(data.failedFeedCount || 0);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Unable to fetch feeds at this moment.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategoryArticles(category);
    window.history.replaceState(null, '', `#/${category}`);
  }, [category, fetchCategoryArticles]);

  const pageTitle = useMemo(() => {
    switch (category) {
      case 'taiwan':
        return 'Taiwan Offshore Wind';
      case 'japan':
        return 'Japan Offshore Wind';
      case 'korea':
        return 'Korea Offshore Wind';
      case 'global':
        return 'Global Offshore Wind News';
      case 'all':
      default:
        return 'News Digest';
    }
  }, [category]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col font-sans transition-colors">
      <Nav
        currentCategory={category}
        onSelectCategory={setCategory}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenSheetsSync={() => setSheetsModalOpen(true)}
        user={shared.user}
        authReady={shared.authReady}
        authBusy={shared.authBusy}
        workspaceStatus={shared.workspaceStatus}
        allowedDomain={shared.allowedDomain}
        onSignIn={shared.handleSignIn}
        onSignOut={shared.handleSignOut}
      />

      <main className="max-w-2xl mx-auto p-6 w-full flex-1">
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-50">{pageTitle}</h1>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          {loading
            ? 'Loading articles from the last 7 days...'
            : `Showing ${articles.length} article${articles.length === 1 ? '' : 's'} from the last 7 days`}
        </p>

        {shared.authError && (
          <p className="text-xs text-red-600 dark:text-red-400 mb-4">⚠️ {shared.authError}</p>
        )}

        {shared.syncError && (
          <p className="text-xs text-red-600 dark:text-red-400 mb-4">⚠️ {shared.syncError}</p>
        )}

        {shared.workspaceStatus === 'unauthorized' && shared.user && (
          <div className="mb-5 rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/30 p-3 text-xs text-rose-800 dark:text-rose-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              {!shared.user.emailVerified ? (
                <>
                  Signed in as <strong>{shared.user.email}</strong>, but this account&apos;s email is not marked verified by Google Sign-In. Browsing in local browser mode.
                </>
              ) : (
                <>
                  Signed in as <strong>{shared.user.email}</strong>. The workspace admin (<code>Patrickyeh12@gmail.com</code>) has not enabled{' '}
                  <code>@{shared.user.email?.split('@')[1]?.toLowerCase()}</code> yet, or another company domain is configured. Sign in once with{' '}
                  <code>Patrickyeh12@gmail.com</code> to set the Company Email Domain.
                </>
              )}
            </span>
            <button
              type="button"
              onClick={shared.handleSignOut}
              className="rounded border border-rose-300 dark:border-rose-700 bg-white dark:bg-gray-900 px-2.5 py-1 font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer"
            >
              Switch Account
            </button>
          </div>
        )}

        {shared.workspaceStatus === 'uninitialized' && shared.user && (
          <div className="mb-5 rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-800 dark:text-amber-200">
            The shared company workspace has not been initialized by the administrator yet. Browsing in local browser mode.
          </div>
        )}

        {shared.isBootstrapAdmin &&
          shared.workspaceStatus === 'connected' &&
          !shared.allowedDomain && (
            <form
              onSubmit={handleSaveCompanyDomain}
              className="mb-5 rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/30 p-3.5 text-xs space-y-2"
            >
              <div className="font-semibold text-gray-900 dark:text-gray-100">
                Set Your Company Email Domain for Shared Team Memory
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                Enter your company domain (e.g. <code>yourcompany.com</code>). Every verified teammate who signs in with <code>@yourcompany.com</code> will share the same Likes, Dislikes, and learned keyword weights across all devices.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  placeholder="yourcompany.com"
                  className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1 text-xs text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={domainSaving}
                  className="rounded bg-gray-900 dark:bg-gray-100 px-3 py-1 font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 cursor-pointer disabled:opacity-60"
                >
                  {domainSaving ? 'Saving...' : 'Save Company Domain'}
                </button>
              </div>
              {domainError && (
                <p className="text-red-600 dark:text-red-400">⚠️ {domainError}</p>
              )}
            </form>
          )}

        {failedFeedCount > 0 && (
          <p className="text-sm text-amber-600 dark:text-amber-400 mb-4">
            ⚠️ {failedFeedCount} source{failedFeedCount === 1 ? '' : 's'} could not be loaded right now.
          </p>
        )}

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 mb-4">
            ⚠️ {error}
          </p>
        )}

        {loading ? (
          <div className="space-y-4 pt-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse border border-gray-200 dark:border-gray-800 rounded-lg p-4 shadow-sm">
                <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-100 dark:bg-gray-800/70 rounded w-1/3 mb-3" />
                <div className="h-4 bg-gray-100 dark:bg-gray-800/70 rounded w-full" />
              </div>
            ))}
          </div>
        ) : (
          <ArticleList
            articles={articles}
            training={shared.training}
            pendingVoteIds={shared.pendingVoteIds}
            workspaceStatus={shared.workspaceStatus}
            allowedDomain={shared.allowedDomain}
            isBootstrapAdmin={shared.isBootstrapAdmin}
            authBusy={shared.authBusy}
            onVote={shared.castVote}
            onRemoveWeight={shared.removeWeightKey}
            onResetTraining={shared.resetTraining}
            onImportTraining={shared.importTraining}
            onUpdateCompanyDomain={shared.updateCompanyDomain}
            onSignIn={shared.handleSignIn}
          />
        )}
      </main>

      <SheetsSyncModal
        isOpen={sheetsModalOpen}
        onClose={() => setSheetsModalOpen(false)}
        articles={articles}
        currentCategory={category}
      />
    </div>
  );
}
