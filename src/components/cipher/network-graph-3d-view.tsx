"use client";

import React, { useState } from "react";
import { Network, RotateCcw, SlidersHorizontal, Sparkles } from "lucide-react";
import { NetworkGraph3D } from "@/components/cipher/network-graph-3d";

const DOMAINS = ["ALL", "CORE", "RECON", "PENTEST", "TELEMETRY"] as const;
type DomainFilter = (typeof DOMAINS)[number];

export function NetworkGraph3DView() {
  const [domain, setDomain] = useState<DomainFilter>("ALL");
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      {/* Header & Controls */}
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl cipher-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 cipher-card">
            <Network className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              3D Topology Graph
            </h1>
            <p className="text-xs text-slate-400">
              Spatial cluster mapping, node relationships & attack paths
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-300" />
            DOMAIN
          </span>
          {DOMAINS.map((d) => {
            const active = domain === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDomain(d)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                  active
                    ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                    : "border-white/10 bg-[#050911] text-slate-400 hover:text-slate-100"
                }`}
              >
                {d}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            title="Reset camera"
            className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-[11px] text-slate-200 transition hover:border-cyan-400/35 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Viewport Frame */}
      <section className="soc-panel relative min-h-[480px] overflow-hidden rounded-xl border border-white/10 bg-[#050911]/95 backdrop-blur-xl cipher-card">
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-lg border border-white/10 bg-[#080e17]/80 px-2.5 py-1 font-mono text-[11px] text-cyan-200 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          <span>LAYER: {domain}</span>
        </div>

        <div key={resetKey} className="h-[520px] w-full">
          <NetworkGraph3D />
        </div>
      </section>
    </div>
  );
}



