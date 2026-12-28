"use client";

import { RefreshCw, Radio, Database } from "lucide-react";

export type TelemetrySource = "live" | "fallback" | "idle";

interface TelemetryBadgeProps {
  source: TelemetrySource;
  latencyMs?: number | null;
  lastSync?: string | null;
  error?: string | null;
  loading?: boolean;
  onRetry?: () => void;
}

export function TelemetryBadge({
  source,
  latencyMs,
  lastSync,
  error,
  loading = false,
  onRetry,
}: TelemetryBadgeProps) {
  const isLive = source === "live";
  const isFallback = source === "fallback";

  return (
    <div
      className="group inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-slate-950/65 px-3 py-1.5 text-[11px] font-mono tracking-wide text-slate-200 backdrop-blur-md transition-colors duration-200 hover:border-white/20"
      title={error ? `Fallback reason: ${error}` : "Telemetry feed status"}
    >
      <span className="relative flex h-2 w-2 items-center justify-center">
        {isLive && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            isLive ? "bg-emerald-400" : isFallback ? "bg-amber-400" : "bg-slate-500"
          }`}
        />
      </span>

      {isLive ? (
        <Radio className="h-3.5 w-3.5 text-emerald-400" />
      ) : (
        <Database className="h-3.5 w-3.5 text-amber-400" />
      )}

      <span
        className={`font-semibold ${
          isLive ? "text-emerald-300" : isFallback ? "text-amber-300" : "text-slate-400"
        }`}
      >
        {loading ? "SYNCING" : isLive ? "LIVE FEED" : isFallback ? "FALLBACK" : "STANDBY"}
      </span>

      {typeof latencyMs === "number" && (
        <span className="border-l border-white/10 pl-2 text-slate-400 tabular-nums">
          {latencyMs}ms
        </span>
      )}

      {lastSync && (
        <span className="hidden border-l border-white/10 pl-2 text-slate-400 tabular-nums sm:inline">
          {lastSync}
        </span>
      )}

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={loading}
          className="ml-0.5 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-200 transition-all duration-150 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 active:scale-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}
