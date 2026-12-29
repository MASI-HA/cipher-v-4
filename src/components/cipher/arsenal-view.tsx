"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Pin,
  ExternalLink,
  Bookmark,
  Shield,
  Key,
  Globe,
  Database,
  Lock,
  Binary,
  Cpu,
  Terminal,
  Layers,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";

interface ToolItem {
  id: string;
  name: string;
  category: string;
  tag: string;
  description: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  mode: "SIMULATION" | "REAL";
  latency: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

const TOOLS_DATA: ToolItem[] = [
  {
    id: "auto-recon",
    name: "Auto Recon Engine",
    category: "VIP / Elite Ops",
    tag: "VIP / ELITE OPS",
    description:
      "Chained reconnaissance: WHOIS → DNS → Subdomain → Port scan in a single pass.",
    severity: "LOW",
    mode: "SIMULATION",
    latency: "~24s",
    icon: Shield,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/10 border-amber-400/20",
  },
  {
    id: "exploit-console",
    name: "Exploit Console",
    category: "VIP / Elite Ops",
    tag: "VIP / ELITE OPS",
    description: "Interactive Metasploit-style session emulator (educational).",
    severity: "CRITICAL",
    mode: "SIMULATION",
    latency: "~30s",
    icon: Terminal,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-400/10 border-rose-400/20",
  },
  {
    id: "playbook",
    name: "Playbook Engine",
    category: "VIP / Elite Ops",
    tag: "VIP / ELITE OPS",
    description:
      "Define and execute multi-step attack playbooks with branching logic.",
    severity: "HIGH",
    mode: "SIMULATION",
    latency: "~45s",
    icon: Key,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-400/10 border-violet-400/20",
  },
  {
    id: "subgraph",
    name: "Subdomain Visualizer",
    category: "Domain Name",
    tag: "VIP / ELITE OPS",
    description:
      "Live radial graph of subdomains discovered via certificate transparency.",
    severity: "LOW",
    mode: "REAL",
    latency: "~12s",
    icon: Globe,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-400/10 border-cyan-400/20",
  },
  {
    id: "vulnerability-matrix",
    name: "Vulnerability Matrix",
    category: "Cyber Threat Intel",
    tag: "VIP / ELITE OPS",
    description:
      "Heuristic vulnerability scanner with severity scoring and remediation.",
    severity: "HIGH",
    mode: "SIMULATION",
    latency: "~62s",
    icon: Layers,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-400/10 border-orange-400/20",
  },
  {
    id: "cipher-encoder",
    name: "Cipher Encoder",
    category: "Encoding / Decoding",
    tag: "ENCODING / DECODING",
    description:
      "Base64, Hex, URL, ROT13, Binary — bidirectional with auto-detect.",
    severity: "LOW",
    mode: "REAL",
    latency: "~1s",
    icon: Binary,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/10 border-emerald-400/20",
  },
  {
    id: "password-cracker",
    name: "Password Cracker",
    category: "Password Attacks",
    tag: "BRUTEFORCE & DICTIONARY",
    description:
      "Rule-based password audit tool with common hash pattern detection.",
    severity: "HIGH",
    mode: "SIMULATION",
    latency: "~55s",
    icon: Lock,
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-400/10 border-yellow-400/20",
  },
  {
    id: "archives-inspector",
    name: "Archives Inspector",
    category: "Archives",
    tag: "RECON / DATA LEAKS",
    description:
      "Extract metadata and inspect uncompressed historic archive records.",
    severity: "MEDIUM",
    mode: "REAL",
    latency: "~18s",
    icon: Database,
    iconColor: "text-sky-400",
    iconBg: "bg-sky-400/10 border-sky-400/20",
  },
  {
    id: "ip-mac-resolver",
    name: "IP & MAC Address Resolver",
    category: "IP & MAC Address",
    tag: "NETWORK UTILITY",
    description:
      "Lookup subnet topology, vendor MACs, and geographical IP hops.",
    severity: "LOW",
    mode: "REAL",
    latency: "~4s",
    icon: Cpu,
    iconColor: "text-indigo-400",
    iconBg: "bg-indigo-400/10 border-indigo-400/20",
  },
];

const CATEGORIES = [
  "All",
  "VIP / Elite Ops",
  "Encoding / Decoding",
  "Password Attacks",
  "Domain Name",
  "Archives",
  "IP & MAC Address",
  "Web Recon",
  "Cyber Threat Intel",
];

export function ArsenalView() {
  const { setView } = useCipherStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [pinnedOnly, setPinnedOnly] = useState(false);

  const togglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter((tool) => {
      const matchesPinned = !pinnedOnly || pinnedIds.includes(tool.id);
      const matchesCategory =
        activeCategory === "All" || tool.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tag.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesPinned && matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, pinnedIds, pinnedOnly]);

  return (
    <div className="space-y-4 pb-8 font-sans text-slate-100">
      {/* Top Search & Stats Bar */}
      <div className="soc-panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools by name, command, or description..."
            className="h-9 w-full rounded-lg border border-white/10 bg-[#0d141a] pl-9 pr-12 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            ⌘K
          </kbd>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPinnedOnly((v) => !v)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-medium transition ${
              pinnedOnly
                ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 text-cyan-400" />
            Pinned ({pinnedIds.length})
          </button>
          <div className="rounded-lg border border-white/10 bg-[#0d141a] px-3.5 py-2 text-xs font-medium text-slate-400">
            <span className="font-mono text-cyan-300">{TOOLS_DATA.length}</span>{" "}
            MODULES
          </div>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`h-7 rounded-lg px-3 text-[11px] font-medium transition whitespace-nowrap ${
              activeCategory === cat
                ? "bg-cyan-400/15 text-cyan-300 border border-cyan-400/30"
                : "border border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          const isPinned = pinnedIds.includes(tool.id);

          return (
            <div
              key={tool.id}
              onClick={() => setView("workspace")}
              className="soc-panel group relative flex flex-col justify-between p-4 cursor-pointer hover:border-cyan-400/40"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${tool.iconBg}`}
                  >
                    <Icon className={`h-5 w-5 ${tool.iconColor}`} />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => togglePin(tool.id, e)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/5 hover:border-white/15 hover:bg-white/[0.05] text-slate-400 hover:text-cyan-300 transition"
                      title={isPinned ? "Unpin tool" : "Pin tool"}
                    >
                      <Pin
                        className={`h-3.5 w-3.5 ${isPinned ? "fill-cyan-400 text-cyan-400" : ""}`}
                      />
                    </button>
                    <div className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/5 text-slate-400 hover:text-white">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>

                <div className="mt-3.5">
                  <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {tool.name}
                  </h3>
                  <div className="mt-0.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {tool.tag}
                  </div>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed min-h-[36px]">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10px] font-mono">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded px-1.5 py-0.5 font-bold ${
                      tool.severity === "CRITICAL"
                        ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                        : tool.severity === "HIGH"
                          ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                          : tool.severity === "MEDIUM"
                            ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    }`}
                  >
                    {tool.severity}
                  </span>
                  <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-slate-300">
                    {tool.mode}
                  </span>
                </div>
                <span className="text-slate-500">{tool.latency}</span>
              </div>
            </div>
          );
        })}

        {filteredTools.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 text-xs">
            No tools found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
