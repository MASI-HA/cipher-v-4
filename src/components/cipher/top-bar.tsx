"use client";

import React, { useEffect, useRef } from "react";
import { Activity, Globe, Search, ShieldCheck, Wifi } from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { useDashboardTelemetry } from "@/lib/use-dashboard-telemetry";

const VIEW_TITLES: Record<string, string> = {
  dashboard: "Command Center",
  arsenal: "Arsenal Matrix",
  workspace: "Ops Workspace",
  reports: "Intel Reports",
  history: "Scan History",
  threatmap: "Threat Map",
  network3d: "3D Network Graph",
};

export function CipherTopBar() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { view, mode, searchQuery, setSearchQuery } = useCipherStore() as {
    view: string;
    mode?: string;
    searchQuery?: string;
    setSearchQuery?: (q: string) => void;
  };
  const telemetry = useDashboardTelemetry() as {
    cpu?: number | string;
    net?: string;
    clock?: string;
    secure?: boolean;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const title = VIEW_TITLES[view] ?? "Command Center";
  const domainTag = (mode || "OSINT").toUpperCase();
  const cpuText =
    telemetry?.cpu !== undefined
      ? `${String(telemetry.cpu).replace("%", "")}%`
      : "50%";
  const netText = telemetry?.net ?? "6.2MB/S";
  const clockText = telemetry?.clock ?? "16:55:43";
  const isSecure = telemetry?.secure ?? true;

  return (
    <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080d14]/85 px-3.5 py-2 backdrop-blur-xl">
      {/* Left: Active Context */}
      <div className="flex items-center gap-2.5 font-sans">
        <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-cyan-300">
          {domainTag}
        </span>
        <span className="text-slate-600">/</span>
        <span className="text-sm font-semibold tracking-tight text-white">
          {title}
        </span>
        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
      </div>

      {/* Center: Command Search */}
      <div className="relative order-3 w-full sm:order-2 sm:w-80 md:w-96">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery ?? ""}
          onChange={(e) => setSearchQuery?.(e.target.value)}
          placeholder="Search tools, targets, reports..."
          className="h-8 w-full rounded-full border border-white/10 bg-[#050910]/90 pl-9 pr-12 font-sans text-xs text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400/45"
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
          ⌘K
        </kbd>
      </div>

      {/* Right: Telemetry Chips */}
      <div className="order-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] sm:order-3">
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-slate-300">
          <Activity className="h-3.5 w-3.5 text-cyan-300" />
          <span className="text-[10px] text-slate-400">CPU</span>
          <span className="font-semibold tabular-nums text-white">
            {cpuText}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-slate-300">
          <Wifi className="h-3.5 w-3.5 text-emerald-300" />
          <span className="text-[10px] text-slate-400">NET</span>
          <span className="font-semibold tabular-nums text-white">
            {netText}
          </span>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 ${
            isSecure
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
              : "border-amber-400/25 bg-amber-500/10 text-amber-300"
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span className="font-semibold tracking-wider">
            {isSecure ? "SECURE" : "CHECK"}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 tabular-nums text-slate-200">
          <Globe className="h-3.5 w-3.5 text-slate-400" />
          <span>{clockText}</span>
        </div>
      </div>
    </div>
  );
}
