"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  ShieldAlert,
  Link2,
  Database,
  Radar,
  Bug,
  type LucideIcon,
} from "lucide-react";
import { useLiveEvents } from "@/lib/cipher-hooks";
import { EVENT_TEMPLATES } from "@/lib/cipher-data";

const EVENT_META: Record<
  string,
  { icon: LucideIcon; color: string; bg: string }
> = {
  domain: { icon: Globe, color: "text-[#06B6D4]", bg: "bg-[#06B6D4]/10" },
  breach: { icon: ShieldAlert, color: "text-rose-400", bg: "bg-rose-500/10" },
  dns: { icon: Link2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  leak: { icon: Database, color: "text-amber-400", bg: "bg-amber-500/10" },
  port: { icon: Radar, color: "text-[#A78BFA]", bg: "bg-[#A78BFA]/10" },
  cve: { icon: Bug, color: "text-rose-400", bg: "bg-rose-500/10" },
};

export function EventFeed({ max = 7, interval = 2200 }: { max?: number; interval?: number }) {
  const events = useLiveEvents(
    () => {
      const t = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
      return { ...t, id: Math.random(), ts: new Date().toLocaleTimeString("en-US", { hour12: false }) };
    },
    interval,
    max
  );

  return (
    <div className="rounded-xl border border-[var(--cipher-border)] bg-black/40 p-3 backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Radar className="h-3.5 w-3.5 text-[#06B6D4]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
            Live Intel Feed
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider text-[#06B6D4]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06B6D4] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
          </span>
          scanning
        </span>
      </div>

      <div className="space-y-1.5">
        <AnimatePresence initial={false}>
          {events.map((ev) => {
            const meta = EVENT_META[ev.type] ?? EVENT_META.domain;
            const Icon = meta.icon;
            return (
              <motion.div
                key={ev.id}
                layout
                initial={{ opacity: 0, x: 16, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-2"
              >
                <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${meta.bg}`}>
                  <Icon className={`h-3.5 w-3.5 ${meta.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-mono text-white">
                      {ev.detail}
                    </span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-wider ${
                        ev.severity === "critical"
                          ? "bg-rose-500/15 text-rose-400"
                          : ev.severity === "warning"
                            ? "bg-amber-500/15 text-amber-400"
                            : ev.severity === "success"
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-[#06B6D4]/15 text-[#06B6D4]"
                      }`}
                    >
                      {ev.label}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] text-[var(--cipher-muted)]">
                    {ev.ts}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
