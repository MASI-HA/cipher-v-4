"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Crosshair,
  Radar,
  Search,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";

interface StoreSlice {
  setView?: (v: CipherView) => void;
  searchQuery?: string;
}

const TIMELINE_SERIES = [
  42, 58, 35, 64, 72, 49, 81, 67, 54, 76, 88, 61, 70, 52, 63, 79, 57, 68,
];

const VOLUME_SERIES = [
  28, 36, 44, 39, 52, 61, 48, 57, 66, 53, 71, 64, 59, 74, 62, 69, 55, 63,
];

const THREAT_NODES = [
  { id: "N-01", x: 34, y: 36, severity: "high", label: "ASN-13335 • C2 Probe" },
  {
    id: "N-02",
    x: 64,
    y: 42,
    severity: "medium",
    label: "APAC Edge • Auth Spray",
  },
  { id: "N-03", x: 52, y: 67, severity: "high", label: "DNS Tunnel • Spike" },
  { id: "N-04", x: 28, y: 60, severity: "low", label: "Scanner • Telemetry" },
];

export function DashboardView() {
  const store = useCipherStore() as unknown as StoreSlice;
  const [region, setRegion] = useState("Asia Pacific");
  const [range, setRange] = useState("Last 24 Hours");
  const [threatFilter, setThreatFilter] = useState("MITRE ATT&CK");
  const [localQuery, setLocalQuery] = useState("");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedNode, setSelectedNode] = useState(THREAT_NODES[0]);

  const query = store.searchQuery || localQuery;
  const activeValue = hoveredIdx !== null ? TIMELINE_SERIES[hoveredIdx] : 74;

  const filteredNodes = useMemo(() => {
    if (!query.trim()) return THREAT_NODES;
    const q = query.toLowerCase();
    const hits = THREAT_NODES.filter(
      (n) =>
        n.label.toLowerCase().includes(q) || n.id.toLowerCase().includes(q),
    );
    return hits.length ? hits : THREAT_NODES;
  }, [query]);

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      {/* Filter Bar */}
      <div className="soc-panel flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#080e17]/85 px-3 py-2 backdrop-blur-xl cipher-card">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-medium text-cyan-200">
            Global SOC
          </span>

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#050911] px-2.5 py-1 text-slate-200 outline-none focus:border-cyan-400/40"
          >
            <option>Asia Pacific</option>
            <option>Europe West</option>
            <option>North America</option>
            <option>Middle East</option>
          </select>

          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#050911] px-2.5 py-1 text-slate-200 outline-none focus:border-cyan-400/40"
          >
            <option>Last 24 Hours</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>

          <select
            value={threatFilter}
            onChange={(e) => setThreatFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#050911] px-2.5 py-1 text-slate-200 outline-none focus:border-cyan-400/40"
          >
            <option>MITRE ATT&CK</option>
            <option>Ransomware</option>
            <option>Zero-Day</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-52 sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search by Name etc..."
              className="h-8 w-full rounded-lg border border-white/10 bg-[#050911] pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/40"
            />
          </div>
          <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 font-mono text-[11px] text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            FALLBACK
          </span>
        </div>
      </div>

      {/* Main 3-Column Bento Grid */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Left: Threat Activity Timeline */}
        <section className="soc-panel flex flex-col justify-between rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl lg:col-span-3 cipher-card">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Threat Activity Timeline
              </h2>
              <Activity className="h-4 w-4 text-cyan-300" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-bold tabular-nums text-white">
                {activeValue}
                <span className="ml-1 text-xs font-normal text-cyan-300">
                  /min
                </span>
              </span>
              <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                +12.4%
              </span>
            </div>
          </div>

          <div className="mt-6 flex h-44 items-end gap-1 rounded-lg border border-white/[0.06] bg-[#050911]/80 p-2.5">
            {TIMELINE_SERIES.map((val, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  title={`Slot ${idx + 1}: ${val} events`}
                  style={{ height: `${val}%` }}
                  className={`flex-1 rounded-t-sm transition-all ${
                    isHovered
                      ? "bg-gradient-to-t from-cyan-500 to-teal-200 shadow-[0_0_12px_rgba(45,212,191,0.5)]"
                      : "bg-gradient-to-t from-cyan-500/35 to-emerald-400/80 hover:to-emerald-300"
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>Spike Telemetry</span>
            <span className="tabular-nums text-slate-300">24h</span>
          </div>
        </section>

        {/* Center: Interactive SOC Radar Map */}
        <section className="soc-panel relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#070d16]/90 p-4 backdrop-blur-xl lg:col-span-6 cipher-card">
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-white">
                Security Operations Center
              </h1>
              <p className="text-xs text-slate-400">
                Real-Time Threat Intelligence & Incident Monitoring
              </p>
            </div>

            <button
              type="button"
              onClick={() => store.setView?.("arsenal")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Arsenal
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Radar Canvas */}
          <div className="relative my-3 flex flex-1 items-center justify-center rounded-xl border border-white/[0.07] bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),rgba(5,9,17,0.95)_70%)] cipher-card">
            <div className="relative h-64 w-64 rounded-full border border-cyan-400/20"><div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-emerald-400/25 cipher-radar-ring" />
              <div className="absolute inset-8 rounded-full border border-cyan-400/20" /><div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-emerald-400/25 cipher-radar-ring" />
              <div className="absolute inset-16 rounded-full border border-cyan-400/25" /><div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-emerald-400/25 cipher-radar-ring" />
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-cyan-400/15" />
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-cyan-400/15" />

              {/* Sweep Arc */}
              <div
                className="absolute inset-0 animate-spin rounded-full opacity-55"
                style={{
                  animationDuration: "8s",
                  background:
                    "conic-gradient(from 0deg, rgba(34,211,238,0.35), transparent 32%)",
                }}
              />

              {/* Threat Pins */}
              {filteredNodes.map((node) => {
                const selected = selectedNode.id === node.id;
                const dotClass =
                  node.severity === "high"
                    ? "bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.9)]"
                    : node.severity === "medium"
                      ? "bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]"
                      : "bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]";

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    title={node.label}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition ${
                      selected ? "ring-2 ring-cyan-300/80" : ""
                    }`}
                  >
                    <span
                      className={`block h-2.5 w-2.5 rounded-full ${dotClass}`}
                    />
                  </button>
                );
              })}

              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400/15 text-cyan-200"><div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-emerald-400/25 cipher-radar-ring" />
                <Crosshair className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Radar Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>
                {region} · {threatFilter}
              </span>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#050911]/85 px-2.5 py-1 font-mono text-[11px] text-cyan-200">
              {selectedNode.id}: {selectedNode.label}
            </div>
          </div>
        </section>

        {/* Right: KPI Stack */}
        <div className="flex flex-col gap-3 lg:col-span-3">
          <section className="soc-panel rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl cipher-card">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Global Threat Radar</span>
              <Radar className="h-4 w-4 text-cyan-300" />
            </div>
            <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-white">
              484
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Active Threat Sources
            </div>
          </section>

          <section className="soc-panel rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl cipher-card">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Attack Volume Trend</span>
              <Activity className="h-4 w-4 text-emerald-300" />
            </div>
            <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-white">
              60,579{" "}
              <span className="text-xs font-normal text-slate-400">Events</span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1">
              {VOLUME_SERIES.map((v, i) => (
                <div
                  key={i}
                  style={{ height: `${v}%` }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-teal-500/35 to-emerald-400/85"
                />
              ))}
            </div>
          </section>

          <section className="soc-panel rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl cipher-card">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>AI Threat Detection</span>
              <ShieldAlert className="h-4 w-4 text-amber-300" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 font-mono">
              <div className="rounded-lg border border-rose-400/20 bg-rose-500/5 p-2">
                <div className="text-[10px] text-rose-300/80">High Risk</div>
                <div className="text-base font-bold tabular-nums text-rose-200">
                  89
                </div>
              </div>
              <div className="rounded-lg border border-amber-400/20 bg-amber-500/5 p-2">
                <div className="text-[10px] text-amber-300/80">Medium</div>
                <div className="text-base font-bold tabular-nums text-amber-200">
                  215
                </div>
              </div>
              <div className="rounded-lg border border-cyan-400/20 bg-cyan-500/5 p-2">
                <div className="text-[10px] text-cyan-300/80">Low</div>
                <div className="text-base font-bold tabular-nums text-cyan-200">
                  1,203
                </div>
              </div>
              <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/5 p-2">
                <div className="text-[10px] text-emerald-300/80">Resolved</div>
                <div className="text-base font-bold tabular-nums text-emerald-200">
                  532
                </div>
              </div>
            </div>

            <div className="mt-3.5">
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">AI Confidence</span>
                <span className="font-mono tabular-nums text-emerald-300">
                  97%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[97%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}


