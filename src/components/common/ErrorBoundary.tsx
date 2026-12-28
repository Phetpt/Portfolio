import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { Button } from "./Button";
export class ErrorBoundary extends Component<
  {
    children: ReactNode;
  },
  {
    failed: boolean;
  }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio render failed", error, info.componentStack);
  }
  render() {
    if (this.state.failed)
      return (
        <div role="alert" className="p-6">
          <p>
            Unable to display this content. Try reopening it or reloading the
            page.
          </p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      );
    return this.props.children;
  }
}
