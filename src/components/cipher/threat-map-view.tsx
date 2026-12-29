"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  Crosshair,
  Globe,
  Radar,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";

interface ThreatEvent {
  id: string;
  region: "APAC" | "EU" | "NA" | "ME";
  severity: "high" | "medium" | "low";
  vector: string;
  source: string;
  x: number;
  y: number;
  confidence: number;
}

const EVENTS: ThreatEvent[] = [
  {
    id: "EVT-901",
    region: "APAC",
    severity: "high",
    vector: "C2 Beacon / ASN-13335",
    source: "103.21.244.18",
    x: 72,
    y: 44,
    confidence: 96,
  },
  {
    id: "EVT-902",
    region: "EU",
    severity: "medium",
    vector: "Credential Stuffing",
    source: "185.220.101.4",
    x: 49,
    y: 33,
    confidence: 88,
  },
  {
    id: "EVT-903",
    region: "NA",
    severity: "high",
    vector: "Edge API Burst",
    source: "198.51.100.77",
    x: 24,
    y: 41,
    confidence: 93,
  },
  {
    id: "EVT-904",
    region: "ME",
    severity: "medium",
    vector: "DNS Tunneling Spike",
    source: "91.108.56.12",
    x: 59,
    y: 47,
    confidence: 84,
  },
  {
    id: "EVT-905",
    region: "APAC",
    severity: "low",
    vector: "Port Sweep Telemetry",
    source: "203.0.113.42",
    x: 81,
    y: 62,
    confidence: 76,
  },
];

export function ThreatMapView() {
  const [region, setRegion] = useState<"ALL" | ThreatEvent["region"]>("ALL");
  const [severity, setSeverity] = useState<"ALL" | ThreatEvent["severity"]>(
    "ALL",
  );
  const [selected, setSelected] = useState<ThreatEvent>(EVENTS[0]);

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      if (region !== "ALL" && e.region !== region) return false;
      if (severity !== "ALL" && e.severity !== severity) return false;
      return true;
    });
  }, [region, severity]);

  const activeEvent =
    filtered.find((e) => e.id === selected.id) ?? filtered[0] ?? EVENTS[0];

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      {/* Header & Filters */}
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Globe className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              Global Threat Map
            </h1>
            <p className="text-xs text-slate-400">
              Live telemetry vectors, regional correlation & incident triage
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-300" />
            REGION
          </span>
          {(["ALL", "NA", "EU", "ME", "APAC"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                region === r
                  ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-[#050911] text-slate-400 hover:text-slate-100"
              }`}
            >
              {r}
            </button>
          ))}

          <select
            value={severity}
            onChange={(e) =>
              setSeverity(e.target.value as "ALL" | ThreatEvent["severity"])
            }
            className="h-7 rounded-lg border border-white/10 bg-[#050911] px-2 font-mono text-[11px] text-slate-200 outline-none focus:border-cyan-400/45"
          >
            <option value="ALL">ALL SEVERITY</option>
            <option value="high">HIGH</option>
            <option value="medium">MEDIUM</option>
            <option value="low">LOW</option>
          </select>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Map Canvas */}
        <section className="soc-panel relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#070d16]/90 p-4 backdrop-blur-xl lg:col-span-8">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-200">
              <Radar className="h-3.5 w-3.5" />
              ACTIVE VECTORS:{" "}
              <strong className="tabular-nums">{filtered.length}</strong>
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              SCAN LOOP · 2.4s
            </span>
          </div>

          <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.14),rgba(5,9,17,0.96)_72%)]">
            {/* Grid Lines */}
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Sweep Ring */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/15" />

            {/* Pins */}
            {filtered.map((evt) => {
              const isSelected = activeEvent?.id === evt.id;
              const dotColor =
                evt.severity === "high"
                  ? "bg-rose-400 shadow-[0_0_14px_rgba(251,113,133,0.9)]"
                  : evt.severity === "medium"
                    ? "bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.85)]"
                    : "bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.85)]";

              return (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setSelected(evt)}
                  style={{ left: `${evt.x}%`, top: `${evt.y}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 transition ${
                    isSelected
                      ? "scale-110 ring-2 ring-cyan-300/80"
                      : "hover:scale-110"
                  }`}
                >
                  <span className={`block h-3 w-3 rounded-full ${dotColor}`} />
                </button>
              );
            })}
          </div>

          {/* Selected Vector Strip */}
          {activeEvent && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#050911]/90 px-3 py-2 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Crosshair className="h-3.5 w-3.5 text-cyan-300" />
                <span className="text-white">{activeEvent.id}</span>
                <span className="text-slate-400">·</span>
                <span className="text-cyan-200">{activeEvent.vector}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-300">
                <span>SRC {activeEvent.source}</span>
                <span className="tabular-nums text-emerald-300">
                  {activeEvent.confidence}% CONF
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Event Feed */}
        <aside className="soc-panel flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Incident Feed</h2>
            <Activity className="h-4 w-4 text-cyan-300" />
          </div>

          <div className="space-y-2">
            {filtered.map((evt) => {
              const isSelected = activeEvent?.id === evt.id;
              return (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setSelected(evt)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? "border-cyan-400/45 bg-cyan-400/10"
                      : "border-white/[0.08] bg-[#050911]/80 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-white">{evt.id}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] uppercase ${
                        evt.severity === "high"
                          ? "bg-rose-500/15 text-rose-300"
                          : evt.severity === "medium"
                            ? "bg-amber-500/15 text-amber-300"
                            : "bg-cyan-500/15 text-cyan-300"
                      }`}
                    >
                      {evt.severity}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-slate-200">
                    {evt.vector}
                  </div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>
                      {evt.region} · {evt.source}
                    </span>
                    <span className="tabular-nums">{evt.confidence}%</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-auto flex items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-500/5 px-3 py-2 text-[11px] text-amber-200">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-300" />
            <span>Correlation engine active across regional collectors.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
