"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  Globe,
  Pause,
  Play,
  ShieldAlert,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

type VectorType =
  | "DDOS"
  | "SQL INJECTION"
  | "XSS"
  | "XXE"
  | "RCE"
  | "BRUTE FORCE"
  | "PORT SCAN"
  | "PHISHING";

interface AttackVector {
  id: string;
  vector: VectorType;
  severity: "CRIT" | "HIGH" | "MED";
  sourceCode: string;
  sourceCity: string;
  sourceCountry: string;
  targetCode: string;
  targetCity: string;
  targetCountry: string;
  portService: string;
  payload: string;
  detectedUtc: string;
  blocked: boolean;
  path: string;
  color: string;
}

const SEVERITY_GLOW: Record<AttackVector["severity"], string> = {
  CRIT: "border-rose-400/45 bg-rose-500/15 text-rose-200",
  HIGH: "border-amber-400/45 bg-amber-500/15 text-amber-200",
  MED: "border-cyan-400/45 bg-cyan-500/15 text-cyan-200",
};

const VECTORS: AttackVector[] = [
  {
    id: "vec-1",
    vector: "PHISHING",
    severity: "CRIT",
    sourceCode: "SG",
    sourceCity: "Singapore",
    sourceCountry: "Singapore",
    targetCode: "KR",
    targetCity: "Seoul",
    targetCountry: "S. Korea",
    portService: "22/tcp · SSH",
    payload: "office365-update.cf",
    detectedUtc: "16:29:54 UTC",
    blocked: true,
    path: "M 775 245 Q 640 120 515 165",
    color: "#fb7185",
  },
  {
    id: "vec-2",
    vector: "DDOS",
    severity: "CRIT",
    sourceCode: "US",
    sourceCity: "Ashburn",
    sourceCountry: "United States",
    targetCode: "DE",
    targetCity: "Frankfurt",
    targetCountry: "Germany",
    portService: "443/tcp · HTTPS",
    payload: "syn-flood-burst-94k",
    detectedUtc: "16:29:41 UTC",
    blocked: true,
    path: "M 245 195 Q 395 85 515 165",
    color: "#38bdf8",
  },
  {
    id: "vec-3",
    vector: "BRUTE FORCE",
    severity: "HIGH",
    sourceCode: "BR",
    sourceCity: "Sao Paulo",
    sourceCountry: "Brazil",
    targetCode: "NL",
    targetCity: "Amsterdam",
    targetCountry: "Netherlands",
    portService: "3389/tcp · RDP",
    payload: "cred-spray-wave-07",
    detectedUtc: "16:29:28 UTC",
    blocked: true,
    path: "M 335 315 Q 420 210 505 162",
    color: "#fbbf24",
  },
  {
    id: "vec-4",
    vector: "RCE",
    severity: "CRIT",
    sourceCode: "JP",
    sourceCity: "Tokyo",
    sourceCountry: "Japan",
    targetCode: "GB",
    targetCity: "London",
    targetCountry: "United Kingdom",
    portService: "8443/tcp · API",
    payload: "deser-probe-v4",
    detectedUtc: "16:29:12 UTC",
    blocked: false,
    path: "M 835 205 Q 670 110 492 160",
    color: "#c084fc",
  },
  {
    id: "vec-5",
    vector: "SQL INJECTION",
    severity: "HIGH",
    sourceCode: "IN",
    sourceCity: "Mumbai",
    sourceCountry: "India",
    targetCode: "AE",
    targetCity: "Dubai",
    targetCountry: "UAE",
    portService: "5432/tcp · PG",
    payload: "union-select-probe",
    detectedUtc: "16:28:59 UTC",
    blocked: true,
    path: "M 675 268 Q 645 225 612 218",
    color: "#34d399",
  },
];

const VECTOR_FILTERS: Array<"ALL" | VectorType> = [
  "ALL",
  "DDOS",
  "SQL INJECTION",
  "XSS",
  "XXE",
  "RCE",
  "BRUTE FORCE",
  "PORT SCAN",
  "PHISHING",
];

export function ThreatMapView() {
  const [paused, setPaused] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(VECTORS[0].id);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [activeVector, setActiveVector] = useState<"ALL" | VectorType>("ALL");
  const [pulseTick, setPulseTick] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setPulseTick((t) => (t + 1) % 100);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused]);

  const visibleVectors = useMemo(() => {
    if (activeVector === "ALL") return VECTORS;
    const exact = VECTORS.filter((v) => v.vector === activeVector);
    return exact.length > 0 ? exact : VECTORS.slice(0, 2);
  }, [activeVector]);

  const selected =
    VECTORS.find((v) => v.id === selectedId) ?? visibleVectors[0] ?? VECTORS[0];

  const stats = useMemo(() => {
    const attacks = 11 + (pulseTick % 4);
    const blocked = 9 + (pulseTick % 2);
    const critical = 5 + (pulseTick % 2);
    return { attacks, blocked, critical };
  }, [pulseTick]);

  const handleCopyIoc = async () => {
    const summary = `${selected.vector} | ${selected.sourceCode} ${selected.sourceCity} -> ${selected.targetCode} ${selected.targetCity} | ${selected.portService} | ${selected.payload}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-4 pb-8 font-sans text-slate-100">
      {/* Header */}
      <section className="soc-panel flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-end">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
            Global Threat Intelligence · Real-Time
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Live Threat Map
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Watch global cyber attacks unfold in real-time. Vectors spawn across
            20 worldwide cities.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-cyan-200">
            {visibleVectors.length} ACTIVE VECTORS
          </span>
        </div>
      </section>

      {/* Main Map Stage */}
      <section className="soc-panel overflow-hidden">
        {/* Stage Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-cyan-300" />
            <span className="text-sm font-semibold text-white">
              Live Threat Map
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] text-rose-300">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-rose-400 ${paused ? "" : "animate-pulse"}`}
              />
              {paused ? "PAUSED" : "LIVE"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span className="tabular-nums text-rose-300">
              {stats.attacks} ATTACKS
            </span>
            <span className="tabular-nums text-emerald-300">
              {stats.blocked} BLOCKED
            </span>
            <span className="tabular-nums text-amber-300">
              {stats.critical} CRITICAL
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs text-slate-200 transition hover:border-cyan-400/40"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
              {paused ? "Resume" : "Pause"}
            </button>
          </div>
        </div>

        {/* Canvas + Floating Inspector */}
        <div className="relative min-h-[450px] bg-[#05080d]">
          <svg
            viewBox="0 0 1000 460"
            className="h-[450px] w-full select-none"
            aria-label="Global attack vectors map"
          >
            <defs>
              <radialGradient id="socMapGlow" cx="55%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#05080d" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1000" height="460" fill="url(#socMapGlow)" />

            {/* Subtle latitude/longitude grid */}
            {Array.from({ length: 9 }).map((_, idx) => (
              <line
                key={`h-${idx}`}
                x1="0"
                y1={idx * 56}
                x2="1000"
                y2={idx * 56}
                stroke="rgba(148,163,184,0.08)"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 13 }).map((_, idx) => (
              <line
                key={`v-${idx}`}
                x1={idx * 82}
                y1="0"
                x2={idx * 82}
                y2="460"
                stroke="rgba(148,163,184,0.08)"
                strokeWidth="1"
              />
            ))}

            {/* Stylized continent silhouettes */}
            <g
              fill="rgba(71,85,105,0.28)"
              stroke="rgba(148,163,184,0.18)"
              strokeWidth="1"
            >
              <path d="M 110 105 L 285 95 L 330 155 L 265 225 L 205 220 L 145 170 Z" />
              <path d="M 275 245 L 365 265 L 395 355 L 335 425 L 295 385 Z" />
              <path d="M 455 100 L 585 95 L 605 168 L 520 185 L 460 165 Z" />
              <path d="M 465 198 L 575 205 L 615 305 L 548 395 L 485 330 Z" />
              <path d="M 605 105 L 885 110 L 915 225 L 820 295 L 705 265 L 625 195 Z" />
              <path d="M 795 320 L 905 325 L 918 395 L 820 405 Z" />
            </g>

            {/* Attack Arcs */}
            {visibleVectors.map((vec) => {
              const isSelected = vec.id === selected.id;
              return (
                <g
                  key={vec.id}
                  onClick={() => {
                    setSelectedId(vec.id);
                    setInspectorOpen(true);
                  }}
                  className="cursor-pointer"
                >
                  <path
                    d={vec.path}
                    fill="none"
                    stroke={vec.color}
                    strokeWidth={isSelected ? 3.2 : 1.8}
                    strokeOpacity={isSelected ? 0.95 : 0.55}
                    strokeDasharray={paused ? undefined : "8 6"}
                  />
                </g>
              );
            })}
          </svg>

          {/* Inspector Card */}
          {inspectorOpen ? (
            <aside className="soc-panel left-4 top-4 w-full max-w-[330px] border-cyan-400/20 bg-[#0b1018]/95 p-4 sm:absolute">
              <div className="flex items-start justify-between gap-2 border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-300">
                    <ShieldAlert className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {selected.vector}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Attack Vector Detected
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${SEVERITY_GLOW[selected.severity]}`}
                  >
                    {selected.severity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspectorOpen(false)}
                    className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                    aria-label="Close inspector"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-11 items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <div className="col-span-5">
                  <div className="font-mono text-[9px] uppercase text-slate-500">
                    Source
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-white">
                    <span className="font-mono text-cyan-300">
                      {selected.sourceCode}
                    </span>{" "}
                    {selected.sourceCity}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {selected.sourceCountry}
                  </div>
                </div>
                <div className="col-span-1 flex justify-center text-cyan-300">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <div className="col-span-5 text-right">
                  <div className="font-mono text-[9px] uppercase text-slate-500">
                    Target
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-white">
                    <span className="font-mono text-amber-300">
                      {selected.targetCode}
                    </span>{" "}
                    {selected.targetCity}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {selected.targetCountry}
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#070b10] px-3 py-2">
                  <span className="font-mono text-[10px] text-slate-400">
                    PORT / SERVICE
                  </span>
                  <span className="font-mono text-cyan-200">
                    {selected.portService}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#070b10] px-3 py-2">
                  <span className="font-mono text-[10px] text-slate-400">
                    PAYLOAD
                  </span>
                  <span className="font-mono text-emerald-300">
                    {selected.payload}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[10px] text-slate-400">
                <span>DETECTED · {selected.detectedUtc}</span>
                <button
                  type="button"
                  onClick={handleCopyIoc}
                  className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                >
                  {copied ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copied ? "Copied" : "Copy IOC"}
                </button>
              </div>
            </aside>
          ) : (
            <button
              type="button"
              onClick={() => setInspectorOpen(true)}
              className="soc-panel left-4 top-4 inline-flex items-center gap-1.5 px-3 py-2 text-xs text-cyan-200 sm:absolute"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Inspect {selected.vector}
            </button>
          )}
        </div>

        {/* Bottom Vector Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#080d14] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
            {VECTOR_FILTERS.map((vf) => {
              const active = activeVector === vf;
              return (
                <button
                  key={vf}
                  type="button"
                  onClick={() => setActiveVector(vf)}
                  className={`rounded-md px-2 py-1 transition ${
                    active
                      ? "bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/40"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {vf}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] text-slate-400">
            {selected.blocked ? "MITIGATED BY WAF" : "UNDER OBSERVATION"}
          </span>
        </div>
      </section>
    </div>
  );
}
