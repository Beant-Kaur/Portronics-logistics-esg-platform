import { Component, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

type Props = { children: ReactNode };
type State = { hasError: boolean; message?: string };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: { componentStack?: string }) {
    // eslint-disable-next-line no-console
    console.error("PLEIP module error:", error, info.componentStack);
  }

  reset = () => this.setState({ hasError: false, message: undefined });

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-amber-200 bg-amber-50/70 p-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-amber-100 text-amber-600">
            <AlertTriangle className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-[16px] font-semibold text-slate-900">This module hit an error</h3>
          <p className="mt-1 text-[13px] text-slate-500">
            The rest of the platform is unaffected — use the sidebar to navigate. Reload the view to try again.
          </p>
          {this.state.message && (
            <code className="mt-3 block truncate rounded-lg bg-white px-3 py-2 text-[11.5px] text-slate-600 ring-1 ring-amber-200">
              {this.state.message}
            </code>
          )}
          <button
            onClick={this.reset}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <RefreshCw className="h-4 w-4" /> Reload module
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
