"use client";

import React from "react";
import { Activity, Globe, Layers, Wrench } from "lucide-react";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";

interface MobileNavProps {
  view?: CipherView;
  setView?: (v: CipherView) => void;
  threatsCount?: number;
}

const ITEMS: Array<{
  id: CipherView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "dashboard", label: "SOC", icon: Activity },
  { id: "arsenal", label: "Arsenal", icon: Layers },
  { id: "workspace", label: "Ops", icon: Wrench },
  { id: "threatmap", label: "Map", icon: Globe },
];

export function MobileNav({ view, setView, threatsCount = 0 }: MobileNavProps) {
  const storeView = useCipherStore((s) => s.view);
  const storeSetView = useCipherStore((s) => s.setView);

  const activeView = view ?? storeView;
  const handleSelect = setView ?? storeSetView;

  return (
    <nav
      aria-label="Mobile navigation"
      className="soc-panel fixed inset-x-2 bottom-2 z-30 flex items-center justify-around rounded-xl border border-white/10 bg-[#070b12]/92 px-1.5 py-1.5 backdrop-blur-xl md:hidden"
    >
      {ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = activeView === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => handleSelect?.(id)}
            aria-current={isActive ? "page" : undefined}
            className={`relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10px] font-medium transition ${
              isActive
                ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/35"
                : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{label}</span>
            {id === "threatmap" && threatsCount > 0 && (
              <span className="absolute right-2 top-1 rounded-full bg-rose-500/85 px-1 font-mono text-[9px] tabular-nums text-white">
                {threatsCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
