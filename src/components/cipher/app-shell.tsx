"use client";

import { Suspense, lazy, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCipherStore } from "@/lib/cipher-store";
import { useMediaQuery } from "@/lib/cipher-hooks";
import { CipherSidebar } from "./sidebar";
import { MobileNav } from "./mobile-nav";
import { CipherTopBar } from "./top-bar";

const DashboardView = lazy(() =>
  import("./dashboard-view").then((m) => ({ default: m.DashboardView })),
);
const ArsenalView = lazy(() =>
  import("./arsenal-view").then((m) => ({ default: m.ArsenalView })),
);
const WorkspaceView = lazy(() =>
  import("./workspace-view").then((m) => ({ default: m.WorkspaceView })),
);
const ReportsView = lazy(() =>
  import("./reports-view").then((m) => ({ default: m.ReportsView })),
);
const HistoryView = lazy(() =>
  import("./history-view").then((m) => ({ default: m.HistoryView })),
);
const ThreatMapView = lazy(() =>
  import("./threat-map-view").then((m) => ({ default: m.ThreatMapView })),
);
const NetworkGraph3DView = lazy(() =>
  import("./network-graph-3d-view").then((m) => ({
    default: m.NetworkGraph3DView,
  })),
);

const VIEW_CLIPS: Record<string, string> = {
  dashboard: "inset(0 100% 0 0)",
  arsenal: "inset(0 0 100% 0)",
  workspace: "inset(0 0 0 100%)",
  reports: "inset(100% 0 0 0)",
  history: "inset(0 100% 0 0)",
  threatmap: "inset(0 0 0 100%)",
  network3d: "inset(100% 0 0 0)",
};

function ViewLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
          loading module…
        </span>
      </div>
    </div>
  );
}

export function AppShell() {
  const { view } = useCipherStore();
  const isDesktop = useMediaQuery("(min-width: 768px)");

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
      case "threatmap":
        return <ThreatMapView />;
      case "network3d":
        return <NetworkGraph3DView />;
      default:
        return <DashboardView />;
    }
  }, [view]);

  return (
    <div className="relative flex h-screen w-full overflow-hidden bg-[#05080e] text-slate-100">
      {isDesktop && <CipherSidebar />}

      <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-2.5 p-2.5 sm:p-3">
        <div className="soc-panel rounded-xl border border-white/10 bg-[#080d14]/85 backdrop-blur-xl">
          <CipherTopBar />
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/[0.08] bg-[#060a11]/80">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{
                opacity: 0,
                clipPath: VIEW_CLIPS[view] || "inset(0 100% 0 0)",
              }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
              exit={{
                opacity: 0,
                clipPath: VIEW_CLIPS[view] || "inset(0 100% 0 0)",
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-y-auto p-3 sm:p-4"
            >
              <Suspense fallback={<ViewLoader />}>{ActiveView}</Suspense>
            </motion.div>
          </AnimatePresence>
        </div>

        {!isDesktop && <MobileNav />}
      </div>
    </div>
  );
}
