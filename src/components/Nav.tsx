import { LogIn, LogOut, Building2, Sun, Moon, FileSpreadsheet } from 'lucide-react';
import { User } from 'firebase/auth';
import { FeedCategory } from '../types';
import { WorkspaceStatus } from '../hooks/useSharedTraining';

interface NavProps {
  currentCategory: FeedCategory;
  onSelectCategory: (category: FeedCategory) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSheetsSync: () => void;
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  workspaceStatus: WorkspaceStatus;
  allowedDomain: string;
  onSignIn: () => void;
  onSignOut: () => void;
}

export default function Nav({
  currentCategory,
  onSelectCategory,
  darkMode,
  onToggleDarkMode,
  onOpenSheetsSync,
  user,
  authReady,
  authBusy,
  workspaceStatus,
  allowedDomain,
  onSignIn,
  onSignOut,
}: NavProps) {
  return (
    <nav className="max-w-2xl mx-auto px-6 pt-6 flex flex-wrap items-center justify-between gap-3 text-sm font-medium w-full">
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => onSelectCategory('all')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'all'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          All
        </button>
        <button
          onClick={() => onSelectCategory('global')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'global'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          Global
        </button>
        <button
          onClick={() => onSelectCategory('taiwan')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'taiwan'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          Taiwan
        </button>
        <button
          onClick={() => onSelectCategory('china')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'china'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          China
        </button>
        <button
          onClick={() => onSelectCategory('japan')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'japan'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          Japan
        </button>
        <button
          onClick={() => onSelectCategory('korea')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'korea'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          Korea
        </button>
        <button
          onClick={() => onSelectCategory('apac')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'apac'
              ? 'font-bold text-gray-900 dark:text-white underline'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          Other APAC
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <button
          type="button"
          onClick={onOpenSheetsSync}
          title="Sync news sources to Google Sheets"
          className="inline-flex items-center gap-1 rounded-md border border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/50 px-2 py-1 font-medium text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Sheets Sync</span>
        </button>

        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center gap-1 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        >
          {darkMode ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-gray-600" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>

        {authReady && (
          <>
            {!user ? (
              <button
                type="button"
                onClick={onSignIn}
                disabled={authBusy}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{authBusy ? 'Signing in...' : 'Company Sign In'}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                {workspaceStatus === 'connected' && (
                  <span
                    title={user.email || ''}
                    className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-medium ${
                      allowedDomain
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/80'
                        : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/80'
                    }`}
                  >
                    <Building2 className="w-3 h-3" />
                    <span>{allowedDomain ? `@${allowedDomain}` : 'Setup Domain'}</span>
                  </span>
                )}
                {workspaceStatus === 'unauthorized' && (
                  <span className="rounded border border-rose-200 dark:border-rose-800/80 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 font-medium text-rose-700 dark:text-rose-300">
                    Domain Not Enabled
                  </span>
                )}
                <span className="text-gray-500 dark:text-gray-400 hidden sm:inline max-w-[140px] truncate">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  disabled={authBusy}
                  title="Sign out"
                  className="inline-flex items-center gap-1 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-0.5 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
}
