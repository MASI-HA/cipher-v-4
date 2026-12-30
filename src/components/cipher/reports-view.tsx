"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Download,
  FileCode2,
  FileText,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { fetchReports, fetchScans } from "@/lib/api-client";
import type { ReportSnapshot, RunContract } from "@/types/contracts";

interface ReportItem {
  id: string;
  title: string;
  scope: string;
  status: "ready" | "running" | "archived";
  findings: number;
  updatedAt: string;
  summary: string;
  scanIds: string[];
  source: "live" | "fallback";
}

const FALLBACK_REPORTS: ReportItem[] = [
  {
    id: "RPT-401",
    title: "Perimeter Exposure & TLS Posture",
    scope: "APAC Edge Gateways",
    status: "ready",
    findings: 14,
    updatedAt: "12m ago",
    summary:
      "Baseline certificate rotation verified; 2 legacy cipher suites flagged for remediation.",
    scanIds: [],
    source: "fallback",
  },
  {
    id: "RPT-402",
    title: "Parallel Intel Sweep Digest",
    scope: "External Assets",
    status: "running",
    findings: 27,
    updatedAt: "Live",
    summary:
      "Run 10 intel modules in parallel and correlate ASN drift, DNS anomalies, and exposed headers.",
    scanIds: [],
    source: "fallback",
  },
  {
    id: "RPT-403",
    title: "MITRE ATT&CK Lateral Triage",
    scope: "Core Segment",
    status: "archived",
    findings: 6,
    updatedAt: "2d ago",
    summary:
      "Incident containment confirmed with zero unresolved high-severity indicators.",
    scanIds: [],
    source: "fallback",
  },
];

function mapSnapshotToItem(snap: ReportSnapshot): ReportItem {
  return {
    id: snap.id,
    title: snap.title,
    scope: snap.scanIds.length
      ? `${snap.scanIds.length} linked runs`
      : "Mission Snapshot",
    status: "ready",
    findings: snap.scanIds.length,
    updatedAt: new Date(snap.generatedAt).toLocaleTimeString("en-GB", {
      hour12: false,
    }),
    summary: snap.summary,
    scanIds: snap.scanIds,
    source: "live",
  };
}

function mapRunToItem(run: RunContract): ReportItem {
  const status: ReportItem["status"] =
    run.status === "running" ||
    run.status === "queued" ||
    run.status === "validating"
      ? "running"
      : run.status === "completed"
        ? "ready"
        : "archived";
  return {
    id: run.id,
    title: `${run.tool.toUpperCase()} Snapshot â€” ${run.target}`,
    scope: run.resolvedIps.length ? run.resolvedIps.join(", ") : run.target,
    status,
    findings: run.exitCode === 0 ? 1 : 0,
    updatedAt: new Date(run.updatedAt || run.createdAt).toLocaleTimeString(
      "en-GB",
      {
        hour12: false,
      },
    ),
    summary:
      run.error ||
      `Execution status: ${run.status} (exit=${run.exitCode ?? "n/a"}).`,
    scanIds: [run.id],
    source: "live",
  };
}

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ReportsView() {
  const [reports, setReports] = useState<ReportItem[]>(FALLBACK_REPORTS);
  const [filter, setFilter] = useState<"all" | ReportItem["status"]>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(FALLBACK_REPORTS[0].id);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [repRes, scanRes] = await Promise.all([
        fetchReports(),
        fetchScans(),
      ]);

      if (repRes.source === "live" && repRes.data.items.length > 0) {
        const mapped = repRes.data.items.map(mapSnapshotToItem);
        setReports(mapped);
        setSelectedId((prev) => prev || mapped[0].id);
      } else if (scanRes.source === "live" && scanRes.data.items.length > 0) {
        const mapped = scanRes.data.items.map(mapRunToItem);
        setReports(mapped);
        setSelectedId((prev) => prev || mapped[0].id);
      } else {
        setReports(FALLBACK_REPORTS);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    Promise.all([fetchReports(), fetchScans()]).then(([repRes, scanRes]) => {
      if (!active) return;
      if (repRes.source === "live" && repRes.data.items.length > 0) {
        const mapped = repRes.data.items.map(mapSnapshotToItem);
        setReports(mapped);
        setSelectedId((prev) => prev || mapped[0].id);
      } else if (scanRes.source === "live" && scanRes.data.items.length > 0) {
        const mapped = scanRes.data.items.map(mapRunToItem);
        setReports(mapped);
        setSelectedId((prev) => prev || mapped[0].id);
      } else {
        setReports(FALLBACK_REPORTS);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      if (!q) return true;
      return `${r.id} ${r.title} ${r.scope}`.toLowerCase().includes(q);
    });
  }, [reports, filter, query]);

  const active =
    items.find((r) => r.id === selectedId) ?? items[0] ?? reports[0];

  const exportJson = () => {
    if (!active) return;
    downloadFile(
      `${active.id.toLowerCase()}.json`,
      JSON.stringify(active, null, 2),
      "application/json",
    );
  };

  const exportMarkdown = () => {
    if (!active) return;
    const md = [
      `# ${active.title}`,
      "",
      `- **Report ID:** ${active.id}`,
      `- **Source:** ${active.source}`,
      `- **Status:** ${active.status}`,
      `- **Scope:** ${active.scope}`,
      `- **Findings:** ${active.findings}`,
      `- **Updated:** ${active.updatedAt}`,
      "",
      "## Executive Summary",
      active.summary,
    ].join("\n");
    downloadFile(
      `${active.id.toLowerCase()}.md`,
      md,
      "text/markdown;charset=utf-8",
    );
  };

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl cipher-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 cipher-card">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              Intelligence Reports
            </h1>
            <p className="text-xs text-slate-400">
              Consolidated findings, telemetry exports & audit snapshots
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-[#050911] px-2.5 text-xs text-slate-200 transition hover:border-cyan-400/40 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            Sync
          </button>

          <div className="relative w-52">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reports..."
              className="h-8 w-full rounded-lg border border-white/10 bg-[#050911] pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/45"
            />
          </div>

          {(["all", "ready", "running", "archived"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] uppercase transition ${
                filter === st
                  ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-[#050911] text-slate-400 hover:text-slate-100"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-7">
          {items.map((item) => {
            const selected = active?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`soc-panel w-full rounded-xl border p-4 text-left transition ${
                  selected
                    ? "border-cyan-400/45 bg-cyan-400/[0.08]"
                    : "border-white/10 bg-[#080e17]/85 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-cyan-300">
                    {item.id} Â· {item.source.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 uppercase text-slate-200">
                    {item.status === "ready" ? (
                      <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                    ) : (
                      <Clock className="h-3 w-3 text-amber-300" />
                    )}
                    {item.status}
                  </span>
                </div>
                <h2 className="mt-2 text-sm font-semibold text-white">
                  {item.title}
                </h2>
                <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>{item.scope}</span>
                  <span className="tabular-nums text-slate-200">
                    {item.findings} findings Â· {item.updatedAt}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <aside className="soc-panel flex flex-col justify-between rounded-xl border border-white/10 bg-[#080e17]/90 p-4 backdrop-blur-xl lg:col-span-5 cipher-card">
          {active ? (
            <>
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    {active.source === "live"
                      ? "LIVE SNAPSHOT"
                      : "FALLBACK SNAPSHOT"}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {active.id}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-white">
                  {active.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {active.summary}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-xs">
                  <div className="rounded-lg border border-white/[0.08] bg-[#050911] p-2.5">
                    <div className="text-[10px] text-slate-500">FINDINGS</div>
                    <div className="mt-0.5 text-lg font-bold tabular-nums text-cyan-200">
                      {active.findings}
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#050911] p-2.5">
                    <div className="text-[10px] text-slate-500">SCOPE</div>
                    <div className="mt-1 text-xs text-slate-200">
                      {active.scope}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={exportJson}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-300/40 bg-cyan-400/15 px-3 py-2.5 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/25 cipher-card cipher-btn"
                >
                  <Download className="h-4 w-4" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={exportMarkdown}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-cyan-300/40 cipher-card cipher-btn"
                >
                  <FileCode2 className="h-4 w-4" />
                  Export MD
                </button>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-xs text-slate-400">
              No report selected.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

