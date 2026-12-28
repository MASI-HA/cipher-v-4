"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, Trash2, Maximize2, Minimize2 } from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";

/**
 * Real terminal — global log panel with ANSI-style coloring,
 * auto-scroll, expandable, custom scrollbar.
 */
export function RealTerminal({
  height = "h-72",
  showInput = true,
}: {
  height?: string;
  showInput?: boolean;
}) {
  const { logs, clearLogs } = useCipherStore();
  const endRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [logs]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const cmd = input.trim();
      if (cmd) {
        setHistory((h) => [cmd, ...h].slice(0, 50));
        setHistIdx(-1);
        // Echo + simulated response
        useCipherStore.getState().pushLog(`$ ${cmd}`, "exec");
        setTimeout(() => {
          if (cmd === "help") {
            useCipherStore.getState().pushLog("Available: help, clear, status, scan <target>, whoami", "info");
          } else if (cmd === "clear") {
            clearLogs();
          } else if (cmd === "status") {
            useCipherStore.getState().pushLog("All systems operational · 26 modules loaded · 0 active threats", "success");
          } else if (cmd === "whoami") {
            useCipherStore.getState().pushLog("operator@cipher · clearance: APEX · session: active", "info");
          } else if (cmd.startsWith("scan ")) {
            const target = cmd.slice(5);
            useCipherStore.getState().pushLog(`Initiating parallel scan against ${target}...`, "exec");
            setTimeout(() => useCipherStore.getState().pushLog(`[+] ${target} → 4 open ports, 2 CVEs, 14 subdomains`, "success"), 1200);
          } else {
            useCipherStore.getState().pushLog(`command not found: ${cmd}`, "error");
          }
        }, 100);
      }
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (history[next]) {
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : history[next]);
    }
  };

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-[var(--cipher-border)] bg-black/70 backdrop-blur-xl ${
        expanded ? "h-[480px]" : height
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--cipher-border)] bg-gradient-to-r from-[var(--cipher-surface)] to-transparent px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <TerminalIcon className="h-3.5 w-3.5 text-[var(--cipher-cyan)]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
            cipher@engine — tty1
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider text-emerald-400">
            <span className="status-pulse h-1 w-1 rounded-full bg-emerald-400" />
            live
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={clearLogs}
            className="rounded p-1.5 text-[var(--cipher-muted)] transition-colors hover:bg-white/5 hover:text-rose-400"
            title="Clear (or type 'clear')"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setExpanded((v) => !v)}
            className="rounded p-1.5 text-[var(--cipher-muted)] transition-colors hover:bg-white/5 hover:text-white"
            title={expanded ? "Collapse" : "Expand"}
          >
            {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto scroll-cipher px-4 py-3 font-mono text-[11px] leading-relaxed">
        {logs.length === 0 ? (
          <div className="flex h-full items-center justify-center text-[var(--cipher-muted)]">
            <span className="opacity-50">{"// awaiting commands — type 'help'"}</span>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {logs.map((l) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-1.5 flex items-baseline gap-2"
              >
                <span className="text-[var(--cipher-muted)]/60 tabular-nums">[{l.time}]</span>
                <span
                  className={`shrink-0 rounded px-1 py-px text-[8px] font-bold uppercase ${
                    l.type === "error"
                      ? "bg-rose-500/15 text-rose-400"
                      : l.type === "success"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : l.type === "warning"
                          ? "bg-amber-500/15 text-amber-400"
                          : l.type === "exec"
                            ? "bg-[var(--cipher-cyan)]/15 text-[var(--cipher-cyan)]"
                            : "bg-white/5 text-[var(--cipher-muted)]"
                  }`}
                >
                  {l.type}
                </span>
                <span
                  className={
                    l.type === "error"
                      ? "text-rose-300"
                      : l.type === "success"
                        ? "text-emerald-300"
                        : l.type === "warning"
                          ? "text-amber-300"
                          : l.type === "exec"
                            ? "text-[var(--cipher-cyan)]"
                            : "text-[var(--cipher-text)]"
                  }
                >
                  {l.msg}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
        <div ref={endRef} />
      </div>

      {/* Input line */}
      {showInput && (
        <div className="flex items-center gap-2 border-t border-[var(--cipher-border)] bg-[var(--cipher-surface)]/80 px-4 py-2 font-mono text-[11px]">
          <span className="text-[var(--cipher-cyan)]">operator@cipher</span>
          <span className="text-[var(--cipher-muted)]">:</span>
          <span className="text-[var(--cipher-violet)]">~</span>
          <span className="text-[var(--cipher-muted)]">$</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="type a command... (try 'help')"
            className="flex-1 bg-transparent text-white placeholder-[var(--cipher-muted)] focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
          <span className="animate-blink text-[var(--cipher-cyan)]">▋</span>
        </div>
      )}
    </div>
  );
}
