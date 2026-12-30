"use client";

import React, { useEffect, useState } from "react";
import { Activity, Clock, Radio, ShieldCheck, Wifi } from "lucide-react";

function formatLocalClock(now: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
}

export function CipherTopBar() {
  const [clock, setClock] = useState<string>("--:--:--");
  const [cpu] = useState<number>(50);
  const [netRate] = useState<string>("6.2MB/S");

  useEffect(() => {
    const syncClock = () => setClock(formatLocalClock(new Date()));
    syncClock();
    const timer = window.setInterval(syncClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="flex h-12 w-full items-center justify-center px-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="hidden items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200 md:flex">
          <Radio className="h-3.5 w-3.5 animate-pulse text-cyan-300" />
          <span>SOC LIVE</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050911]/85 px-3 py-1 font-mono text-[11px] text-slate-300">
          <Activity className="h-3.5 w-3.5 text-cyan-400" />
          <span>CPU</span>
          <strong className="font-semibold text-white tabular-nums">{cpu}%</strong>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050911]/85 px-3 py-1 font-mono text-[11px] text-slate-300">
          <Wifi className="h-3.5 w-3.5 text-emerald-400" />
          <span>NET</span>
          <strong className="font-semibold text-white tabular-nums">{netRate}</strong>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>SECURE</span>
        </div>

        <div
          title="Local system clock"
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050911]/85 px-3 py-1 font-mono text-[11px] font-semibold text-white tabular-nums"
        >
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span>{clock}</span>
        </div>
      </div>
    </header>
  );
}
