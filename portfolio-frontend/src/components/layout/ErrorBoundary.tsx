import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-base-bg text-base-text font-body px-6">
          <div className="text-center space-y-4 max-w-sm">
            <h1 className="font-display text-2xl">Something went wrong</h1>
            <p className="text-base-muted text-sm">
              This part of the site hit an unexpected error. Reloading usually fixes it.
            </p>
            <button
              onClick={() => window.location.assign("/")}
              className="inline-block border border-base-text px-4 py-2 text-sm hover:bg-base-text hover:text-base-bg focus:outline-none focus:bg-base-text focus:text-base-bg transition-colors"
            >
              Back to the map
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}