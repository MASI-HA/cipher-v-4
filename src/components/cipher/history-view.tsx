"use client";
import { useEffect, useState } from "react";
import { TelemetryBadge } from "@/components/cipher/telemetry-badge";
import { useDashboardTelemetry } from "@/lib/use-dashboard-telemetry";
import { fetchAuditLogs, type AuditLogRecord } from "@/lib/api-client";

import { motion } from "framer-motion";
import {
  Filter,
  Search,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { SCAN_HISTORY, type ScanHistoryEntry } from "@/lib/cipher-data";
import { useCipherStore } from "@/lib/cipher-store";
import { cn } from "@/lib/utils";

const RISK_COLORS: Record<string, string> = {
  Low: "#10B981",
  Medium: "#F59E0B",
  High: "#FB923C",
  Critical: "#F43F5E",
};

export function HistoryView() {
  const telemetry = useDashboardTelemetry();
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [auditSource, setAuditSource] = useState<"live" | "fallback" | "idle">("idle");
  const [exportState, setExportState] = useState<"idle" | "json" | "csv">("idle");

  useEffect(() => {
    let active = true;
    fetchAuditLogs().then((res) => {
      if (!active) return;
      setAuditLogs(res.data.items ?? []);
      setAuditSource(res.source);
    });
    return () => {
      active = false;
    };
  }, []);

  const downloadFile = (content: string, filename: string, mime: string, kind: "json" | "csv") => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setExportState(kind);
    window.setTimeout(() => setExportState("idle"), 1400);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      telemetrySource: telemetry.source,
      auditSource,
      counts: telemetry.counts,
      auditLogs,
    };
    downloadFile(JSON.stringify(payload, null, 2), "cipher-audit-history.json", "application/json", "json");
  };

  const handleExportCsv = () => {
    const rows = auditLogs.length
      ? auditLogs
      : [{ id: "empty", action: "no_audit_records", actor: "system", target: "-", status: auditSource, created_at: new Date().toISOString() }];
    const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = "id,action,actor,target,status,created_at";
    const body = rows.map((r) =>
      [r.id, r.action, r.actor, r.target, r.status, r.created_at].map(escape).join(",")
    );
    const bom = "\uFEFF";
    downloadFile(bom + [header, ...body].join("\n"), "cipher-audit-history.csv", "text/csv;charset=utf-8;", "csv");
  };
  const { setView } = useCipherStore();
  const [filter, setFilter] = useState<"all" | "completed" | "failed" | "running">("all");
  const [search, setSearch] = useState("");

  const filtered = SCAN_HISTORY.filter((s) => {
    if (filter !== "all" && s.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        s.tool.toLowerCase().includes(q) ||
        s.target.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const stats = {
    total: SCAN_HISTORY.length,
    completed: SCAN_HISTORY.filter((s) => s.status === "completed").length,
    failed: SCAN_HISTORY.filter((s) => s.status === "failed").length,
    findings: SCAN_HISTORY.reduce((a, b) => a + b.findings, 0),
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300 tabular-nums">
          <span className="text-slate-400">SCANS: <strong className="text-slate-100">{telemetry.counts.scans}</strong></span>
          <span className="text-white/20">|</span>
          <span className="text-slate-400">THREATS: <strong className="text-amber-300">{telemetry.counts.threats}</strong></span>
          <span className="text-white/20">|</span>
          <span className="text-slate-400">AUDITS: <strong className="text-cyan-300">{Math.max(telemetry.counts.audits, auditLogs.length)}</strong></span>
          <span className="hidden rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] uppercase text-slate-400 sm:inline">
            AUDIT: {auditSource}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-slate-200 transition-all duration-150 hover:border-cyan-400/40 hover:bg-cyan-400/10 active:scale-95"
          >
            {exportState === "json" ? "JSON Exported" : "Export JSON"}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-slate-200 transition-all duration-150 hover:border-emerald-400/40 hover:bg-emerald-400/10 active:scale-95"
          >
            {exportState === "csv" ? "CSV Exported" : "Export CSV"}
          </button>
          <TelemetryBadge
            source={telemetry.source}
            latencyMs={telemetry.latencyMs}
            lastSync={telemetry.lastSync}
            error={telemetry.error}
            loading={telemetry.loading}
            onRetry={() => {
              void telemetry.refresh();
              void fetchAuditLogs().then((res) => {
                setAuditLogs(res.data.items ?? []);
                setAuditSource(res.source);
              });
            }}
          />
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[#06B6D4]">
            ▸ Session History
          </div>
          <h1 className="text-2xl font-bold text-white">Past Operations</h1>
          <p className="mt-1 text-sm text-[var(--cipher-muted)]">
            Audit trail of all scans executed in this session.
          </p>
        </div>
        <button
          onClick={() => setView("arsenal")}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          New scan <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total scans", value: stats.total, color: "#06B6D4" },
          { label: "Completed", value: stats.completed, color: "#10B981" },
          { label: "Failed", value: stats.failed, color: "#F43F5E" },
          { label: "Total findings", value: stats.findings, color: "#F59E0B" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-aurora rounded-xl p-4"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
              {s.label}
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums" style={{ color: s.color }}>
              {s.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cipher-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tool, target, or scan ID..."
            className="w-full rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] py-2 pl-10 pr-4 text-sm text-white placeholder-[var(--cipher-muted)] focus:outline-none focus:border-[#06B6D4]"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Filter className="h-3.5 w-3.5 text-[var(--cipher-muted)]" />
          {(["all", "completed", "failed", "running"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-md px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider transition-colors",
                filter === f
                  ? "bg-white text-black"
                  : "border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] text-[var(--cipher-muted)] hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-[var(--cipher-surface)]/60">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/60">
            <tr className="text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
              <th className="px-4 py-3">Scan ID</th>
              <th className="px-4 py-3">Module</th>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Findings</th>
              <th className="px-4 py-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-[var(--cipher-muted)]">
                  No matching scans.
                </td>
              </tr>
            ) : (
              filtered.map((s, i) => <Row key={s.id} entry={s} delay={i * 0.03} />)
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Row({ entry, delay }: { entry: ScanHistoryEntry; delay: number }) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.02]"
    >
      <td className="px-4 py-3 font-mono text-[11px] text-[var(--cipher-muted)]">{entry.id}</td>
      <td className="px-4 py-3 font-medium text-white">{entry.tool}</td>
      <td className="px-4 py-3 font-mono text-[11px] text-[#06B6D4]">{entry.target}</td>
      <td className="px-4 py-3">
        <span
          className={cn(
            "flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider",
            entry.status === "completed"
              ? "text-emerald-400"
              : entry.status === "failed"
                ? "text-rose-400"
                : "text-[#06B6D4]"
          )}
        >
          {entry.status === "completed" ? (
            <CheckCircle2 className="h-3 w-3" />
          ) : entry.status === "failed" ? (
            <XCircle className="h-3 w-3" />
          ) : (
            <Loader2 className="h-3 w-3 animate-spin" />
          )}
          {entry.status}
        </span>
      </td>
      <td className="px-4 py-3">
        <span
          className="rounded px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider"
          style={{
            background: `${RISK_COLORS[entry.risk]}20`,
            color: RISK_COLORS[entry.risk],
          }}
        >
          {entry.risk}
        </span>
      </td>
      <td className="px-4 py-3 font-mono text-[11px] text-[var(--cipher-muted)]">{entry.duration}s</td>
      <td className="px-4 py-3 font-mono text-[11px]">
        <span className="text-amber-400">{entry.findings}</span>
      </td>
      <td className="px-4 py-3 font-mono text-[10px] text-[var(--cipher-muted)]">{entry.timestamp}</td>
    </motion.tr>
  );
}
