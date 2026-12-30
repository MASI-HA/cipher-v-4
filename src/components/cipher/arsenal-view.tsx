"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  Filter,
  Layers,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ACTIVE_CIPHER_TOOLS, type CipherTool } from "@/lib/cipher-data";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";

interface ArsenalStoreSlice {
  searchQuery?: string;
  setView?: (v: CipherView) => void;
  selectTool?: (tool: CipherTool) => void;
  setSelectedTool?: (tool: CipherTool) => void;
}

export function ArsenalView() {
  const store = useCipherStore() as unknown as ArsenalStoreSlice;
  const [category, setCategory] = useState<string>("all");
  const [localQuery, setLocalQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(
    ACTIVE_CIPHER_TOOLS[0]?.id ?? "",
  );

  const query = (store.searchQuery || localQuery).trim().toLowerCase();

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const t of ACTIVE_CIPHER_TOOLS) {
      if (t.category) set.add(String(t.category));
    }
    return ["all", ...Array.from(set)];
  }, []);

  const filteredTools = useMemo(() => {
    return ACTIVE_CIPHER_TOOLS.filter((tool) => {
      const catMatch = category === "all" || String(tool.category) === category;
      if (!catMatch) return false;
      if (!query) return true;
      const hay = `${tool.name} ${tool.category ?? ""} ${
        tool.description ?? ""
      } ${(tool.tags ?? []).join(" ")}`.toLowerCase();
      return hay.includes(query);
    });
  }, [category, query]);

  const activeTool =
    filteredTools.find((t) => t.id === selectedId) ??
    filteredTools[0] ??
    ACTIVE_CIPHER_TOOLS[0];

  const handleLaunch = (tool: CipherTool) => {
    setSelectedId(tool.id);
    store.selectTool?.(tool);
    store.setSelectedTool?.(tool);
    store.setView?.("workspace");
  };

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      {/* Header & Filter Strip */}
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl cipher-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 cipher-card">
            <Radar className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              Arsenal Matrix
            </h1>
            <p className="text-xs text-slate-400">
              Modular reconnaissance, telemetry & active defense modules
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-56">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Filter modules or tags..."
              className="h-8 w-full rounded-lg border border-white/10 bg-[#050911] pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/45"
            />
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] tabular-nums text-cyan-200">
            {filteredTools.length} / {ACTIVE_CIPHER_TOOLS.length}
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
          <Filter className="h-3.5 w-3.5 text-cyan-300" />
          DOMAINS
        </span>
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition ${
                active
                  ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.14)]"
                  : "border-white/10 bg-[#080e17]/75 text-slate-400 hover:border-white/20 hover:text-slate-100"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Modules Grid */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
          {filteredTools.map((tool) => {
            const isSelected = activeTool?.id === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedId(tool.id)}
                className={`soc-panel group flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-cyan-400/45 bg-cyan-400/[0.07] shadow-[0_0_24px_rgba(34,211,238,0.1)]"
                    : "border-white/10 bg-[#080e17]/80 hover:border-white/20 hover:bg-[#0b1320]/90"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/35">
                      <Cpu className="h-4 w-4" />
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] uppercase text-slate-300">
                      {tool.category ?? "core"}
                    </span>
                  </div>

                  <h2 className="mt-3 text-sm font-semibold text-white">
                    {tool.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {tool.description ?? "Active security & telemetry module."}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1">
                  {(tool.tags ?? []).slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Inspector */}
        <aside className="soc-panel flex h-fit flex-col justify-between rounded-xl border border-white/10 bg-[#080e17]/90 p-4 backdrop-blur-xl lg:col-span-4 lg:sticky lg:top-3 cipher-card">
          {activeTool ? (
            <>
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    READY
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    ID: {activeTool.id}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-white">
                  {activeTool.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {activeTool.description ??
                    "Execute module telemetry and target inspection inside the Ops Workspace."}
                </p>

                <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#050911] p-3 font-mono text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Execution Profile</span>
                  </div>
                  <div className="mt-2 space-y-1 text-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Category</span>
                      <span>{String(activeTool.category ?? "general")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Mode</span>
                      <span>{String(activeTool.mode ?? "standard")}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(activeTool.tags ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                    >
                      <Layers className="h-2.5 w-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunch(activeTool)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/40 bg-gradient-to-r from-cyan-500/25 to-emerald-500/20 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/70 hover:from-cyan-500/35 hover:to-emerald-500/30 cipher-card"
              >
                <Sparkles className="h-4 w-4 text-cyan-200" />
                Open in Workspace
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </>
          ) : (
            <div className="py-10 text-center text-xs text-slate-400">
              No matching modules found.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}




