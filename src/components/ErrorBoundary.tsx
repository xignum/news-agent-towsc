import React from 'react';
import { firebaseConfig, signOutUser } from '../firebase';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
  isQuotaError: boolean;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      isQuotaError: false,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    const rawMsg = error?.message || 'Unexpected application error.';
    const isQuotaError = rawMsg.includes('Quota exceeded');
    let displayMessage = rawMsg;

    try {
      const parsed = JSON.parse(rawMsg);
      if (parsed && typeof parsed.error === 'string') {
        displayMessage = `${parsed.error} (${parsed.operationType || 'operation'} on ${parsed.path || 'unknown path'})`;
      }
    } catch {
      // Non-JSON error message
    }

    return {
      hasError: true,
      errorMessage: displayMessage,
      isQuotaError,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = async () => {
    this.setState({ hasError: false, errorMessage: '', isQuotaError: false });
  };

  handleSignOutAndRecover = async () => {
    try {
      await signOutUser();
    } catch {
      // Ignore sign-out errors during recovery
    }
    this.setState({ hasError: false, errorMessage: '', isQuotaError: false });
  };

  render() {
    if (this.state.hasError) {
      const upgradeUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data?openUpgradeDialog=true`;

      return (
        <div className="min-h-screen bg-white text-gray-900 flex items-center justify-center p-6 font-sans">
          <div className="max-w-lg w-full border border-red-200 bg-red-50/40 rounded-lg p-6 space-y-3">
            <h2 className="text-lg font-bold text-gray-900">
              {this.state.isQuotaError
                ? 'Firestore Daily Quota Reached'
                : 'Workspace Sync Error'}
            </h2>
            <p className="text-sm text-gray-700 break-words">
              {this.state.isQuotaError
                ? 'Free-tier daily Firestore quota has been exceeded. Quota resets tomorrow, or you can upgrade the project plan in Firebase.'
                : this.state.errorMessage}
            </p>
            {this.state.isQuotaError && (
              <p className="text-xs text-gray-600">
                <a
                  href={upgradeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Open Firebase Database Quota Settings
                </a>
              </p>
            )}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="rounded border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={this.handleSignOutAndRecover}
                className="rounded border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
              >
                Sign Out & Use Local Mode
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
