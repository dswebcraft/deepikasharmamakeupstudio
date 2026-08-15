import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="py-12 px-6 text-center bg-neutral-900/90 border border-amber-500/30 rounded-3xl max-w-xl mx-auto my-8 shadow-2xl">
          <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto mb-3 animate-bounce" />
          <h3 className="text-xl font-serif font-bold text-amber-200 mb-2">
            {this.props.fallbackTitle || 'Section Loading Update'}
          </h3>
          <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
            The studio view encountered a temporary display glitch. Click below to refresh smoothly.
          </p>
          <button
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh Studio View</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
