"use client";

import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface Props {
  title?: string;
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class VisualizationErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || "Rendering error occurred.",
    };
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-amber-400/30 bg-[#080d14]/90 p-6 text-center font-mono text-xs text-slate-200">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10 text-amber-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="font-semibold text-white">
            {this.props.title ?? "Visualization Fallback"}
          </div>
          <p className="max-w-md text-[11px] text-slate-400">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 text-[11px] text-cyan-200 transition hover:bg-cyan-400/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reload View
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
