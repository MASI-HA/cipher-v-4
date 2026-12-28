"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Globe,
  Play,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { TelemetryBadge } from "@/components/cipher/telemetry-badge";

type Accent = "cyan" | "violet" | "rose" | "emerald";

const KPI_CARDS: Array<{
  label: string;
  value: string;
  delta: string;
  accent: Accent;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    label: "SCANS COMPLETED",
    value: "247",
    delta: "+12.4%",
    accent: "cyan",
    icon: Zap,
  },
  {
    label: "THREATS DETECTED",
    value: "18",
    delta: "+3 CRITICAL",
    accent: "rose",
    icon: ShieldAlert,
  },
  {
    label: "ACTIVE TARGETS",
    value: "38",
    delta: "+5 TODAY",
    accent: "violet",
    icon: Target,
  },
  {
    label: "SYSTEM UPTIME",
    value: "99.97%",
    delta: "30 DAYS",
    accent: "emerald",
    icon: Activity,
  },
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
  {
    label: "MEMORY",
    value: "61%",
    pct: 61,
    bar: "from-violet-400 to-fuchsia-400",
  },
  {
    label: "SCAN RATE",
    value: "59 RPS",
    pct: 59,
    bar: "from-amber-400 to-yellow-300",
  },
  {
    label: "NETWORK I/O",
    value: "15 MB/s",
    pct: 48,
    bar: "from-emerald-400 to-teal-300",
  },
];

const TOP_COUNTRIES = [
  {
    code: "US",
    name: "USA",
    count: "1,247",
    pct: 96,
    bar: "from-rose-500 to-pink-400",
  },
  {
    code: "DE",
    name: "Germany",
    count: "892",
    pct: 74,
    bar: "from-amber-400 to-yellow-300",
  },
  {
    code: "GB",
    name: "UK",
    count: "743",
    pct: 62,
    bar: "from-cyan-400 to-sky-400",
  },
  {
    code: "JP",
    name: "Japan",
    count: "621",
    pct: 52,
    bar: "from-violet-400 to-indigo-400",
  },
  {
    code: "FR",
    name: "France",
    count: "489",
    pct: 42,
    bar: "from-emerald-400 to-teal-400",
  },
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

const ACCENT_MAP: Record<
  Accent,
  { border: string; glow: string; badge: string }
> = {
  cyan: {
    border: "hover:border-cyan-300/45",
    glow: "rgba(34,211,238,0.16)",
    badge: "text-cyan-300 bg-cyan-400/10 border-cyan-400/25",
  },
  rose: {
    border: "hover:border-rose-300/45",
    glow: "rgba(251,113,133,0.16)",
    badge: "text-rose-300 bg-rose-400/10 border-rose-400/25",
  },
  violet: {
    border: "hover:border-violet-300/45",
    glow: "rgba(167,139,250,0.16)",
    badge: "text-violet-300 bg-violet-400/10 border-violet-400/25",
  },
  emerald: {
    border: "hover:border-emerald-300/45",
    glow: "rgba(52,211,153,0.16)",
    badge: "text-emerald-300 bg-emerald-400/10 border-emerald-400/25",
  },
};

function GlassCard({
  children,
  className = "",
  glow = "rgba(34,211,238,0.14)",
}: {
  children: React.ReactNode;
  className?: string;
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#090d16]/75 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/35 ${className}`}
      style={{
        backgroundImage: `radial-gradient(380px circle at var(--sx, 50%) var(--sy, 0%), ${glow}, transparent 65%)`,
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-70" />
      {children}
    </div>
  );
}

export function DashboardView() {
  const { setView } = useCipherStore();
  const [selectedVector, setSelectedVector] = useState<string>("DDoS (35%)");

  const vectors = useMemo(
    () => [
      { label: "DDoS (35%)", pct: 35, color: "#fb7185" },
      { label: "SQL Injection (22%)", pct: 22, color: "#facc15" },
      { label: "XSS (18%)", pct: 18, color: "#a78bfa" },
      { label: "Brute Force (15%)", pct: 15, color: "#fb923c" },
      { label: "Port Scan (10%)", pct: 10, color: "#22d3ee" },
    ],
    [],
  );

  return (
    <div className="relative space-y-6 pb-10">
      {/* Ambient liquid-glass aura */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute left-1/2 top-[-140px] h-[520px] w-[980px] -translate-x-1/2 rounded-full opacity-35 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle at 30% 40%, rgba(34,211,238,0.32), transparent 58%), radial-gradient(circle at 75% 50%, rgba(139,92,246,0.28), transparent 60%)",
          }}
        />
      </div>

      {/* Header + Compact Telemetry Pill */}
      <GlassCard className="p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">
                <Sparkles className="h-3 w-3" />
                Command Center · OSINT Mode
              </span>
              <TelemetryBadge source="fallback" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Operator
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              Real-time intelligence streaming · 25 modules loaded · 24/7 scans
              this session.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setView("arsenal")}
              className="group inline-flex items-center gap-2 rounded-2xl border border-cyan-300/40 bg-gradient-to-r from-cyan-400/25 to-violet-500/20 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_12px_35px_rgba(34,211,238,0.2)] transition-all hover:scale-[1.02] hover:border-cyan-200"
            >
              <Zap className="h-4 w-4 text-cyan-300" />
              Launch Operation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </GlassCard>

      {/* KPI Bento */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          const style = ACCENT_MAP[card.accent];
          return (
            <GlassCard
              key={card.label}
              glow={style.glow}
              className={`p-5 ${style.border}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  {card.label}
                </span>
                <span className={`rounded-xl border p-2 ${style.badge}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-4 font-mono text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                {card.value}
              </div>
              <div className="mt-2 font-mono text-[11px] text-slate-400 tabular-nums">
                {card.delta}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Attack Activity + Risk Distribution */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Attack Activity
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Last 24 hours · Real-time wave
              </p>
            </div>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
              LIVE STREAM
            </span>
          </div>

          <svg viewBox="0 0 600 190" className="h-48 w-full overflow-visible">
            <defs>
              <linearGradient id="waveCyan" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="55%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#fb7185" />
              </linearGradient>
              <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,145 C65,90 110,165 170,105 C230,45 275,155 340,120 C405,85 455,160 520,85 C555,48 580,75 600,65 L600,190 L0,190 Z"
              fill="url(#waveFill)"
            />
            <path
              d="M0,145 C65,90 110,165 170,105 C230,45 275,155 340,120 C405,85 455,160 520,85 C555,48 580,75 600,65"
              fill="none"
              stroke="url(#waveCyan)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Risk Distribution
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Active findings posture
              </p>
            </div>
            <ShieldCheck className="h-4 w-4 text-cyan-300" />
          </div>

          <div className="flex items-center gap-6">
            <div className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-white/10 bg-slate-950/70">
              <div
                className="h-28 w-28 rounded-full"
                style={{
                  background:
                    "conic-gradient(#22d3ee 0% 42%, #a78bfa 42% 68%, #fb7185 68% 84%, #34d399 84% 100%)",
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 14px), #000 0)",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 14px), #000 0)",
                }}
              />
              <div className="absolute text-center font-mono">
                <div className="text-lg font-bold text-white tabular-nums">
                  18
                </div>
                <div className="text-[9px] uppercase tracking-widest text-slate-400">
                  OPEN
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 font-mono text-xs">
              {[
                { name: "Critical", val: "3", dot: "bg-rose-400" },
                { name: "High", val: "6", dot: "bg-violet-400" },
                { name: "Medium", val: "5", dot: "bg-cyan-400" },
                { name: "Low", val: "4", dot: "bg-emerald-400" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 text-slate-300">
                    <span className={`h-2 w-2 rounded-full ${row.dot}`} />
                    {row.name}
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {row.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Module Performance + System Telemetry */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Module Performance
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Success rate per module
              </p>
            </div>
            <Radar className="h-4 w-4 text-cyan-300" />
          </div>
          <div className="space-y-3.5">
            {MODULE_PERF.map((m) => (
              <div key={m.name} className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-slate-200">{m.name}</span>
                  <span className="text-slate-400 tabular-nums">
                    {m.score}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${m.color} transition-all duration-500`}
                    style={{ width: `${m.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                System Telemetry
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Runtime resource envelope
              </p>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
              NOMINAL
            </span>
          </div>
          <div className="space-y-4">
            {TELEMETRY_BARS.map((t) => (
              <div key={t.label} className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Cpu className="h-3.5 w-3.5 text-cyan-300" />
                    {t.label}
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {t.value}
                  </span>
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
        </GlassCard>
      </div>

      {/* Attack Vectors + Top Target Countries */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Attack Vectors
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Interactive distribution by type
              </p>
            </div>
            <span className="font-mono text-[11px] text-cyan-300">
              {selectedVector}
            </span>
          </div>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div
              className="h-40 w-40 shrink-0 rounded-full border border-white/10 transition-transform duration-300 hover:scale-105"
              style={{
                background:
                  "conic-gradient(#fb7185 0% 35%, #facc15 35% 57%, #a78bfa 57% 75%, #fb923c 75% 90%, #22d3ee 90% 100%)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 22px), #000 0)",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 22px), #000 0)",
              }}
            />
            <div className="grid w-full grid-cols-2 gap-2.5 font-mono text-xs">
              {vectors.map((v) => (
                <button
                  key={v.label}
                  type="button"
                  onMouseEnter={() => setSelectedVector(v.label)}
                  onClick={() => setSelectedVector(v.label)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition ${
                    selectedVector === v.label
                      ? "border-cyan-300/50 bg-cyan-400/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: v.color }}
                  />
                  <span className="truncate">{v.label}</span>
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Top Target Countries
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Geolocated event volume
              </p>
            </div>
            <Globe className="h-4 w-4 text-cyan-300" />
          </div>
          <div className="space-y-3.5">
            {TOP_COUNTRIES.map((c) => (
              <div key={c.code} className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="flex items-center gap-2 text-slate-200">
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-cyan-200">
                      {c.code}
                    </span>
                    {c.name}
                  </span>
                  <span className="text-slate-300 tabular-nums">{c.count}</span>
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
        </GlassCard>
      </div>

      {/* Quick Launch + Active Investigation */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300">
              Quick Launch
            </h2>
            <button
              type="button"
              onClick={() => setView("arsenal")}
              className="font-mono text-[11px] text-cyan-300 hover:text-cyan-200"
            >
              All tools →
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setView("workspace")}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all hover:border-cyan-300/45 hover:bg-cyan-400/10"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Play className="h-3.5 w-3.5 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
                    {tool.name}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400">
                    {tool.slug}
                  </div>
                </div>
                <span className="rounded-md border border-white/10 bg-slate-950/70 px-2 py-0.5 font-mono text-[9px] text-slate-300">
                  {tool.mode}
                </span>
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Active Investigation
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            </div>
            <div className="mt-3 font-mono text-xl font-bold text-white">
              target-corp.com
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center font-mono">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xl font-bold text-cyan-300 tabular-nums">
                  14
                </div>
                <div className="text-[9px] text-slate-400">SUBDOMAINS</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xl font-bold text-amber-300 tabular-nums">
                  4
                </div>
                <div className="text-[9px] text-slate-400">OPEN PORTS</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xl font-bold text-rose-300 tabular-nums">
                  3
                </div>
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
        </GlassCard>
      </div>
    </div>
  );
}
