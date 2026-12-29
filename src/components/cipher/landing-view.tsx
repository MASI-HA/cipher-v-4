"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Database,
  FileText,
  Globe,
  Lock,
  Radar,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { DeviceDashboard } from "@/components/cipher/device-dashboard";
import { LiveThreatMap } from "@/components/cipher/threat-map";

type ModuleCard = {
  id: string;
  title: string;
  count: string;
  desc: string;
  accent: "cyan" | "violet" | "rose" | "emerald";
  span?: string;
  icon: React.ComponentType<{ className?: string }>;
};

const MODULES: ModuleCard[] = [
  {
    id: "recon",
    title: "Recon",
    count: "6 TOOLS",
    desc: "Subdomain enum, DNS, WHOIS, certificate transparency & surface mapping.",
    accent: "cyan",
    span: "md:col-span-2",
    icon: Radar,
  },
  {
    id: "osint",
    title: "OSINT",
    count: "5 TOOLS",
    desc: "Username graph, breach correlation & attribution trails.",
    accent: "violet",
    icon: Search,
  },
  {
    id: "exploit",
    title: "Exploit",
    count: "5 TOOLS",
    desc: "CVE chaining, payload synthesis & isolated sandbox runs.",
    accent: "rose",
    icon: ShieldAlert,
  },
  {
    id: "network",
    title: "Network",
    count: "4 TOOLS",
    desc: "Port sweeps, banner probes & TLS posture audits.",
    accent: "emerald",
    icon: Globe,
  },
  {
    id: "intel",
    title: "Intel",
    count: "3 TOOLS",
    desc: "IOC ingest, MITRE ATT&CK alignment & STIX bundles.",
    accent: "cyan",
    icon: Database,
  },
  {
    id: "reports",
    title: "Reports",
    count: "2 TOOLS",
    desc: "Signed executive briefs, HTML/PDF exports & diff logs.",
    accent: "violet",
    span: "md:col-span-3",
    icon: FileText,
  },
];

const CAPABILITIES = [
  {
    key: "ssrf",
    title: "ZERO-TRUST SSRF SHIELD",
    detail: "1,247 private ranges blocked at the gateway",
    metricLabel: "PRIVATE RANGES",
    metricValue: "1,247",
    icon: Lock,
  },
  {
    key: "audit",
    title: "TAMPER-EVIDENT AUDIT",
    detail: "SHA-256 hash chain on every action",
    metricLabel: "AUDIT RULES",
    metricValue: "247",
    icon: Activity,
  },
  {
    key: "sandbox",
    title: "SANDBOXED EXECUTION",
    detail: "user+net+pid+mnt isolation per module",
    metricLabel: "MODULES LOADED",
    metricValue: "26",
    icon: Cpu,
  },
  {
    key: "probe",
    title: "CLIENT-SIDE FINGERPRINTING",
    detail: "Your device reports its own profile — nothing leaves",
    metricLabel: "IOCS TRACKED",
    metricValue: "8.4M",
    icon: Shield,
  },
];

const STATS = [
  { label: "MODULES LOADED", value: "26" },
  { label: "CVE ENTRIES", value: "241.8K" },
  { label: "IOCS TRACKED", value: "8.4M" },
  { label: "AUDIT RULES", value: "247" },
  { label: "PRIVATE RANGES", value: "1,247" },
  { label: "MITRE TACTICS", value: "14" },
];

const ACCENT_RING: Record<ModuleCard["accent"], string> = {
  cyan: "from-cyan-400/20 via-cyan-500/5 to-transparent border-cyan-400/25 text-cyan-200",
  violet:
    "from-violet-400/20 via-fuchsia-500/5 to-transparent border-violet-400/25 text-violet-200",
  rose: "from-rose-400/20 via-orange-500/5 to-transparent border-rose-400/25 text-rose-200",
  emerald:
    "from-emerald-400/20 via-teal-500/5 to-transparent border-emerald-400/25 text-emerald-200",
};

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#090d16]/75 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/35 ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgba(34,211,238,0.12), transparent 60%)",
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-70" />
      {children}
    </div>
  );
}

export function LandingView() {
  const { setView } = useCipherStore();
  const [activeCap, setActiveCap] = useState(CAPABILITIES[0].key);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const update = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const highlightedStat = useMemo(
    () => CAPABILITIES.find((c) => c.key === activeCap)?.metricLabel,
    [activeCap],
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05070d] text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-100">
      {/* Ambient liquid-glass theater background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full opacity-45 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle at 30% 35%, rgba(34,211,238,0.34), transparent 55%), radial-gradient(circle at 75% 45%, rgba(139,92,246,0.32), transparent 60%)",
          }}
        />
        <div
          className="absolute -bottom-48 right-[-10%] h-[520px] w-[520px] rounded-full bg-cyan-400/15 blur-[150px]"
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148,163,184,0.28) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, black 25%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[420px] opacity-25"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, rgba(34,211,238,0.22), rgba(168,85,247,0.18), rgba(16,185,129,0.14), rgba(34,211,238,0.22))",
            filter: "blur(90px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-24 px-4 py-10 sm:px-6 lg:px-8">
        {/* 1. HERO + LIVE PROBE */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6 lg:pt-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-[11px] tracking-widest text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              SYSTEM ONLINE · V3.5.8-APEX
              <span className="text-cyan-300/60 tabular-nums">{clock}</span>
            </div>

            <h1 className="bg-gradient-to-br from-white via-slate-100 to-cyan-300/80 bg-clip-text text-6xl font-black tracking-tight text-transparent sm:text-7xl">
              CIPHER
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Zero-trust reconnaissance, threat intelligence, and adversary
              emulation — engineered with local-first telemetry and glassmorphic
              precision.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setView?.("dashboard")}
                className="group inline-flex items-center gap-2 rounded-2xl border border-cyan-300/40 bg-gradient-to-r from-cyan-400/25 to-sky-500/20 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_12px_40px_rgba(34,211,238,0.22)] backdrop-blur-xl transition-all duration-200 hover:scale-[1.02] hover:border-cyan-200/70"
              >
                <Terminal className="h-4 w-4 text-cyan-300" />
                Enter Command Deck
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => setView?.("arsenal")}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs uppercase tracking-wider text-slate-200 backdrop-blur-xl transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Sparkles className="h-4 w-4 text-violet-300" />
                Explore Arsenal
              </button>
            </div>
          </div>

          <SpotlightCard className="p-4 sm:p-5 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Live Browser Telemetry
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                ZERO EXFILTRATION
              </span>
            </div>
            <DeviceDashboard compact />
          </SpotlightCard>
        </section>

        {/* 2. MODULES BENTO */}
        <section className="space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300/80">
                Operational Modules
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                26 Modules · One Engine
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Sandboxed, audited, and chainable inside a single glass workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <SpotlightCard key={m.id} className={`p-6 ${m.span ?? ""}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${ACCENT_RING[m.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-widest text-slate-300 tabular-nums">
                      {m.count}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {m.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setView?.("arsenal")}
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    Inspect module
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* 3. ADVERSARY SPLIT + INTERACTIVE METRICS */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300">
              Capabilities
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built like an{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                adversary.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Every layer mirrors real red-team tradecraft — from SSRF shields
              to SHA-256 audit chains.
            </p>

            <div className="space-y-2.5 pt-2">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                const active = cap.key === activeCap;
                return (
                  <button
                    key={cap.key}
                    type="button"
                    onClick={() => setActiveCap(cap.key)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                      active
                        ? "border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_30px_rgba(34,211,238,0.12)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                    }`}
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <div>
                      <div className="font-mono text-xs font-semibold tracking-wider text-white">
                        {cap.title}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {cap.detail}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
            {STATS.map((s) => {
              const isFocus = highlightedStat === s.label;
              return (
                <SpotlightCard
                  key={s.label}
                  className={`flex flex-col justify-between p-6 ${
                    isFocus ? "ring-1 ring-cyan-400/60 border-cyan-300/50" : ""
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    {s.label}
                  </span>
                  <span className="mt-6 font-mono text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                    {s.value}
                  </span>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* 4. THREAT THEATER */}
        <SpotlightCard className="p-5 sm:p-7">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/85 sm:min-h-[380px] lg:col-span-7">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.12),transparent_65%)]" />
              <div className="relative h-full min-h-[340px] w-full sm:min-h-[380px] [&>div]:h-full [&>div]:min-h-[340px] sm:[&>div]:min-h-[380px]">
                <LiveThreatMap />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-rose-200">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-ping" />
                Threat Intelligence
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Real attacks. Real cities.
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                23 cities, 12 attack vectors, 15 ports. Sanitized payload traces
                mapped to MITRE ATT&CK v15 with instant click-through
                inspection.
              </p>
              <button
                type="button"
                onClick={() => setView?.("threatmap")}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/[0.06] px-5 py-3 font-mono text-xs uppercase tracking-wider text-white transition-all hover:border-cyan-300/50 hover:bg-cyan-400/15"
              >
                Launch Pentest Console
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
