"use client";

import { motion } from "framer-motion";
import { LiveThreatMap } from "./threat-map";

export function ThreatMapView() {
  return (
    <div className="flex h-full flex-col gap-4 p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2"
      >
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-cyan)]">
          ▸ Global Threat Intelligence · Real-time
        </div>
        <h1 className="text-2xl font-bold text-white lg:text-3xl">
          Live <span className="gradient-aurora">Threat Map</span>
        </h1>
        <p className="mt-1 text-[12px] text-[var(--cipher-muted)] md:text-sm">
          Watch global cyber attacks unfold in real-time. Vectors spawn across 20 worldwide cities.
        </p>
      </motion.div>

      {/* Map — full width, fixed height to prevent resize bug */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative flex-1"
        style={{ minHeight: "500px" }}
      >
        <LiveThreatMap />
      </motion.div>

      {/* Top threat vectors — bottom row */}
      <div className="glass-aurora rounded-2xl p-5">
        <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
          ▸ Top Threat Vectors
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { type: "DDoS", count: 1247, color: "#FB7185", trend: "+18%" },
            { type: "Malware", count: 893, color: "#FBBF24", trend: "+7%" },
            { type: "Scan", count: 2104, color: "#22D3EE", trend: "+24%" },
            { type: "Phishing", count: 567, color: "#A78BFA", trend: "+12%" },
          ].map((t) => (
            <div
              key={t.type}
              className="flex items-center justify-between rounded-lg border border-white/5 bg-black/30 p-3"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: t.color, boxShadow: `0 0 6px ${t.color}` }}
                />
                <span className="text-sm font-medium text-white">{t.type}</span>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className="font-mono text-sm font-bold text-white tabular-nums">
                  {t.count.toLocaleString()}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-wider text-emerald-400">
                  {t.trend}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
