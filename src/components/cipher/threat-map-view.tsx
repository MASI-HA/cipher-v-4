"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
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
  sourceCoords: [number, number];
  targetCode: string;
  targetCity: string;
  targetCountry: string;
  targetCoords: [number, number];
  portService: string;
  payload: string;
  detectedUtc: string;
  blocked: boolean;
  path: string;
  color: string;
}

const SEVERITY_STYLE: Record<AttackVector["severity"], string> = {
  CRIT: "border-rose-400/40 bg-rose-500/15 text-rose-200",
  HIGH: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  MED: "border-cyan-400/40 bg-cyan-500/15 text-cyan-200",
};

const VECTORS: AttackVector[] = [
  {
    id: "vec-1",
    vector: "PHISHING",
    severity: "CRIT",
    sourceCode: "SG",
    sourceCity: "Singapore",
    sourceCountry: "Singapore",
    sourceCoords: [775, 245],
    targetCode: "KR",
    targetCity: "Seoul",
    targetCountry: "S. Korea",
    targetCoords: [515, 165],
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
    sourceCoords: [245, 195],
    targetCode: "DE",
    targetCity: "Frankfurt",
    targetCountry: "Germany",
    targetCoords: [515, 165],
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
    sourceCoords: [335, 315],
    targetCode: "NL",
    targetCity: "Amsterdam",
    targetCountry: "Netherlands",
    targetCoords: [505, 162],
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
    sourceCoords: [835, 205],
    targetCode: "GB",
    targetCity: "London",
    targetCountry: "United Kingdom",
    targetCoords: [492, 160],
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
    sourceCoords: [675, 268],
    targetCode: "AE",
    targetCity: "Dubai",
    targetCountry: "UAE",
    targetCoords: [612, 218],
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

  const selectedIndex = useMemo(() => {
    const idx = visibleVectors.findIndex((v) => v.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [visibleVectors, selectedId]);

  const selected = visibleVectors[selectedIndex] ?? VECTORS[0];

  const stats = useMemo(() => {
    const attacks = 11 + (pulseTick % 4);
    const blocked = 9 + (pulseTick % 2);
    const critical = 5 + (pulseTick % 2);
    return { attacks, blocked, critical };
  }, [pulseTick]);

  const stepVector = (dir: -1 | 1) => {
    const nextIdx =
      (selectedIndex + dir + visibleVectors.length) % visibleVectors.length;
    setSelectedId(visibleVectors[nextIdx].id);
    setInspectorOpen(true);
  };

  const handleCopyIoc = async () => {
    const summary = `${selected.vector} | ${selected.sourceCode} ${selected.sourceCity} -> ${selected.targetCode} ${selected.targetCity} | ${selected.portService} | ${selected.payload}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="space-y-3.5 pb-8 font-sans text-slate-100">
      {/* Compact Header */}
      <section className="soc-panel flex flex-col justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/90">
            Global Threat Intelligence · Real-Time
          </div>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Live Threat Map
          </h1>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-slate-300">
            20 CITIES
          </span>
          <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-cyan-200">
            {visibleVectors.length} ACTIVE VECTORS
          </span>
        </div>
      </section>

      {/* Main Map Stage */}
      <section className="soc-panel overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#080d14]/80 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-cyan-300" />
            <span className="text-sm font-medium text-white">
              Live Threat Map
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] text-rose-300">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-rose-400 ${
                  paused ? "" : "animate-pulse"
                }`}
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
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 font-sans text-xs text-slate-200 transition hover:border-cyan-400/40"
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

        {/* Map Canvas + Glass Inspector */}
        <div className="relative min-h-[470px] bg-[#04070c]">
          <svg
            viewBox="0 0 1000 470"
            className="h-[470px] w-full select-none"
            aria-label="Global attack vectors map"
          >
            <defs>
              <radialGradient id="cipherMapAmbient" cx="56%" cy="46%" r="58%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.14" />
                <stop offset="55%" stopColor="#0f172a" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#04070c" stopOpacity="0" />
              </radialGradient>
              <filter id="arcGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="1000" height="470" fill="url(#cipherMapAmbient)" />

            {/* Grid */}
            {Array.from({ length: 9 }).map((_, idx) => (
              <line
                key={`h-${idx}`}
                x1="0"
                y1={idx * 58}
                x2="1000"
                y2={idx * 58}
                stroke="rgba(148,163,184,0.06)"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 14 }).map((_, idx) => (
              <line
                key={`v-${idx}`}
                x1={idx * 76}
                y1="0"
                x2={idx * 76}
                y2="470"
                stroke="rgba(148,163,184,0.06)"
                strokeWidth="1"
              />
            ))}

            {/* Continents */}
            <g
              fill="rgba(51,65,85,0.34)"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth="1"
            >
              <path d="M 105 108 L 285 96 L 332 158 L 265 228 L 202 222 L 142 172 Z" />
              <path d="M 272 248 L 365 268 L 398 358 L 335 428 L 292 388 Z" />
              <path d="M 452 102 L 586 96 L 608 170 L 520 188 L 458 168 Z" />
              <path d="M 464 200 L 578 208 L 618 308 L 548 398 L 484 332 Z" />
              <path d="M 605 108 L 888 112 L 918 228 L 820 298 L 705 268 L 625 198 Z" />
              <path d="M 796 324 L 908 328 L 920 398 L 820 408 Z" />
            </g>

            {/* Arcs + Source/Target Nodes */}
            {visibleVectors.map((vec) => {
              const isSelected = vec.id === selected.id;
              const [sx, sy] = vec.sourceCoords;
              const [tx, ty] = vec.targetCoords;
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
                    strokeWidth={isSelected ? 3.4 : 1.7}
                    strokeOpacity={isSelected ? 0.95 : 0.45}
                    strokeDasharray={paused ? undefined : "7 7"}
                    filter={isSelected ? "url(#arcGlow)" : undefined}
                  />
                  <circle
                    cx={sx}
                    cy={sy}
                    r={isSelected ? 5 : 3.4}
                    fill={vec.color}
                  />
                  <circle
                    cx={sx}
                    cy={sy}
                    r={isSelected ? 11 : 7}
                    fill="none"
                    stroke={vec.color}
                    strokeOpacity="0.35"
                  />
                  <circle
                    cx={tx}
                    cy={ty}
                    r={isSelected ? 4.5 : 3}
                    fill="#e2e8f0"
                  />
                </g>
              );
            })}
          </svg>

          {/* Glass Floating Inspector */}
          {inspectorOpen ? (
            <aside className="bottom-4 left-4 w-full max-w-[340px] rounded-xl border border-white/12 bg-[#090e16]/85 p-4 shadow-2xl backdrop-blur-xl sm:absolute">
              <div className="flex items-start justify-between gap-2 border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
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
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      SEVERITY_STYLE[selected.severity]
                    }`}
                  >
                    {selected.severity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspectorOpen(false)}
                    className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
                    aria-label="Close inspector"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-11 items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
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

              <div className="mt-2.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#060a10]/80 px-3 py-2">
                  <span className="font-mono text-[10px] text-slate-400">
                    PORT / SERVICE
                  </span>
                  <span className="font-mono text-cyan-200">
                    {selected.portService}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#060a10]/80 px-3 py-2">
                  <span className="font-mono text-[10px] text-slate-400">
                    PAYLOAD
                  </span>
                  <span className="font-mono text-emerald-300">
                    {selected.payload}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[10px] text-slate-400">
                <span>{selected.detectedUtc}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepVector(-1)}
                    className="rounded border border-white/10 p-1 text-slate-300 hover:border-cyan-400/40"
                    aria-label="Previous vector"
                  >
                    <ChevronLeft className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepVector(1)}
                    className="rounded border border-white/10 p-1 text-slate-300 hover:border-cyan-400/40"
                    aria-label="Next vector"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </button>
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
              </div>
            </aside>
          ) : (
            <button
              type="button"
              onClick={() => setInspectorOpen(true)}
              className="bottom-4 left-4 inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#090e16]/85 px-3.5 py-2 text-xs text-cyan-200 backdrop-blur-xl sm:absolute"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Inspect {selected.vector}
            </button>
          )}
        </div>

        {/* Bottom Vector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#080d14] px-4 py-2.5">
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
