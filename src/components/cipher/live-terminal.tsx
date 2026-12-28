"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Terminal, Trash2, Maximize2, Minimize2 } from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";

/**
 * Always-on terminal panel — shows global CIPHER logs in real-time.
 */
export function LiveTerminal({
  compact = false,
  height = "h-64",
}: {
  compact?: boolean;
  height?: string;
}) {
  const { logs, clearLogs } = useCipherStore();
  const endRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [logs]);

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-black/60 backdrop-blur-md ${
        expanded ? "h-[480px]" : height
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--cipher-border)] bg-[var(--cipher-surface)]/80 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <Terminal className="h-3.5 w-3.5 text-[var(--cipher-muted)]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
            cipher@engine ~ tty1
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider text-emerald-400">
            <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-400" />
            live
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={clearLogs}
            className="rounded p-1.5 text-[var(--cipher-muted)] transition-colors hover:bg-white/5 hover:text-rose-400"
            title="Clear"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          {!compact && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="rounded p-1.5 text-[var(--cipher-muted)] transition-colors hover:bg-white/5 hover:text-white"
              title={expanded ? "Collapse" : "Expand"}
            >
              {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto scroll-cipher px-4 py-3 font-mono text-[11px] leading-relaxed">
        {logs.length === 0 ? (
          <div className="flex h-full items-center justify-center text-[var(--cipher-muted)]">
            <span className="opacity-50">Awaiting commands...</span>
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
                <span className="text-[var(--cipher-muted)]/70">[{l.time}]</span>
                <span
                  className={`shrink-0 rounded px-1 py-px text-[8px] font-bold uppercase ${
                    l.type === "error"
                      ? "bg-rose-500/15 text-rose-400"
                      : l.type === "success"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : l.type === "warning"
                          ? "bg-amber-500/15 text-amber-400"
                          : l.type === "exec"
                            ? "bg-[#06B6D4]/15 text-[#06B6D4]"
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

      {/* Bottom input mock */}
      <div className="flex items-center gap-2 border-t border-[var(--cipher-border)] bg-[var(--cipher-surface)]/80 px-4 py-2 font-mono text-[11px]">
        <span className="text-[#06B6D4]">cipher@engine</span>
        <span className="text-[var(--cipher-muted)]">:</span>
        <span className="text-[#A78BFA]">~</span>
        <span className="text-[var(--cipher-muted)]">$</span>
        <span className="text-[var(--cipher-muted)]">_</span>
        <span className="animate-blink text-white">▋</span>
      </div>
    </div>
  );
}
