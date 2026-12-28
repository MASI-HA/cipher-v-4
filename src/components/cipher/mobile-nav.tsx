"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Crosshair,
  Globe,
  FileText,
  MoreHorizontal,
  Network,
  History,
  Settings,
  Boxes,
  Shield,
  LogOut,
  X,
  type LucideIcon,
} from "lucide-react";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";
import { cn } from "@/lib/utils";

interface NavItem {
  id: CipherView;
  label: string;
  icon: LucideIcon;
}

// Bottom bar — 4 most-used + More button
const PRIMARY: NavItem[] = [
  { id: "dashboard", label: "Command", icon: LayoutDashboard },
  { id: "arsenal", label: "Arsenal", icon: Crosshair },
  { id: "threatmap", label: "Threats", icon: Globe },
  { id: "workspace", label: "Work", icon: Network },
];

// "More" sheet — everything else
const SECONDARY: NavItem[] = [
  { id: "network3d", label: "Network 3D", icon: Boxes },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "history", label: "History", icon: History },
  { id: "settings", label: "Settings", icon: Settings },
];

export function MobileNav() {
  const { view, setView, mode, exitToLanding, scansCompleted, threatsDetected } =
    useCipherStore();
  const [moreOpen, setMoreOpen] = useState(false);
  const accent = mode === "osint" ? "#22D3EE" : "#34D399";

  // Close "More" sheet when view changes
  useEffect(() => {
    setMoreOpen(false);
  }, [view]);

  // Lock body scroll when sheet is open
  useEffect(() => {
    if (moreOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [moreOpen]);

  // Check if current view is in SECONDARY (so "More" button shows active state)
  const moreActive = SECONDARY.some((s) => s.id === view);

  return (
    <>
      <nav
        className="safe-bottom relative z-30 flex shrink-0 items-stretch justify-around border-t border-[var(--cipher-border)] bg-[var(--cipher-surface)]/95 backdrop-blur-2xl"
        style={{ minHeight: "60px" }}
      >
        {PRIMARY.map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className="relative flex flex-1 flex-col items-center justify-center gap-1 px-1 py-2"
              style={{ minHeight: "48px" }}
            >
              {active && (
                <motion.span
                  layoutId="mobile-active"
                  className="absolute top-0 h-0.5 w-10 rounded-full"
                  style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  "h-5 w-5 transition-colors",
                  active ? "" : "text-[var(--cipher-muted)]"
                )}
                style={active ? { color: accent } : undefined}
              />
              <span
                className={cn(
                  "text-[9px] font-mono uppercase tracking-wider transition-colors",
                  active ? "text-white" : "text-[var(--cipher-muted)]"
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        {/* More button */}
        <button
          onClick={() => setMoreOpen(true)}
          aria-label="More navigation"
          aria-expanded={moreOpen}
          className="relative flex flex-1 flex-col items-center justify-center gap-1 px-1 py-2"
          style={{ minHeight: "48px" }}
        >
          {moreActive && (
            <motion.span
              layoutId="mobile-active"
              className="absolute top-0 h-0.5 w-10 rounded-full"
              style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <MoreHorizontal
            className={cn(
              "h-5 w-5 transition-colors",
              moreActive ? "" : "text-[var(--cipher-muted)]"
            )}
            style={moreActive ? { color: accent } : undefined}
          />
          <span
            className={cn(
              "text-[9px] font-mono uppercase tracking-wider transition-colors",
              moreActive ? "text-white" : "text-[var(--cipher-muted)]"
            )}
          >
            More
          </span>
        </button>
      </nav>

      {/* More sheet — slides up from bottom */}
      <AnimatePresence>
        {moreOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMoreOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            {/* Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="safe-bottom fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-[var(--cipher-cyan)]/20 bg-[var(--cipher-surface)]/98 backdrop-blur-2xl"
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="h-1 w-12 rounded-full bg-white/20" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" style={{ color: accent }} />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                    More · {mode.toUpperCase()}
                  </span>
                </div>
                <button
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--cipher-border)] text-[var(--cipher-muted)] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Nav grid */}
              <div className="grid grid-cols-3 gap-2 px-5 pb-3">
                {SECONDARY.map((item) => {
                  const Icon = item.icon;
                  const active = view === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setView(item.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 transition-all",
                        active
                          ? "border-[var(--cipher-cyan)]/40 bg-[var(--cipher-cyan)]/10"
                          : "border-[var(--cipher-border)] bg-black/20 hover:bg-white/5"
                      )}
                      style={{ minHeight: "80px" }}
                    >
                      <Icon
                        className="h-6 w-6"
                        style={active ? { color: accent } : undefined}
                        color={active ? undefined : "var(--cipher-muted)"}
                      />
                      <span
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-wider",
                          active ? "text-white" : "text-[var(--cipher-muted)]"
                        )}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Session stats */}
              <div className="grid grid-cols-2 gap-2 px-5 pb-3">
                <div className="rounded-2xl border border-[var(--cipher-border)] bg-black/20 p-3 text-center">
                  <div className="font-mono text-lg font-bold text-emerald-400">
                    {scansCompleted}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
                    Scans
                  </div>
                </div>
                <div className="rounded-2xl border border-[var(--cipher-border)] bg-black/20 p-3 text-center">
                  <div className="font-mono text-lg font-bold text-rose-400">
                    {threatsDetected}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
                    Threats
                  </div>
                </div>
              </div>

              {/* Exit button */}
              <div className="px-5 pb-5">
                <button
                  onClick={exitToLanding}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 py-3 font-mono text-xs uppercase tracking-widest text-rose-400 transition-colors hover:bg-rose-500/20"
                  style={{ minHeight: "48px" }}
                >
                  <LogOut className="h-4 w-4" />
                  Exit to Landing
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
