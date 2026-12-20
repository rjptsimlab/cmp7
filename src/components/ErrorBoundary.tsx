import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('UI ErrorBoundary caught:', error, info.componentStack);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F2F4F7] text-[#191E26] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#DCE1E8] p-8 md:p-10">
            <p className="font-mono text-xs text-[#525D6D] mb-3">Application recovery</p>
            <h1 className="font-display text-2xl font-semibold tracking-tight mb-3">
              Something interrupted this view.
            </h1>
            <p className="text-sm text-[#525D6D] leading-relaxed mb-6">
              The rest of the site remains available. Return to the homepage or reload to continue browsing.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors cursor-pointer"
              >
                Reload page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="px-5 py-2.5 border border-[#DCE1E8] text-[#191E26] text-sm font-medium hover:border-[#191E26] transition-colors"
              >
                Go to homepage
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
