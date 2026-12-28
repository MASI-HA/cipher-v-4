"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Crosshair,
  Network,
  FileText,
  History,
  Settings,
  Shield,
  Globe,
  Boxes,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";
import { cn } from "@/lib/utils";

interface NavItem {
  id: CipherView;
  label: string;
  icon: LucideIcon;
  hotkey?: string;
  badge?: string;
}

const NAV: NavItem[] = [
  { id: "dashboard", label: "Command", icon: LayoutDashboard, hotkey: "1" },
  { id: "arsenal", label: "Arsenal", icon: Crosshair, hotkey: "2" },
  { id: "workspace", label: "Workspace", icon: Network, hotkey: "3" },
  { id: "threatmap", label: "Threat Map", icon: Globe, hotkey: "4", badge: "LIVE" },
  { id: "network3d", label: "Network 3D", icon: Boxes, hotkey: "5" },
  { id: "reports", label: "Reports", icon: FileText, hotkey: "6" },
  { id: "history", label: "History", icon: History, hotkey: "7" },
  { id: "settings", label: "Settings", icon: Settings, hotkey: "8" },
];

export function CipherSidebar() {
  const { view, setView, mode, exitToLanding, scansCompleted, threatsDetected } =
    useCipherStore();

  const accent = mode === "osint" ? "#22D3EE" : "#34D399";

  return (
    <aside className="relative z-20 flex w-[68px] shrink-0 flex-col items-center border-r border-[var(--cipher-border)] bg-[var(--cipher-surface)]/60 py-4 backdrop-blur-2xl md:w-[76px] md:py-5 xl:w-[84px]">
      {/* Logo */}
      <button
        onClick={exitToLanding}
        title="Back to landing"
        className="group relative mb-7 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--cipher-cyan)]/20 bg-[var(--cipher-cyan)]/5 transition-all hover:bg-[var(--cipher-cyan)]/15"
      >
        <Shield className="h-5 w-5" style={{ color: accent }} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
      </button>

      {/* Mode badge */}
      <div
        className="mb-6 flex h-7 w-7 items-center justify-center rounded-md border font-mono text-[9px] font-bold"
        style={{
          color: accent,
          borderColor: `${accent}55`,
          background: `${accent}15`,
        }}
        title={mode === "osint" ? "OSINT mode" : "Pentest mode"}
      >
        {mode === "osint" ? "OS" : "PE"}
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1.5">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              title={`${item.label}${item.hotkey ? ` (⌘${item.hotkey})` : ""}`}
              className={cn(
                "group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all",
                active ? "text-white" : "text-[var(--cipher-muted)] hover:text-white hover:bg-white/5"
              )}
            >
              {active && (
                <motion.span
                  layoutId="active-nav-bg"
                  className="absolute inset-0 rounded-xl border"
                  style={{
                    background: `${accent}1A`,
                    borderColor: `${accent}55`,
                    boxShadow: `0 0 18px -6px ${accent}80`,
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {active && (
                <motion.span
                  layoutId="active-nav-bar"
                  className="absolute -left-2.5 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full"
                  style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px]" />
              {item.badge && (
                <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center">
                  <span className="status-pulse h-1.5 w-1.5 rounded-full bg-rose-400" />
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Session stats */}
      <div className="mb-3 flex flex-col items-center gap-2 border-t border-[var(--cipher-border)] pt-4">
        <div className="flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-emerald-400">{scansCompleted}</span>
          <span className="text-[8px] uppercase tracking-wider text-[var(--cipher-muted)]">scans</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-rose-400">{threatsDetected}</span>
          <span className="text-[8px] uppercase tracking-wider text-[var(--cipher-muted)]">threats</span>
        </div>
      </div>

      {/* Exit */}
      <button
        onClick={exitToLanding}
        title="Exit to landing"
        className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--cipher-muted)] transition-all hover:bg-rose-500/10 hover:text-rose-400"
      >
        <LogOut className="h-[18px] w-[18px]" />
      </button>
    </aside>
  );
}
