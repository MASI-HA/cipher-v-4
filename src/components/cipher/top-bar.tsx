"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Clock,
  Crosshair,
  FileText,
  Globe,
  History,
  Layers,
  Network,
  Search,
  ShieldCheck,
  Wifi,
  Wrench,
  X,
} from "lucide-react";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";

interface SearchEntry {
  id: string;
  label: string;
  category: "View" | "Tool" | "Target" | "Report";
  hint: string;
  view: CipherView;
  target?: string;
  tool?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STATIC_ENTRIES: SearchEntry[] = [
  { id: "v-dash", label: "Dashboard SOC", category: "View", hint: "Overview", view: "dashboard", icon: Activity },
  { id: "v-arsenal", label: "Arsenal", category: "View", hint: "Tools catalog", view: "arsenal", icon: Layers },
  { id: "v-work", label: "Workspace Ops", category: "View", hint: "Live runner", view: "workspace", icon: Wrench },
  { id: "v-map", label: "Threat Map", category: "View", hint: "Geo telemetry", view: "threatmap", icon: Globe },
  { id: "v-3d", label: "Network Graph 3D", category: "View", hint: "Topology", view: "network3d", icon: Network },
  { id: "v-reports", label: "Reports", category: "View", hint: "Exports & briefs", view: "reports", icon: FileText },
  { id: "v-history", label: "History", category: "View", hint: "Past runs", view: "history", icon: History },
  { id: "t-dns", label: "DNS Lookup", category: "Tool", hint: "Records & dig", view: "workspace", tool: "dns", icon: Crosshair },
  { id: "t-whois", label: "WHOIS Intel", category: "Tool", hint: "Registrar & ASN", view: "workspace", tool: "whois", icon: Crosshair },
  { id: "t-sub", label: "Subdomain Enum", category: "Tool", hint: "Attack surface", view: "workspace", tool: "subdomains", icon: Crosshair },
  { id: "t-ssl", label: "TLS / SSL Audit", category: "Tool", hint: "Cert chain", view: "workspace", tool: "ssl", icon: Crosshair },
];

function formatLocalClock(now: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
}

export function CipherTopBar() {
  const store = useCipherStore() as unknown as {
    view?: CipherView;
    setView?: (v: CipherView) => void;
    setTarget?: (t: string) => void;
    setSelectedTool?: (tool: string) => void;
    target?: string;
    reports?: Array<{ id?: string; title?: string; target?: string }>;
    history?: Array<{ id?: string; tool?: string; target?: string }>;
  };

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [clock, setClock] = useState<string>("--:--:--");
  const [cpu] = useState<number>(50);
  const [netRate] = useState<string>("6.2MB/S");

  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncClock = () => setClock(formatLocalClock(new Date()));
    syncClock();
    const timer = window.setInterval(syncClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        window.setTimeout(() => inputRef.current?.focus(), 0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  const dynamicEntries = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [...STATIC_ENTRIES];

    if (store.target && store.target.trim()) {
      items.unshift({
        id: "active-target",
        label: store.target.trim(),
        category: "Target",
        hint: "Open in Workspace",
        view: "workspace",
        target: store.target.trim(),
        icon: Crosshair,
      });
    }

    (store.reports ?? []).slice(0, 6).forEach((r, idx) => {
      const title = r.title || r.target || `Report #${idx + 1}`;
      items.push({
        id: `rep-${r.id ?? idx}`,
        label: title,
        category: "Report",
        hint: r.target ?? "Saved report",
        view: "reports",
        target: r.target,
        icon: FileText,
      });
    });

    (store.history ?? []).slice(0, 6).forEach((h, idx) => {
      const label = `${h.tool ?? "scan"} · ${h.target ?? "run"}`;
      items.push({
        id: `hist-${h.id ?? idx}`,
        label,
        category: "Target",
        hint: "History run",
        view: "history",
        target: h.target,
        icon: History,
      });
    });

    return items;
  }, [store.target, store.reports, store.history]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dynamicEntries.slice(0, 8);
    return dynamicEntries
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [dynamicEntries, query]);

  const handleSelect = (entry: SearchEntry) => {
    if (entry.target && store.setTarget) {
      store.setTarget(entry.target);
    }
    if (entry.tool && store.setSelectedTool) {
      store.setSelectedTool(entry.tool);
    }
    store.setView?.(entry.view);
    setOpen(false);
    setQuery("");
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) {
      setOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) =>
        results.length ? (i - 1 + results.length) % results.length : 0,
      );
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  return (
    <header className="flex h-12 w-full items-center justify-between gap-3 px-3">
      <div ref={boxRef} className="relative w-full max-w-md">
        <div className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-[#050911]/90 px-3 text-xs text-slate-200 focus-within:border-cyan-400/50">
          <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => {
              setOpen(true);
              setActiveIndex(0);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search tools, targets, reports..."
            aria-label="Search tools, targets, reports"
            className="min-w-0 flex-1 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="rounded p-0.5 text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              ⌘K
            </kbd>
          )}
        </div>

        {open && (
          <div
            role="listbox"
            className="absolute left-0 top-11 z-50 w-full overflow-hidden rounded-xl border border-white/10 bg-[#070d16]/98 shadow-2xl backdrop-blur-xl"
          >
            {results.length === 0 ? (
              <div className="px-3 py-4 text-center font-mono text-[11px] text-slate-400">
                No matching tools, targets, or reports.
              </div>
            ) : (
              <ul className="max-h-72 divide-y divide-white/[0.05] overflow-y-auto">
                {results.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleSelect(item)}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs transition ${
                          active
                            ? "bg-cyan-400/15 text-cyan-100"
                            : "text-slate-200 hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {item.category} · {item.hint}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="hidden items-center gap-2 sm:flex">
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050911]/80 px-3 py-1 font-mono text-[11px] text-slate-300">
          <Activity className="h-3.5 w-3.5 text-cyan-400" />
          <span>CPU</span>
          <strong className="font-semibold text-white tabular-nums">{cpu}%</strong>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050911]/80 px-3 py-1 font-mono text-[11px] text-slate-300">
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
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050911]/80 px-3 py-1 font-mono text-[11px] font-semibold text-white tabular-nums"
        >
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span>{clock}</span>
        </div>
      </div>
    </header>
  );
}
