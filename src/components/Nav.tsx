import { LogIn, LogOut, Building2 } from 'lucide-react';
import { User } from 'firebase/auth';
import { FeedCategory } from '../types';
import { WorkspaceStatus } from '../hooks/useSharedTraining';

interface NavProps {
  currentCategory: FeedCategory;
  onSelectCategory: (category: FeedCategory) => void;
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
            currentCategory === 'all' ? 'font-bold text-gray-900 underline' : 'text-gray-600'
          }`}
        >
          All
        </button>
        <button
          onClick={() => onSelectCategory('global')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'global' ? 'font-bold text-gray-900 underline' : 'text-gray-600'
          }`}
        >
          Global
        </button>
        <button
          onClick={() => onSelectCategory('taiwan')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'taiwan' ? 'font-bold text-gray-900 underline' : 'text-gray-600'
          }`}
        >
          Taiwan
        </button>
        <button
          onClick={() => onSelectCategory('japan')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'japan' ? 'font-bold text-gray-900 underline' : 'text-gray-600'
          }`}
        >
          Japan
        </button>
        <button
          onClick={() => onSelectCategory('korea')}
          className={`hover:underline cursor-pointer transition-colors ${
            currentCategory === 'korea' ? 'font-bold text-gray-900 underline' : 'text-gray-600'
          }`}
        >
          Korea
        </button>
      </div>

      {authReady && (
        <div className="flex items-center gap-2 text-xs">
          {!user ? (
            <button
              type="button"
              onClick={onSignIn}
              disabled={authBusy}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-2.5 py-1 font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60"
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
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  <Building2 className="w-3 h-3" />
                  <span>{allowedDomain ? `@${allowedDomain}` : 'Setup Domain'}</span>
                </span>
              )}
              {workspaceStatus === 'unauthorized' && (
                <span className="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 font-medium text-rose-700">
                  Domain Not Enabled
                </span>
              )}
              <span className="text-gray-500 hidden sm:inline max-w-[140px] truncate">
                {user.email}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                disabled={authBusy}
                title="Sign out"
                className="inline-flex items-center gap-1 rounded border border-gray-200 bg-white px-2 py-0.5 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
