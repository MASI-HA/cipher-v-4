"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Search,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";

type ScanStatus = "COMPLETED" | "FAILED" | "RUNNING";
type RiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

interface ScanRecord {
  id: string;
  module: string;
  target: string;
  status: ScanStatus;
  risk: RiskLevel;
  duration: string;
  findings: number;
  timestamp: string;
  notes: string;
}

const HISTORY_RECORDS: ScanRecord[] = [
  {
    id: "SCN-7042",
    module: "Auto Recon Engine",
    target: "acme-corp.io",
    status: "COMPLETED",
    risk: "HIGH",
    duration: "24.3s",
    findings: 8,
    timestamp: "2026-11-09 09:42:11",
    notes: "WHOIS, DNS, 19 subdomains, and 4 open service ports enumerated.",
  },
  {
    id: "SCN-7041",
    module: "Vulnerability Matrix",
    target: "shop.example.com",
    status: "COMPLETED",
    risk: "CRITICAL",
    duration: "60.7s",
    findings: 4,
    timestamp: "2026-11-09 09:31:54",
    notes: "1 critical advisory correlation flagged on edge ingress.",
  },
  {
    id: "SCN-7040",
    module: "Subdomain Finder",
    target: "target-corp.com",
    status: "COMPLETED",
    risk: "LOW",
    duration: "6.1s",
    findings: 14,
    timestamp: "2026-11-09 09:18:22",
    notes: "Certificate transparency log sweep completed cleanly.",
  },
  {
    id: "SCN-7039",
    module: "Port Scanner",
    target: "203.0.113.42",
    status: "COMPLETED",
    risk: "MEDIUM",
    duration: "14.8s",
    findings: 4,
    timestamp: "2026-11-09 08:55:01",
    notes: "SSH (22), HTTP (80), HTTPS (443), and 8443 filtered.",
  },
  {
    id: "SCN-7038",
    module: "Breach Indexer",
    target: "ops@target-corp.com",
    status: "FAILED",
    risk: "HIGH",
    duration: "9.2s",
    findings: 0,
    timestamp: "2026-11-09 08:12:40",
    notes: "Upstream rate limit reached before correlation completed.",
  },
  {
    id: "SCN-7037",
    module: "TLS Inspector",
    target: "api.target-corp.com",
    status: "RUNNING",
    risk: "MEDIUM",
    duration: "11.4s",
    findings: 2,
    timestamp: "2026-11-09 07:59:10",
    notes: "Validating OCSP stapling and cipher suite order.",
  },
];

const STATUS_FILTERS: Array<"ALL" | ScanStatus> = [
  "ALL",
  "COMPLETED",
  "FAILED",
  "RUNNING",
];

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function HistoryView() {
  const { setView } = useCipherStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | ScanStatus>("ALL");
  const [selectedId, setSelectedId] = useState<string>(HISTORY_RECORDS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HISTORY_RECORDS.filter((r) => {
      const okStatus = statusFilter === "ALL" || r.status === statusFilter;
      const okQuery =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.module.toLowerCase().includes(q) ||
        r.target.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [query, statusFilter]);

  const selectedRecord =
    HISTORY_RECORDS.find((r) => r.id === selectedId) ??
    filtered[0] ??
    HISTORY_RECORDS[0];

  const metrics = useMemo(() => {
    const total = HISTORY_RECORDS.length;
    const completed = HISTORY_RECORDS.filter(
      (r) => r.status === "COMPLETED",
    ).length;
    const failed = HISTORY_RECORDS.filter((r) => r.status === "FAILED").length;
    const findings = HISTORY_RECORDS.reduce((acc, r) => acc + r.findings, 0);
    return { total, completed, failed, findings };
  }, []);

  const handleExportJson = () => {
    downloadFile(
      "scan-history.json",
      JSON.stringify(filtered, null, 2),
      "application/json",
    );
  };

  const handleExportCsv = () => {
    const header = "id,module,target,status,risk,duration,findings,timestamp";
    const rows = filtered.map(
      (r) =>
        `${r.id},"${r.module}","${r.target}",${r.status},${r.risk},${r.duration},${r.findings},"${r.timestamp}"`,
    );
    downloadFile(
      "scan-history.csv",
      [header, ...rows].join("\n"),
      "text/csv;charset=utf-8",
    );
  };

  return (
    <div className="space-y-4 pb-8 font-sans text-slate-100">
      {/* Header + Export Actions */}
      <section className="soc-panel flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
            Session History
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
            Past Operations
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Audit trail of all scans executed in this session.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40"
          >
            <Download className="h-3.5 w-3.5 text-cyan-300" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40"
          >
            <Download className="h-3.5 w-3.5 text-emerald-300" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setView("workspace")}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cyan-400 px-4 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            New scan
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="soc-panel p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Total Scans
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-cyan-300">
            {metrics.total}
          </div>
        </div>
        <div className="soc-panel p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Completed
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-emerald-300">
            {metrics.completed}
          </div>
        </div>
        <div className="soc-panel p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Failed
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-rose-400">
            {metrics.failed}
          </div>
        </div>
        <div className="soc-panel p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Total Findings
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-amber-300">
            {metrics.findings}
          </div>
        </div>
      </section>

      {/* Search & Status Filters */}
      <section className="soc-panel flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tool, target, or scan ID..."
            className="h-9 w-full rounded-lg border border-white/10 bg-[#0b1117] pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`h-8 rounded-lg px-3 font-mono text-[11px] font-medium transition ${
                statusFilter === st
                  ? "border border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                  : "border border-white/[0.08] bg-white/[0.02] text-slate-400 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </section>

      {/* Operations Table */}
      <section className="soc-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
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
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((row) => {
                const active = row.id === selectedRecord?.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer transition ${
                      active ? "bg-cyan-400/[0.08]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-cyan-300">
                      {row.id}
                    </td>
                    <td className="px-4 py-3 font-medium text-white">
                      {row.module}
                    </td>
                    <td className="px-4 py-3 font-mono text-sky-300">
                      {row.target}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        {row.status === "COMPLETED" && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        )}
                        {row.status === "FAILED" && (
                          <XCircle className="h-3.5 w-3.5 text-rose-400" />
                        )}
                        {row.status === "RUNNING" && (
                          <Clock className="h-3.5 w-3.5 text-amber-400" />
                        )}
                        <span
                          className={
                            row.status === "COMPLETED"
                              ? "text-emerald-300"
                              : row.status === "FAILED"
                                ? "text-rose-300"
                                : "text-amber-300"
                          }
                        >
                          {row.status}
                        </span>
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          row.risk === "CRITICAL"
                            ? "bg-rose-500/15 text-rose-300"
                            : row.risk === "HIGH"
                              ? "bg-orange-500/15 text-orange-300"
                              : row.risk === "MEDIUM"
                                ? "bg-amber-500/15 text-amber-300"
                                : "bg-emerald-500/15 text-emerald-300"
                        }`}
                      >
                        {row.risk}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-amber-300">
                      {row.duration}
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-slate-200">
                      {row.findings}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-400">
                      {row.timestamp}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {selectedRecord && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#070c11] px-4 py-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldAlert className="h-4 w-4 text-cyan-300" />
              <span className="font-mono text-cyan-300">
                {selectedRecord.id}
              </span>
              <span>· {selectedRecord.notes}</span>
            </div>
            <button
              type="button"
              onClick={() => setView("reports")}
              className="font-medium text-cyan-300 hover:text-cyan-200"
            >
              Open in Reports
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
