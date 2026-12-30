"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Download,
  History,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";

interface HistoryEntry {
  id: string;
  module: string;
  target: string;
  status: "success" | "warning" | "failed";
  duration: string;
  timestamp: string;
  findings: number;
}

const INITIAL_HISTORY: HistoryEntry[] = [
  {
    id: "RUN-804",
    module: "ASN & Border Telemetry",
    target: "edge-gateway.internal",
    status: "success",
    duration: "1.8s",
    timestamp: "14:42:10",
    findings: 3,
  },
  {
    id: "RUN-803",
    module: "TLS Cipher Audit",
    target: "api.cipher.local",
    status: "warning",
    duration: "3.1s",
    timestamp: "14:19:04",
    findings: 2,
  },
  {
    id: "RUN-802",
    module: "DNS Resolver Drift",
    target: "ns-apac-01",
    status: "success",
    duration: "0.9s",
    timestamp: "13:55:27",
    findings: 0,
  },
  {
    id: "RUN-801",
    module: "Webhook Probe",
    target: "10.24.0.19",
    status: "failed",
    duration: "5.0s",
    timestamp: "13:11:52",
    findings: 1,
  },
];

export function HistoryView() {
  const [entries, setEntries] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const [filter, setFilter] = useState<"all" | HistoryEntry["status"]>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(INITIAL_HISTORY[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (filter !== "all" && e.status !== filter) return false;
      if (!q) return true;
      return `${e.id} ${e.module} ${e.target}`.toLowerCase().includes(q);
    });
  }, [entries, filter, query]);

  const active =
    filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? null;

  const exportCsv = () => {
    const header = "id,module,target,status,duration,timestamp,findings";
    const rows = entries.map(
      (e) =>
        `${e.id},"${e.module}","${e.target}",${e.status},${e.duration},${e.timestamp},${e.findings}`,
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cipher-history.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl cipher-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 cipher-card">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              Execution History
            </h1>
            <p className="text-xs text-slate-400">
              Audit trail of module runs, targets & telemetry outcomes
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-52">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search runs or targets..."
              className="h-8 w-full rounded-lg border border-white/10 bg-[#050911] pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/45"
            />
          </div>

          {(["all", "success", "warning", "failed"] as const).map((st) => (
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

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-xs text-slate-200 transition hover:border-cyan-400/35 hover:text-white cipher-btn"
          >
            <Download className="h-3.5 w-3.5" />
            CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <section className="soc-panel overflow-hidden rounded-xl border border-white/10 bg-[#080e17]/85 backdrop-blur-xl lg:col-span-8 cipher-card">
          <div className="divide-y divide-white/[0.06]">
            {filtered.length === 0 ? (
              <div className="py-14 text-center text-xs text-slate-500">
                No execution records match the current filter.
              </div>
            ) : (
              filtered.map((item) => {
                const selected = active?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition ${
                      selected ? "bg-cyan-400/[0.08]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="text-cyan-300">{item.id}</span>
                        <span className="truncate font-semibold text-white">
                          {item.module}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-slate-400">
                        {item.target} Â· {item.timestamp}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 font-mono text-[11px]">
                      <span className="tabular-nums text-slate-300">
                        {item.findings} hits
                      </span>
                      <span className="tabular-nums text-slate-500">
                        {item.duration}
                      </span>
                      {item.status === "success" ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                      ) : item.status === "warning" ? (
                        <Clock className="h-4 w-4 text-amber-300" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-300" />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        <aside className="soc-panel flex flex-col justify-between rounded-xl border border-white/10 bg-[#080e17]/90 p-4 backdrop-blur-xl lg:col-span-4 cipher-card">
          {active ? (
            <>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-300">{active.id}</span>
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 text-[10px] uppercase text-slate-200">
                    {active.status}
                  </span>
                </div>
                <div className="text-sm font-sans font-semibold text-white">
                  {active.module}
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-[#050911] p-3 space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target</span>
                    <span className="text-slate-200">{active.target}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Duration</span>
                    <span className="tabular-nums text-slate-200">
                      {active.duration}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Findings</span>
                    <span className="tabular-nums text-emerald-300">
                      {active.findings}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setEntries((prev) => prev.filter((e) => e.id !== active.id))
                }
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-200 transition hover:bg-rose-500/20 cipher-card"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove Entry
              </button>
            </>
          ) : (
            <div className="py-12 text-center text-xs text-slate-400">
              Select a run to inspect details.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

