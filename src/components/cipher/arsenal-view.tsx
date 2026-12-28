"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Play,
  Loader2,
  ArrowLeft,
  Pin,
  CheckSquare,
  Sparkles,
  Brain,
  X,
  Filter,
  Globe,
  Server,
  ShieldCheck,
  ShieldAlert,
  Radar,
  Mail,
  User,
  FileCode,
  Fingerprint,
  Link,
  Archive,
  Bug,
  BugOff,
  Globe as GlobeIcon2,
  Network,
  Router,
  Database,
  Code,
  Key,
  Lock,
  Binary,
  Workflow,
  TerminalSquare,
  FolderSearch,
  ShieldX,
  type LucideIcon,
} from "lucide-react";
import { CIPHER_TOOLS, TERMINAL_SCRIPTS, type CipherTool } from "@/lib/cipher-data";
import { useCipherStore } from "@/lib/cipher-store";
import { streamScan, useMagnetic, useTiltSpotlight } from "@/lib/cipher-hooks";
import { RealTerminal } from "./real-terminal";
import { GlitchText } from "./glitch-text";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  Server,
  ShieldCheck,
  ShieldAlert,
  Radar,
  Mail,
  User,
  FileCode,
  Fingerprint,
  Link,
  Archive,
  Bug,
  BugOff,
  GlobeIcon2,
  Network,
  Router,
  Database,
  Code,
  Key,
  Lock,
  Binary,
  Workflow,
  TerminalSquare,
  FolderSearch,
  ShieldX,
};

const RISK_COLORS: Record<string, string> = {
  Low: "#10B981",
  Medium: "#F59E0B",
  High: "#FB923C",
  Critical: "#F43F5E",
};

export function ArsenalView() {
  const { mode, activeToolId, setActiveTool, pushLog, incrementScans, addThreats } =
    useCipherStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [pinned, setPinned] = useState<string[]>([]);
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [target, setTarget] = useState("");
  const [running, setRunning] = useState(false);

  const accent = mode === "osint" ? "#06B6D4" : "#10B981";

  const filtered = useMemo(() => {
    let list = CIPHER_TOOLS.filter((t) =>
      mode === "osint" ? t.mode === "osint" || t.tags.includes("vip") : t.mode === "pentest" || t.tags.includes("vip")
    );
    if (category !== "All") list = list.filter((t) => t.category === category);
    if (pinnedOnly) list = list.filter((t) => pinned.includes(t.id));
    const q = search.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.command.toLowerCase().includes(q)
      );
    }
    return list;
  }, [mode, category, pinnedOnly, pinned, search]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    CIPHER_TOOLS.filter((t) =>
      mode === "osint" ? t.mode === "osint" || t.tags.includes("vip") : t.mode === "pentest" || t.tags.includes("vip")
    ).forEach((t) => set.add(t.category));
    return ["All", ...Array.from(set)];
  }, [mode]);

  const activeTool = activeToolId ? CIPHER_TOOLS.find((t) => t.id === activeToolId) ?? null : null;

  const togglePin = (id: string) =>
    setPinned((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const toggleCompare = (id: string) =>
    setCompare((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const runActive = () => {
    if (!activeTool || !target) return;
    setRunning(true);
    pushLog(`EXEC: ${activeTool.command} ${target}`, "exec", `اجرای ${activeTool.name}`);
    streamScan(
      activeTool.id,
      target,
      (line) => pushLog(line, line.startsWith("[+]") ? "success" : line.startsWith("[!]") ? "warning" : "info"),
      () => {
        pushLog("Operation completed", "success", "عملیات کامل شد");
        setRunning(false);
        incrementScans();
        const found = Math.floor(Math.random() * 4) + 1;
        addThreats(found);
      },
      TERMINAL_SCRIPTS
    );
  };

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="border-b border-[var(--cipher-border)] bg-[var(--cipher-surface)]/50 px-6 py-4 backdrop-blur-md">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[260px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cipher-muted)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools by name, command, or description..."
              className="w-full rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] py-2 pl-10 pr-4 text-sm text-white placeholder-[var(--cipher-muted)] focus:outline-none focus:border-[#06B6D4]"
            />
          </div>
          <button
            onClick={() => setPinnedOnly((v) => !v)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
              pinnedOnly
                ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                : "border-[var(--cipher-border)] bg-[var(--cipher-elevated)] text-[var(--cipher-muted)] hover:text-white"
            )}
          >
            <Pin className="h-3.5 w-3.5" />
            Pinned ({pinned.length})
          </button>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
            {filtered.length} modules
          </span>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Filter className="mr-1 h-3.5 w-3.5 text-[var(--cipher-muted)]" />
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                category === c
                  ? "bg-white text-black"
                  : "border border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/50 text-[var(--cipher-muted)] hover:text-white"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Tools grid / Tool detail */}
        <div className="flex-1 overflow-y-auto scroll-cipher p-6">
          <AnimatePresence mode="wait">
            {!activeTool ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
              >
                {filtered.map((tool, i) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    accent={accent}
                    pinned={pinned.includes(tool.id)}
                    compared={compare.includes(tool.id)}
                    onPin={() => togglePin(tool.id)}
                    onCompare={() => toggleCompare(tool.id)}
                    onSelect={() => {
                      setActiveTool(tool.id);
                      setTarget("");
                    }}
                    delay={i * 0.04}
                  />
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-full py-20 text-center text-[var(--cipher-muted)]">
                    No modules match your filter.
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mx-auto max-w-4xl"
              >
                <button
                  onClick={() => setActiveTool(null)}
                  className="mb-6 flex items-center gap-2 text-sm text-[var(--cipher-muted)] transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to arsenal
                </button>

                {/* Tool header */}
                <div className="glass-aurora mb-6 rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl border"
                      style={{ background: `${accent}15`, borderColor: `${accent}30` }}
                    >
                      {(() => {
                        const Icon = ICON_MAP[activeTool.icon] ?? Search;
                        return <Icon className="h-7 w-7" style={{ color: accent }} />;
                      })()}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl font-bold text-white md:text-3xl">
                          <GlitchText text={activeTool.name} />
                        </h1>
                        <span
                          className="rounded-full px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider"
                          style={{
                            background: `${RISK_COLORS[activeTool.risk]}20`,
                            color: RISK_COLORS[activeTool.risk],
                          }}
                        >
                          {activeTool.risk} risk
                        </span>
                        <span className="rounded-full bg-white/5 px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-[var(--cipher-muted)]">
                          {activeTool.execution}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[var(--cipher-muted)]">
                        {activeTool.description}
                      </p>
                      <p
                        className="mt-1 text-sm"
                        dir="rtl"
                        style={{ color: accent }}
                      >
                        {activeTool.description_fa}
                      </p>
                    </div>
                  </div>

                  {/* Command preview */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 overflow-x-auto rounded-lg border border-[var(--cipher-border)] bg-black/40 px-4 py-2.5 font-mono text-[12px]">
                    <span className="text-[var(--cipher-muted)]">$</span>
                    <span className="text-[#06B6D4]">{activeTool.command}</span>
                    <span className="text-[var(--cipher-muted)]">--target</span>
                    <span className="break-all text-emerald-400">{target || "<target>"}</span>
                  </div>
                </div>

                {/* Execution panel */}
                <div className="glass-aurora rounded-2xl p-4 md:p-6">
                  <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                    ▸ Target specification
                  </label>
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row">
                    <input
                      value={target}
                      onChange={(e) => setTarget(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && runActive()}
                      placeholder="e.g. example.com, 8.8.8.8, https://target.io"
                      className="w-full min-w-0 flex-1 rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] px-4 py-3 font-mono text-sm text-white placeholder-[var(--cipher-muted)] focus:outline-none focus:border-[var(--cipher-cyan)]"
                      dir="ltr"
                    />
                    <button
                      onClick={runActive}
                      disabled={running || !target}
                      className="magnetic-btn flex shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold text-black transition-all hover:brightness-110 disabled:opacity-40 disabled:hover:brightness-100"
                      style={{
                        background: accent,
                        boxShadow: `0 0 24px -6px ${accent}`,
                      }}
                    >
                      {running ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                      {running ? "Executing" : "Execute"}
                    </button>
                  </div>

                  {activeTool.requiresKey && (
                    <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-amber-300">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      <span className="text-xs">
                        This module requires an API key. Configure it in{" "}
                        <button
                          onClick={() => useCipherStore.getState().setView("settings")}
                          className="font-bold underline"
                        >
                          Settings →
                        </button>
                      </span>
                    </div>
                  )}

                  {/* Quick chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {["example.com", "8.8.8.8", "testphp.vulnweb.com", "github.com"].map(
                      (s) => (
                        <button
                          key={s}
                          onClick={() => setTarget(s)}
                          className="rounded-md border border-white/5 bg-black/30 px-2 py-1 font-mono text-[10px] text-[var(--cipher-muted)] transition-colors hover:bg-white/5 hover:text-white"
                        >
                          {s}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Terminal — only in arsenal */}
                <div className="mt-6">
                  <RealTerminal height="h-72" />
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right rail — selected tool info / AI analysis */}
        {activeTool && (
          <aside className="hidden w-80 shrink-0 border-l border-[var(--cipher-border)] bg-[var(--cipher-surface)]/40 p-5 lg:block">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
              ▸ Module Profile
            </div>
            <div className="space-y-3 text-sm">
              <Profile label="Category" value={activeTool.category} />
              <Profile label="Mode" value={activeTool.mode.toUpperCase()} />
              <Profile label="Execution" value={activeTool.execution} />
              <Profile label="Est. duration" value={`${activeTool.estDuration}s`} />
              <Profile
                label="Risk"
                value={activeTool.risk}
                valueColor={RISK_COLORS[activeTool.risk]}
              />
              <Profile label="Command" value={activeTool.command} mono />
            </div>

            <div className="mt-6 border-t border-[var(--cipher-border)] pt-5">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                ▸ Tags
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeTool.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/5 bg-black/30 px-2 py-0.5 font-mono text-[10px] text-[var(--cipher-muted)]"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/10 py-2.5 text-[12px] font-semibold text-[#A78BFA] transition-colors hover:bg-[#A78BFA]/20">
              <Sparkles className="h-3.5 w-3.5" />
              Analyze with AI
            </button>
            <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--cipher-border)] bg-white/5 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/10">
              <Brain className="h-3.5 w-3.5" />
              Generate report
            </button>
          </aside>
        )}
      </div>

      {/* Compare floating bar */}
      {compare.length >= 2 && !showCompare && (
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 rounded-full border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] px-5 py-2.5 shadow-2xl backdrop-blur-xl"
        >
          <span className="text-sm text-white">
            {compare.length} modules selected
          </span>
          <button
            onClick={() => setShowCompare(true)}
            className="rounded-full px-3 py-1 text-xs font-bold text-black"
            style={{ background: accent }}
          >
            Compare
          </button>
          <button
            onClick={() => setCompare([])}
            className="text-[var(--cipher-muted)] hover:text-rose-400"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}

      {showCompare && (
        <CompareModal
          ids={compare}
          onClose={() => setShowCompare(false)}
          onClear={() => {
            setCompare([]);
            setShowCompare(false);
          }}
        />
      )}
    </div>
  );
}

function Profile({
  label,
  value,
  valueColor,
  mono,
}: {
  label: string;
  value: string;
  valueColor?: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] uppercase tracking-wider text-[var(--cipher-muted)]">
        {label}
      </span>
      <span
        className={cn("text-[12px] font-medium", mono && "font-mono")}
        style={{ color: valueColor ?? "white" }}
      >
        {value}
      </span>
    </div>
  );
}

function ToolCard({
  tool,
  accent,
  pinned,
  compared,
  onPin,
  onCompare,
  onSelect,
  delay,
}: {
  tool: CipherTool;
  accent: string;
  pinned: boolean;
  compared: boolean;
  onPin: () => void;
  onCompare: () => void;
  onSelect: () => void;
  delay: number;
}) {
  const Icon = ICON_MAP[tool.icon] ?? Search;
  const isVip = tool.tags.includes("vip");
  const risk = RISK_COLORS[tool.risk];
  const tiltSpotRef = useTiltSpotlight<HTMLDivElement>(6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
    >
      <div
        ref={tiltSpotRef}
        onClick={onSelect}
        className={cn(
          "tilt-card spotlight-card group relative cursor-pointer overflow-hidden rounded-xl border p-5 transition-colors",
          isVip
            ? "border-amber-500/30 bg-amber-500/[0.03] hover:border-amber-500/50"
            : "border-[var(--cipher-border)] bg-[var(--cipher-surface)]/60 hover:border-white/15"
        )}
        style={{
          boxShadow: pinned ? `0 0 0 1px ${accent}55` : undefined,
        }}
      >
      {/* Top accent line */}
      <div
        className="absolute left-0 top-0 h-[2px] w-full opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      {/* Action buttons */}
      <div className="absolute right-3 top-3 flex gap-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPin();
          }}
          title="Pin"
          className={cn(
            "rounded p-1.5 transition-colors",
            pinned
              ? "bg-amber-500/20 text-amber-400"
              : "bg-black/40 text-[var(--cipher-muted)] hover:text-white"
          )}
        >
          <Pin className="h-3 w-3" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCompare();
          }}
          title="Compare"
          className={cn(
            "rounded p-1.5 transition-colors",
            compared
              ? "bg-[#06B6D4] text-black"
              : "bg-black/40 text-[var(--cipher-muted)] hover:text-white"
          )}
        >
          <CheckSquare className="h-3 w-3" />
        </button>
      </div>

      <div className="relative z-10">
        <div
          className={cn(
            "mb-3 flex h-10 w-10 items-center justify-center rounded-lg border transition-colors",
            isVip
              ? "border-amber-500/40 bg-amber-500/10"
              : "border-[var(--cipher-border)] bg-black/30"
          )}
        >
          <Icon
            className="h-5 w-5 transition-colors"
            style={{ color: isVip ? "#F59E0B" : "var(--cipher-muted)" }}
          />
        </div>

        <h3 className="mb-0.5 font-semibold text-white">{tool.name}</h3>
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
          {tool.category}
        </div>

        <p className="mb-3 line-clamp-2 text-[12px] leading-relaxed text-[var(--cipher-muted)]">
          {tool.description}
        </p>

        <div className="flex items-center gap-2">
          <span
            className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider"
            style={{ background: `${risk}20`, color: risk }}
          >
            {tool.risk}
          </span>
          <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
            {tool.execution}
          </span>
          <span className="ml-auto font-mono text-[9px] text-[var(--cipher-muted)]">
            ~{tool.estDuration}s
          </span>
        </div>
      </div>
      </div>
    </motion.div>
  );
}

function CompareModal({
  ids,
  onClose,
  onClear,
}: {
  ids: string[];
  onClose: () => void;
  onClear: () => void;
}) {
  const tools = ids.map((id) => CIPHER_TOOLS.find((t) => t.id === id)!).filter(Boolean);
  const fields = ["category", "mode", "risk", "execution", "estDuration", "command"] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-5xl rounded-2xl border border-[var(--cipher-border)] bg-[var(--cipher-surface)] p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Compare Modules</h2>
          <div className="flex gap-2">
            <button
              onClick={onClear}
              className="rounded-lg border border-[var(--cipher-border)] px-3 py-1.5 text-xs text-[var(--cipher-muted)] hover:text-rose-400"
            >
              Clear
            </button>
            <button onClick={onClose} className="text-[var(--cipher-muted)] hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th className="border-b border-[var(--cipher-border)] p-3 text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
                  Field
                </th>
                {tools.map((t) => (
                  <th key={t.id} className="border-b border-[var(--cipher-border)] p-3 font-semibold text-white">
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fields.map((f) => (
                <tr key={f} className="border-b border-white/5">
                  <td className="p-3 text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
                    {f}
                  </td>
                  {tools.map((t) => (
                    <td key={t.id} className="p-3 font-mono text-[12px] text-white">
                      {String(t[f])}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-3 text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
                  description
                </td>
                {tools.map((t) => (
                  <td key={t.id} className="p-3 text-[11px] text-[var(--cipher-muted)]">
                    {t.description}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
