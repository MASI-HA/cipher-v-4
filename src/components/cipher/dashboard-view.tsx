"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Globe,
  Play,
  Radar,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { TelemetryBadge } from "@/components/cipher/telemetry-badge";

type RegionKey = "Global" | "Asia Pacific" | "Europe" | "North America";
type RangeKey = "24h" | "7d" | "30d";
type ThreatKey = "ALL" | "MITRE ATT&CK" | "DDoS" | "CVE";

const REGION_FACTOR: Record<RegionKey, number> = {
  Global: 1,
  "Asia Pacific": 0.44,
  Europe: 0.36,
  "North America": 0.52,
};

const RANGE_FACTOR: Record<RangeKey, number> = {
  "24h": 1,
  "7d": 4.5,
  "30d": 16.8,
};

const TIMELINE_BARS = [
  42, 68, 55, 84, 72, 95, 63, 78, 91, 58, 74, 88, 66, 82, 96, 70, 61, 86, 77,
  92, 64, 79, 85, 69,
];
const PULSE_BARS = [
  18, 26, 48, 22, 16, 64, 24, 19, 32, 74, 28, 20, 44, 25, 18, 58, 27, 21, 36,
  69, 23, 19, 41, 24,
];
const VOLUME_BARS = [
  30, 44, 38, 52, 61, 49, 73, 56, 68, 82, 64, 77, 59, 85, 72, 91, 67, 79, 88,
  74, 83, 94, 78, 86,
];

const AI_CONFIDENCE = [
  { label: "Malware Classification", pct: 97, bar: "bg-cyan-400" },
  { label: "Anomaly Detection", pct: 94, bar: "bg-amber-400" },
  { label: "Threat Attribution", pct: 89, bar: "bg-sky-400" },
];

const QUICK_TOOLS = [
  {
    id: "auto-recon",
    name: "Auto Recon Engine",
    slug: "auto-recon",
    mode: "SIMULATION",
  },
  {
    id: "exploit-console",
    name: "Exploit Console",
    slug: "exploit-console",
    mode: "SIMULATION",
  },
  {
    id: "playbook",
    name: "Playbook Engine",
    slug: "playbook",
    mode: "SIMULATION",
  },
  {
    id: "subgraph",
    name: "Subdomain Visualizer",
    slug: "subgraph",
    mode: "REAL",
  },
];

export function DashboardView() {
  const { setView } = useCipherStore();
  const [team, setTeam] = useState("Global SOC");
  const [region, setRegion] = useState<RegionKey>("Asia Pacific");
  const [range, setRange] = useState<RangeKey>("24h");
  const [threat, setThreat] = useState<ThreatKey>("MITRE ATT&CK");
  const [search, setSearch] = useState("");
  const [prompt, setPrompt] = useState("");
  const [analystNote, setAnalystNote] = useState<string | null>(null);

  const mult = REGION_FACTOR[region] * RANGE_FACTOR[range];

  const stats = useMemo(() => {
    const threatBias =
      threat === "ALL" ? 1 : threat === "MITRE ATT&CK" ? 1.12 : 0.88;
    return {
      radar: Math.max(42, Math.round(983 * REGION_FACTOR[region] * threatBias)),
      volume: Math.max(12400, Math.round(983421 * mult * 0.14)),
      score: 98,
      blocked: Math.max(320, Math.round(14872 * mult * 0.25)),
      devices: Math.max(1800, Math.round(24389 * REGION_FACTOR[region])),
      incidents: Math.max(4, Math.round(38 * mult * 0.35)),
      loadA: (161.35 * Math.sqrt(Math.max(0.4, mult))).toFixed(2),
      loadB: (96.15 * Math.sqrt(Math.max(0.4, REGION_FACTOR[region]))).toFixed(
        2,
      ),
    };
  }, [mult, region, threat]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const q = prompt.trim();
    if (!q) return;
    setAnalystNote(`Query queued for ${team} (${region} · ${threat}): "${q}"`);
    setPrompt("");
  };

  return (
    <div className="space-y-3.5 pb-8 font-sans text-slate-100">
      {/* Top Filter Bar */}
      <div className="soc-panel flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="relative flex items-center">
            <select
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              className="h-8 appearance-none rounded-lg border border-white/10 bg-[#0d141a] pl-3 pr-7 text-xs font-medium text-slate-200 focus:border-cyan-400/50 focus:outline-none"
            >
              <option>Global SOC</option>
              <option>Red Team</option>
              <option>DFIR Unit</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as RegionKey)}
              className="h-8 appearance-none rounded-lg border border-white/10 bg-[#0d141a] pl-8 pr-7 text-xs font-medium text-slate-200 focus:border-cyan-400/50 focus:outline-none"
            >
              <option value="Asia Pacific">Region: Asia Pacific</option>
              <option value="Global">Region: Global</option>
              <option value="Europe">Region: Europe</option>
              <option value="North America">Region: North America</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative flex items-center">
            <select
              value={range}
              onChange={(e) => setRange(e.target.value as RangeKey)}
              className="h-8 appearance-none rounded-lg border border-white/10 bg-[#0d141a] pl-3 pr-7 text-xs font-medium text-slate-200 focus:border-cyan-400/50 focus:outline-none"
            >
              <option value="24h">Time Range: Last 24 Hours</option>
              <option value="7d">Time Range: Last 7 Days</option>
              <option value="30d">Time Range: Last 30 Days</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative flex items-center">
            <select
              value={threat}
              onChange={(e) => setThreat(e.target.value as ThreatKey)}
              className="h-8 appearance-none rounded-lg border border-white/10 bg-[#0d141a] pl-3 pr-7 text-xs font-medium text-slate-200 focus:border-cyan-400/50 focus:outline-none"
            >
              <option value="MITRE ATT&CK">Threat: MITRE ATT&CK</option>
              <option value="ALL">Threat: ALL</option>
              <option value="DDoS">Threat: DDoS</option>
              <option value="CVE">Threat: CVE</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Name etc..."
              className="h-8 w-48 rounded-lg border border-white/10 bg-[#0d141a] pl-8 pr-3 text-xs text-slate-200 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />
          </label>
          <TelemetryBadge source="fallback" />
        </div>
      </div>

      {/* Main 3-Column SOC Grid */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
        {/* Left: Dual Threat Activity Timelines */}
        <div className="soc-panel flex flex-col justify-between p-4 lg:col-span-3">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-white">
                Threat Activity Timeline
              </h2>
              <Activity className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-4 flex h-28 items-end gap-1 border-b border-white/10 pb-2">
              {TIMELINE_BARS.map((v, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[2px] bg-teal-400/75 transition-all hover:bg-cyan-300"
                  style={{
                    height: `${Math.max(12, Math.min(100, v * Math.sqrt(Math.max(0.5, REGION_FACTOR[region]))))}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span>Spike Telemetry</span>
              <span className="font-mono tabular-nums text-cyan-300">
                {range}
              </span>
            </div>
            <div className="flex h-24 items-end gap-1">
              {PULSE_BARS.map((v, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[2px] bg-cyan-400/60"
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center: Command Title + Globe Stage + Analyst Prompt */}
        <div className="soc-panel flex flex-col justify-between p-5 lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                Security Operations Center
              </h1>
              <p className="mt-0.5 text-xs text-slate-400">
                Real-Time Threat Intelligence & Incident Monitoring
              </p>
            </div>
            <button
              type="button"
              onClick={() => setView("arsenal")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <Zap className="h-3.5 w-3.5 text-cyan-300" />
              Arsenal
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center Orbital Visual */}
          <div className="relative my-4 flex min-h-[250px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#060a0e]">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.22), transparent 62%), radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 18px 18px",
              }}
            />
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-500/[0.05] shadow-[0_0_60px_rgba(34,211,238,0.16)] sm:h-52 sm:w-52">
              <div className="absolute inset-3 rounded-full border border-dashed border-cyan-300/25" />
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-cyan-300/20" />
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-cyan-300/20" />
              <Globe
                className="h-20 w-20 text-cyan-300/80"
                strokeWidth={1.25}
              />
            </div>
            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-md border border-white/10 bg-[#090e13]/90 px-2.5 py-1 text-[11px] text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {region} · {threat}
            </div>
          </div>

          {/* Prompt Bar */}
          <form onSubmit={handleAsk} className="space-y-2">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0d141a] px-3 py-2 focus-within:border-cyan-400/45">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask Threat Intelligence..."
                className="w-full bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-cyan-400/15 text-cyan-200 transition hover:bg-cyan-400/25"
                aria-label="Send query"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            {analystNote && (
              <div className="rounded-md border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-[11px] text-cyan-200">
                {analystNote}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Cpu className="h-3.5 w-3.5 text-slate-400" />
                  My agent
                </span>
                <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                  +3
                </span>
              </div>
              <button
                type="button"
                onClick={() => setView("workspace")}
                className="text-slate-300 transition hover:text-cyan-300"
              >
                AI Security Analyst
              </button>
            </div>
          </form>
        </div>

        {/* Right: Radar + Volume + AI Detection & Confidence */}
        <div className="flex flex-col gap-3.5 lg:col-span-3">
          <div className="soc-panel p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-white">
                Global Threat Radar
              </h2>
              <Radar className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-4 text-center">
              <div className="font-mono text-3xl font-semibold tabular-nums text-white">
                {stats.radar.toLocaleString()}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                Active Threat Sources
              </div>
            </div>
          </div>

          <div className="soc-panel p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-white">
                Attack Volume Trend
              </h2>
              <Activity className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-2 font-mono text-sm font-medium tabular-nums text-slate-200">
              {stats.volume.toLocaleString()}{" "}
              <span className="font-sans text-xs text-slate-400">Events</span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1">
              {VOLUME_BARS.map((v, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[2px] bg-teal-400/70"
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>

          <div className="soc-panel flex-1 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-white">
                AI Threat Detection
              </h2>
              <ShieldCheck className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-b border-white/10 pb-3 text-xs">
              <div>
                <div className="text-slate-400">High Risk</div>
                <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-white">
                  89
                </div>
              </div>
              <div>
                <div className="text-slate-400">Medium</div>
                <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-white">
                  215
                </div>
              </div>
              <div>
                <div className="text-slate-400">Low</div>
                <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-white">
                  1,203
                </div>
              </div>
              <div>
                <div className="text-slate-400">Resolved</div>
                <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-emerald-300">
                  532
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              <div className="text-xs font-medium text-slate-300">
                AI Confidence
              </div>
              {AI_CONFIDENCE.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="font-mono tabular-nums text-slate-200">
                      {item.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${item.bar}`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: 2x2 KPI Grid + Load Sequence */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
          <div className="soc-panel p-4">
            <div className="text-xs text-slate-400">Security Score</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-white">
                {stats.score}%
              </span>
              <span className="text-[11px] text-emerald-400">↑ 2.1%</span>
            </div>
          </div>
          <div className="soc-panel p-4">
            <div className="text-xs text-slate-400">Threats Blocked</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-white">
                {stats.blocked.toLocaleString()}
              </span>
              <span className="text-[11px] text-cyan-400">↑ 3.0%</span>
            </div>
          </div>
          <div className="soc-panel p-4">
            <div className="text-xs text-slate-400">Protected Device</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-white">
                {stats.devices.toLocaleString()}
              </span>
              <span className="text-[11px] text-emerald-400">↑ 1.8%</span>
            </div>
          </div>
          <div className="soc-panel p-4">
            <div className="text-xs text-slate-400">Active Incidents</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-white">
                {stats.incidents}
              </span>
              <span className="text-[11px] text-sky-400">↓ 3.2%</span>
            </div>
          </div>
        </div>

        <div className="soc-panel flex flex-col justify-between p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-5">
              <span className="text-sm font-medium text-white">
                Load Sequence
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <ShieldAlert className="h-3.5 w-3.5 text-cyan-300" />
                <strong className="font-mono tabular-nums text-white">
                  {stats.loadA}
                </strong>{" "}
                Alerts
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <Target className="h-3.5 w-3.5 text-teal-300" />
                <strong className="font-mono tabular-nums text-white">
                  {stats.loadB}
                </strong>{" "}
                Resolve
              </span>
            </div>
            <button
              type="button"
              onClick={() => setView("workspace")}
              className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200"
            >
              Open Workspace <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {QUICK_TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setView("workspace")}
                className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-left text-xs transition hover:border-cyan-400/35 hover:bg-cyan-400/[0.06]"
              >
                <span className="flex items-center gap-1.5 truncate font-medium text-slate-200">
                  <Play className="h-3 w-3 shrink-0 text-cyan-300" />
                  <span className="truncate">{tool.name}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
