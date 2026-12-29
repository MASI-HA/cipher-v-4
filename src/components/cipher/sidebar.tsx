"use client";

import React from "react";
import {
  FileText,
  Globe,
  History,
  LayoutGrid,
  LogOut,
  Network,
  Radar,
  Shield,
  Wrench,
} from "lucide-react";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";

interface SidebarStoreSlice {
  view: CipherView;
  setView: (v: CipherView) => void;
  mode?: string;
  toggleMode?: () => void;
  scansCount?: number;
  threatsCount?: number;
  liveAlert?: boolean;
  onExit?: () => void;
}

const NAV_ITEMS: Array<{
  id: CipherView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeDot?: boolean;
}> = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "arsenal", label: "Arsenal", icon: Radar },
  { id: "workspace", label: "Workspace", icon: Wrench },
  { id: "threatmap", label: "Threatmap", icon: Globe, badgeDot: true },
  { id: "network3d", label: "Network3D", icon: Network },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "history", label: "History", icon: History },
];

export function CipherSidebar() {
  const store = useCipherStore() as unknown as SidebarStoreSlice;
  const { view, setView } = store;

  const domainCode = (store.mode || "OS").slice(0, 2).toUpperCase();
  const scansCount = store.scansCount ?? 0;
  const threatsCount = store.threatsCount ?? 0;
  const showAlertDot = store.liveAlert ?? true;

  return (
    <aside className="soc-panel relative z-20 my-2.5 ml-2.5 flex w-[72px] shrink-0 flex-col items-center justify-between rounded-xl border border-white/10 bg-[#070b12]/90 px-2 py-3 backdrop-blur-xl">
      {/* Top: Brand Shield + Mode Toggle */}
      <div className="flex w-full flex-col items-center gap-2.5">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
          <Shield className="h-5 w-5" />
          <span
            title="SOC Online"
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#070b12]"
          />
        </div>

        <button
          type="button"
          onClick={() => store.toggleMode?.()}
          title="Switch domain mode"
          className="flex h-8 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-[11px] font-semibold tracking-wider text-cyan-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
        >
          {domainCode}
        </button>

        <div className="h-px w-9 bg-white/[0.08]" />

        {/* Navigation Icons */}
        <nav
          className="flex w-full flex-col items-center gap-1.5"
          aria-label="Sidebar modules"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                title={item.label}
                aria-label={item.label}
                className={`relative flex h-10 w-11 items-center justify-center rounded-xl border transition ${
                  active
                    ? "border-cyan-400/35 bg-cyan-400/15 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.14)]"
                    : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/[0.04] hover:text-slate-100"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.badgeDot && showAlertDot && (
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-400 ring-2 ring-[#070b12]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Telemetry Counters + Exit */}
      <div className="flex w-full flex-col items-center gap-2">
        <div className="w-full rounded-xl border border-white/[0.08] bg-[#05080f]/80 px-1.5 py-2 text-center font-mono">
          <div className="text-xs font-bold tabular-nums text-emerald-300">
            {scansCount}
          </div>
          <div className="text-[9px] uppercase tracking-wider text-slate-500">
            Scans
          </div>
          <div className="my-1.5 h-px w-full bg-white/[0.06]" />
          <div className="text-xs font-bold tabular-nums text-rose-300">
            {threatsCount}
          </div>
          <div className="text-[9px] uppercase tracking-wider text-slate-500">
            Threats
          </div>
        </div>

        {store.onExit && (
          <button
            type="button"
            onClick={store.onExit}
            title="Exit"
            aria-label="Exit"
            className="flex h-9 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-400 transition hover:border-rose-400/35 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
