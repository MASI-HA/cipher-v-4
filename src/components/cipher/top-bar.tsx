"use client";

import { motion } from "framer-motion";
import { Search, Command, Activity, ShieldCheck, Wifi, Globe } from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { useClock, useDriftMetric, useMediaQuery } from "@/lib/cipher-hooks";

const VIEW_LABELS: Record<string, string> = {
  dashboard: "Command Center",
  arsenal: "Tool Arsenal",
  workspace: "Investigation Workspace",
  reports: "Intel Reports",
  history: "Scan History",
  settings: "Platform Settings",
  threatmap: "Live Threat Map",
  network3d: "3D Network Graph",
};

export function CipherTopBar() {
  const { view, mode } = useCipherStore();
  const time = useClock();
  const cpu = useDriftMetric(48, 32, 78, 2200);
  const net = useDriftMetric(12, 4, 28, 1800);
  const accent = mode === "osint" ? "#22D3EE" : "#34D399";
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <header className="safe-top relative z-10 flex h-14 shrink-0 items-center justify-between border-b border-[var(--cipher-border)] bg-[var(--cipher-surface)]/60 px-4 backdrop-blur-2xl md:px-6">
      {/* Left — breadcrumb */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="flex min-w-0 items-center gap-2 text-[13px] md:gap-3"
      >
        <span
          className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
          style={{ color: accent }}
        >
          {mode === "osint" ? "OSINT" : "PENTEST"}
        </span>
        <span className="text-[var(--cipher-border)]">/</span>
        <span className="truncate font-medium text-white">{VIEW_LABELS[view] ?? "—"}</span>
        <span className="relative ml-1 hidden h-1.5 w-1.5 shrink-0 md:inline-flex">
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
            style={{ background: accent }}
          />
          <span
            className="relative inline-flex h-1.5 w-1.5 rounded-full"
            style={{ background: accent }}
          />
        </span>
      </motion.div>

      {/* Center — Search (desktop only) */}
      {isDesktop && (
        <motion.button
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex items-center gap-2 rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/60 px-3 py-1.5 text-[12px] text-[var(--cipher-muted)] transition-colors hover:border-white/20 hover:text-white"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search tools, targets, reports...</span>
          <kbd className="ml-2 flex items-center gap-0.5 rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--cipher-muted)]">
            <Command className="h-2.5 w-2.5" />K
          </kbd>
        </motion.button>
      )}

      {/* Right — system telemetry */}
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-[var(--cipher-muted)] md:gap-5">
        {isDesktop && (
          <>
            <div className="hidden items-center gap-1.5 lg:flex">
              <Activity className="h-3 w-3" style={{ color: accent }} />
              <span>CPU</span>
              <span className="text-white">{cpu.toFixed(0)}%</span>
            </div>
            <div className="hidden items-center gap-1.5 lg:flex">
              <Wifi className="h-3 w-3 text-emerald-400" />
              <span>NET</span>
              <span className="text-white">{net.toFixed(1)}MB/s</span>
            </div>
            <div className="hidden items-center gap-1.5 md:flex">
              <ShieldCheck className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">SECURE</span>
            </div>
          </>
        )}
        <div className="flex items-center gap-1.5">
          <Globe className="h-3 w-3 text-[var(--cipher-muted)]" />
          <span className="tabular-nums text-white">{time}</span>
        </div>
      </div>
    </header>
  );
}
