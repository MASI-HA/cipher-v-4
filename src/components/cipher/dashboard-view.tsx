"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Filter,
  Globe,
  Play,
  Radar,
  Search,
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

const REGION_MULTIPLIER: Record<RegionKey, number> = {
  Global: 1,
  "Asia Pacific": 0.42,
  Europe: 0.34,
  "North America": 0.48,
};

const RANGE_MULTIPLIER: Record<RangeKey, number> = {
  "24h": 1,
  "7d": 4.6,
  "30d": 17.2,
};

const AI_CONFIDENCE = [
  { label: "Malware Classification", pct: 97, bar: "from-cyan-400 to-sky-400" },
  { label: "Anomaly Detection", pct: 94, bar: "from-amber-400 to-orange-400" },
  { label: "Threat Attribution", pct: 89, bar: "from-violet-400 to-fuchsia-400" },
];

const MODULE_PERF = [
  { name: "WHOIS", score: 98, color: "from-cyan-400 to-sky-500" },
  { name: "DNS", score: 94, color: "from-emerald-400 to-teal-500" },
  { name: "Subdom", score: 86, color: "from-violet-400 to-purple-500" },
  { name: "SSL", score: 91, color: "from-amber-400 to-orange-500" },
  { name: "Ports", score: 75, color: "from-rose-400 to-pink-500" },
  { name: "CVE", score: 88, color: "from-cyan-300 to-indigo-400" },
];

const TELEMETRY_BARS = [
  { label: "CPU LOAD", value: "63%", pct: 63, bar: "from-cyan-400 to-sky-400" },
  { label: "MEMORY", value: "61%", pct: 61, bar: "from-violet-400 to-fuchsia-400" },
  { label: "SCAN RATE", value: "59 RPS", pct: 59, bar: "from-amber-400 to-yellow-300" },
  { label: "NETWORK I/O", value: "15 MB/s", pct: 48, bar: "from-emerald-400 to-teal-300" },
];

const COUNTRY_ROWS = [
  { code: "US", name: "USA", base: 1247, region: "North America" as RegionKey, bar: "from-rose-500 to-pink-400" },
  { code: "DE", name: "Germany", base: 892, region: "Europe" as RegionKey, bar: "from-amber-400 to-yellow-300" },
  { code: "GB", name: "UK", base: 743, region: "Europe" as RegionKey, bar: "from-cyan-400 to-sky-400" },
  { code: "JP", name: "Japan", base: 621, region: "Asia Pacific" as RegionKey, bar: "from-violet-400 to-indigo-400" },
  { code: "FR", name: "France", base: 489, region: "Europe" as RegionKey, bar: "from-emerald-400 to-teal-400" },
];

const QUICK_TOOLS = [
  { id: "auto-recon", name: "Auto Recon Engine", slug: "auto-recon", mode: "SIMULATION" },
  { id: "exploit-console", name: "Exploit Console", slug: "exploit-console", mode: "SIMULATION" },
  { id: "playbook", name: "Playbook Engine", slug: "playbook", mode: "SIMULATION" },
  { id: "subgraph", name: "Subdomain Visualizer", slug: "subgraph", mode: "REAL" },
];

function SocCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={handleMove} className={`soc-card ${className}`}>
      {children}
    </div>
  );
}

export function DashboardView() {
  const { setView } = useCipherStore();
  const [region, setRegion] = useState<RegionKey>("Global");
  const [range, setRange] = useState<RangeKey>("24h");
  const [threat, setThreat] = useState<ThreatKey>("ALL");
  const [query, setQuery] = useState("");
  const [selectedVector, setSelectedVector] = useState("DDoS (35%)");

  const factor = REGION_MULTIPLIER[region] * RANGE_MULTIPLIER[range];

  const metrics = useMemo(() => {
    const threatBias = threat === "ALL" ? 1 : threat === "MITRE ATT&CK" ? 1.18 : 0.84;
    return {
      scans: Math.max(12, Math.round(247 * factor)),
      threats: Math.max(2, Math.round(18 * factor * threatBias)),
      targets: Math.max(4, Math.round(38 * Math.sqrt(factor))),
      radarSources: Math.max(38, Math.round(983 * REGION_MULTIPLIER[region] * threatBias)),
      volumeEvents: Math.max(1420, Math.round(983421 * factor * 0.12)),
    };
  }, [factor, region, threat]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COUNTRY_ROWS.filter((c) => {
      const matchesQuery = !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
      return matchesQuery;
    }).map((c) => {
      const regionBoost = region === "Global" || c.region === region ? 1 : 0.35;
      const count = Math.max(15, Math.round(c.base * factor * regionBoost));
      return { ...c, count };
    });
    const maxCount = Math.max(1, ...list.map((x) => x.count));
    return list.map((x) => ({ ...x, pct: Math.round((x.count / maxCount) * 100) }));
  }, [factor, query, region]);

  const vectors = [
    { label: "DDoS (35%)", color: "#fb7185" },
    { label: "SQL Injection (22%)", color: "#facc15" },
    { label: "XSS (18%)", color: "#a78bfa" },
    { label: "Brute Force (15%)", color: "#fb923c" },
    { label: "Port Scan (10%)", color: "#22d3ee" },
  ];

  return (
    <div className="space-y-5 pb-10">
      {/* SOC Filter Bar + Single Telemetry Badge */}
      <SocCard className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">
                <Sparkles className="h-3 w-3" />
                Security Operations Center
              </span>
              <TelemetryBadge source="fallback" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              Command Center{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                · {region}
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter country / code..."
                className="h-9 w-44 rounded-xl border border-white/10 bg-slate-950/75 pl-8 pr-3 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-300/50 focus:outline-none"
              />
            </label>

            <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-slate-950/75 p-1 font-mono text-[11px]">
              <Filter className="ml-1.5 h-3.5 w-3.5 text-cyan-300" />
              {(["Global", "Asia Pacific", "Europe", "North America"] as RegionKey[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    region === r ? "bg-cyan-400/20 text-cyan-200" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {r === "North America" ? "NA" : r === "Asia Pacific" ? "APAC" : r}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl border border-white/10 bg-slate-950/75 p-1 font-mono text-[11px]">
              {(["24h", "7d", "30d"] as RangeKey[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setRange(t)}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    range === t ? "bg-violet-400/20 text-violet-200" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <select
              value={threat}
              onChange={(e) => setThreat(e.target.value as ThreatKey)}
              className="h-9 rounded-xl border border-white/10 bg-slate-950/75 px-3 font-mono text-xs text-slate-200 focus:border-cyan-300/50 focus:outline-none"
            >
              <option value="ALL">Threat: ALL</option>
              <option value="MITRE ATT&CK">MITRE ATT&CK</option>
              <option value="DDoS">DDoS</option>
              <option value="CVE">CVE</option>
            </select>

            <button
              type="button"
              onClick={() => setView("arsenal")}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-cyan-300/40 bg-gradient-to-r from-cyan-400/25 to-violet-500/20 px-4 font-mono text-xs font-semibold text-white transition hover:border-cyan-200"
            >
              <Zap className="h-3.5 w-3.5 text-cyan-300" />
              Launch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </SocCard>

      {/* Primary SOC Bento: Center Radar/Timeline + Right Intelligence Column */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <SocCard className="min-h-[300px] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">Threat Activity Timeline</h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  {threat} · {region} · {range} window
                </p>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] text-emerald-300">
                STREAM NOMINAL
              </span>
            </div>

            <div className="group/wave relative mt-5">
              <div className="pointer-events-none absolute right-2 top-0 z-10 rounded-lg border border-cyan-300/30 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] text-cyan-200 opacity-0 transition-opacity group-hover/wave:opacity-100">
                Peak: {Math.round(140 * Math.sqrt(factor))} req/s
              </div>
              <svg viewBox="0 0 640 190" className="h-48 w-full overflow-visible">
                <defs>
                  <linearGradient id="socWaveStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="55%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#fb7185" />
                  </linearGradient>
                  <linearGradient id="socWaveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,148 C70,92 120,162 185,104 C250,46 300,152 370,118 C435,86 490,156 560,82 C592,48 618,74 640,62 L640,190 L0,190 Z"
                  fill="url(#socWaveFill)"
                />
                <path
                  d="M0,148 C70,92 120,162 185,104 C250,46 300,152 370,118 C435,86 490,156 560,82 C592,48 618,74 640,62"
                  fill="none"
                  stroke="url(#socWaveStroke)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </SocCard>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "SCANS", value: metrics.scans.toLocaleString(), delta: "+12.4%", icon: Zap, tone: "text-cyan-300" },
              { label: "THREATS", value: metrics.threats.toLocaleString(), delta: threat, icon: ShieldAlert, tone: "text-rose-300" },
              { label: "TARGETS", value: metrics.targets.toLocaleString(), delta: region, icon: Target, tone: "text-violet-300" },
              { label: "UPTIME", value: "99.97%", delta: "30 DAYS", icon: Activity, tone: "text-emerald-300" },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <SocCard key={k.label} className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">{k.label}</span>
                    <Icon className={`h-4 w-4 ${k.tone}`} />
                  </div>
                  <div className="mt-3 font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    {k.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-slate-400 tabular-nums">{k.delta}</div>
                </SocCard>
              );
            })}
          </div>
        </div>

        {/* Right Intelligence Column */}
        <div className="space-y-4 xl:col-span-4">
          <SocCard className="p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Global Threat Radar
              </span>
              <Radar className="h-4 w-4 text-cyan-300" />
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <div className="font-mono text-4xl font-bold text-white tabular-nums">
                  {metrics.radarSources.toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-slate-400">Active threat sources</div>
              </div>
              <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200 tabular-nums">
                {metrics.volumeEvents.toLocaleString()} ev
              </span>
            </div>
          </SocCard>

          <SocCard className="p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                AI Confidence
              </span>
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
            </div>
            <div className="mt-4 space-y-3.5">
              {AI_CONFIDENCE.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-slate-200">{item.label}</span>
                    <span className="text-white tabular-nums">{item.pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.bar}`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SocCard>
        </div>
      </div>

      {/* Module Performance + System Telemetry */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <SocCard className="p-6 lg:col-span-6">
          <h2 className="text-base font-semibold text-white">Module Performance</h2>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Success rate per module
          </p>
          <div className="space-y-3">
            {MODULE_PERF.map((m) => (
              <div key={m.name} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-slate-200">{m.name}</span>
                  <span className="text-slate-400 tabular-nums">{m.score}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${m.color}`}
                    style={{ width: `${m.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SocCard>

        <SocCard className="p-6 lg:col-span-6">
          <h2 className="text-base font-semibold text-white">System Telemetry</h2>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-slate-400">
            Runtime resource envelope
          </p>
          <div className="space-y-3.5">
            {TELEMETRY_BARS.map((t) => (
              <div key={t.label} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Cpu className="h-3.5 w-3.5 text-cyan-300" />
                    {t.label}
                  </span>
                  <span className="text-white tabular-nums">{t.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${t.bar}`}
                    style={{ width: `${t.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SocCard>
      </div>

      {/* Attack Vectors + Top Target Countries */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <SocCard className="p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Attack Vectors</h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Interactive vector focus
              </p>
            </div>
            <span className="font-mono text-xs text-cyan-300">{selectedVector}</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 font-mono text-xs sm:grid-cols-3">
            {vectors.map((v) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setSelectedVector(v.label)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                  selectedVector === v.label
                    ? "border-cyan-300/50 bg-cyan-400/15 text-white"
                    : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25"
                }`}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: v.color }} />
                <span className="truncate">{v.label}</span>
              </button>
            ))}
          </div>
        </SocCard>

        <SocCard className="p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Top Target Countries</h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Clean ISO codes · No mojibake
              </p>
            </div>
            <Globe className="h-4 w-4 text-cyan-300" />
          </div>
          <div className="space-y-3">
            {filteredCountries.map((c) => (
              <div key={c.code} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="flex items-center gap-2 text-slate-200">
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-cyan-200">
                      {c.code}
                    </span>
                    {c.name}
                  </span>
                  <span className="text-slate-300 tabular-nums">{c.count.toLocaleString()}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SocCard>
      </div>

      {/* Quick Launch + Active Investigation */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <SocCard className="p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300">Quick Launch</h2>
            <button
              type="button"
              onClick={() => setView("arsenal")}
              className="font-mono text-[11px] text-cyan-300 hover:text-cyan-200"
            >
              All tools -&gt;
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setView("workspace")}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Play className="h-3.5 w-3.5 text-cyan-300" />
                    {tool.name}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400">{tool.slug}</div>
                </div>
                <span className="rounded-md border border-white/10 bg-slate-950/70 px-2 py-0.5 font-mono text-[9px] text-slate-300">
                  {tool.mode}
                </span>
              </button>
            ))}
          </div>
        </SocCard>

        <SocCard className="flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Active Investigation
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-3 font-mono text-xl font-bold text-white">target-corp.com</div>
            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center font-mono">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xl font-bold text-cyan-300 tabular-nums">14</div>
                <div className="text-[9px] text-slate-400">SUBDOMAINS</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xl font-bold text-amber-300 tabular-nums">4</div>
                <div className="text-[9px] text-slate-400">OPEN PORTS</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xl font-bold text-rose-300 tabular-nums">3</div>
                <div className="text-[9px] text-slate-400">FINDINGS</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setView("workspace")}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-300/35 bg-white/[0.06] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:border-cyan-200 hover:bg-cyan-400/15"
          >
            Open Workspace
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </SocCard>
      </div>
    </div>
  );
}