"use client";
import { TelemetryBadge } from "@/components/cipher/telemetry-badge";
import { useDashboardTelemetry } from "@/lib/use-dashboard-telemetry";

import { Suspense, lazy, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";
import { useMediaQuery } from "@/lib/cipher-hooks";
import { CipherSidebar } from "./sidebar";
import { MobileNav } from "./mobile-nav";
import { CipherTopBar } from "./top-bar";

// ─── Lazy-load all views ───────────────────────────────────────────
// Only the active view's code is downloaded. This cuts the initial
// JS bundle significantly (especially Three.js for network3d and
// Recharts for dashboard, which are only loaded when needed).
const DashboardView = lazy(() =>
  import("./dashboard-view").then((m) => ({ default: m.DashboardView }))
);
const ArsenalView = lazy(() =>
  import("./arsenal-view").then((m) => ({ default: m.ArsenalView }))
);
const WorkspaceView = lazy(() =>
  import("./workspace-view").then((m) => ({ default: m.WorkspaceView }))
);
const ReportsView = lazy(() =>
  import("./reports-view").then((m) => ({ default: m.ReportsView }))
);
const HistoryView = lazy(() =>
  import("./history-view").then((m) => ({ default: m.HistoryView }))
);
const SettingsView = lazy(() =>
  import("./settings-view").then((m) => ({ default: m.SettingsView }))
);
const ThreatMapView = lazy(() =>
  import("./threat-map-view").then((m) => ({ default: m.ThreatMapView }))
);
const NetworkGraph3DView = lazy(() =>
  import("./network-graph-3d-view").then((m) => ({ default: m.NetworkGraph3DView }))
);

const VIEW_CLIPS: Record<string, string> = {
  dashboard: "inset(0 100% 0 0)",
  arsenal: "inset(0 0 100% 0)",
  workspace: "inset(0 0 0 100%)",
  reports: "inset(100% 0 0 0)",
  history: "inset(0 100% 0 0)",
  settings: "inset(0 0 100% 0)",
  threatmap: "inset(0 0 0 100%)",
  network3d: "inset(100% 0 0 0)",
};

// Loading fallback — shown while a view's JS chunk is downloading
function ViewLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--cipher-cyan)]/30 border-t-[var(--cipher-cyan)]" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
          loading module…
        </span>
      </div>
    </div>
  );
}

export function AppShell() {
  const telemetry = useDashboardTelemetry();
  const { view, mode, setView } = useCipherStore();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Memoize the active view so it doesn't re-render on every store change
  const ActiveView = useMemo(() => {
    switch (view) {
      case "dashboard":
        return <DashboardView />;
      case "arsenal":
        return <ArsenalView />;
      case "workspace":
        return <WorkspaceView />;
      case "reports":
        return <ReportsView />;
      case "history":
        return <HistoryView />;
      case "settings":
        return <SettingsView />;
      case "threatmap":
        return <ThreatMapView />;
      case "network3d":
        return <NetworkGraph3DView />;
      default:
        return <DashboardView />;
    }
  }, [view]);

  return (
    <main className="relative flex h-screen w-full overflow-hidden bg-[var(--cipher-bg)] text-[var(--cipher-text)]">
      {/* Ambient background */}
      <AmbientBackground accent={mode} subtle />

      {/* Desktop sidebar */}
      {isDesktop && <CipherSidebar />}

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <CipherTopBar />

        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, clipPath: VIEW_CLIPS[view] || "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
              exit={{ opacity: 0, clipPath: VIEW_CLIPS[view] || "inset(0 100% 0 0)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-y-auto scroll-cipher"
            >
      <div className="cipher-command-bar mx-auto mb-4 flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-slate-950/60 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300/90">CIPHER // V4</span>
          
        <div className="flex flex-wrap items-center gap-1.5">
            <button key="dashboard" type="button" onClick={() => setView?.("dashboard")} className={view === "dashboard" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Dashboard</button>
            <button key="arsenal" type="button" onClick={() => setView?.("arsenal")} className={view === "arsenal" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Arsenal</button>
            <button key="workspace" type="button" onClick={() => setView?.("workspace")} className={view === "workspace" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Workspace</button>
            <button key="reports" type="button" onClick={() => setView?.("reports")} className={view === "reports" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Reports</button>
            <button key="history" type="button" onClick={() => setView?.("history")} className={view === "history" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>History</button>
            <button key="settings" type="button" onClick={() => setView?.("settings")} className={view === "settings" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Settings</button>
            <button key="threatmap" type="button" onClick={() => setView?.("threatmap")} className={view === "threatmap" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Threatmap</button>
            <button key="network3d" type="button" onClick={() => setView?.("network3d")} className={view === "network3d" ? "rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-mono text-cyan-200 transition-all duration-150" : "rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-all duration-150 hover:border-white/25 hover:bg-white/[0.07]"}>Network3D</button>
          </div>
          </div>
        <TelemetryBadge
          source={telemetry.source}
          latencyMs={telemetry.latencyMs}
          lastSync={telemetry.lastSync}
          error={telemetry.error}
          loading={telemetry.loading}
          onRetry={() => void telemetry.refresh()}
        />
      </div>
              <Suspense fallback={<ViewLoader />}>{ActiveView}</Suspense>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile bottom nav */}
        {!isDesktop && <MobileNav />}
      </div>
    </main>
  );
}

function AmbientBackground({
  accent,
  subtle = false,
}: {
  accent: "osint" | "pentest";
  subtle?: boolean;
}) {
  const cyan = accent === "osint";
  const c1 = cyan ? "#22D3EE" : "#34D399";
  const c2 = cyan ? "#A78BFA" : "#FB7185";
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 20% 0%, ${c1}10 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 100% 100%, ${c2}08 0%, transparent 60%)
            `,
          }}
        />
      </div>
      <div className={`cyber-grid pointer-events-none absolute inset-0 z-0 ${subtle ? "opacity-40" : "opacity-100"}`} />
      {!subtle && (
        <>
          <motion.div
            animate={{ opacity: [0.15, 0.3, 0.15], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="animate-float-y pointer-events-none absolute -right-40 -top-40 z-0 h-[500px] w-[500px] rounded-full blur-[120px]"
            style={{ background: `radial-gradient(circle, ${c1}50, transparent 70%)` }}
          />
          <motion.div
            animate={{ opacity: [0.1, 0.22, 0.1], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="animate-float-y pointer-events-none absolute -bottom-40 -left-40 z-0 h-[400px] w-[400px] rounded-full blur-[120px]"
            style={{ background: `radial-gradient(circle, ${c2}40, transparent 70%)` }}
          />
        </>
      )}
    </>
  );
}
