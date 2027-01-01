import React from 'react';

/**
 * Lightweight error boundary that prevents a single broken section or
 * visual effect from blanking out the entire portfolio page.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('Section render error:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          className="container-custom my-8 rounded-2xl border border-[#FF2E7E]/30 bg-[#0E1124]/90 p-6 text-center"
        >
          <p className="font-label text-xs uppercase tracking-[0.18em] text-[#FF7B29] mb-2">
            Section unavailable
          </p>
          <p className="text-sm text-[#D4CBE8] mb-4">
            {this.props.fallbackMessage || 'This section encountered an unexpected error.'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="btn-secondary px-4 py-2 text-xs"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
