"use client";

import { Suspense, lazy, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCipherStore } from "@/lib/cipher-store";
import { CipherSidebar } from "./sidebar";
import { IntroSequence } from "@/components/cipher/intro-sequence";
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
  const store = useCipherStore() as {
    view: string;
    setView?: (nextView: string) => void;
    threatsCount?: number;
  };
  const { view, setView, threatsCount } = store;

  const [introDone, setIntroDone] = useState(false);
  const [introSession, setIntroSession] = useState(0);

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

  const replayIntro = () => {
    setIntroDone(false);
    setIntroSession((n) => n + 1);
  };

  return (
    <div className="relative flex h-screen w-full overflow-hidden bg-[#05080e] text-slate-100">
      <AnimatePresence>
        {!introDone && (
          <motion.div
            key={`intro-${introSession}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50"
          >
            <IntroSequence
              forceShow={introSession > 0}
              onComplete={() => setIntroDone(true)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <CipherSidebar />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-2.5 p-2.5 pb-20 sm:p-3 md:pb-3">
        <div className="soc-panel flex items-center gap-2 rounded-xl border border-white/10 bg-[#080d14]/85 pr-2 backdrop-blur-xl">
          <div className="min-w-0 flex-1">
            <CipherTopBar />
          </div>
          <button
            type="button"
            onClick={replayIntro}
            title="Replay boot intro"
            className="shrink-0 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-[11px] text-emerald-200 transition hover:bg-emerald-500/20"
          >
            Intro
          </button>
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

        <MobileNav
          view={view as never}
          setView={(setView ?? (() => {})) as never}
          threatsCount={threatsCount ?? 0}
        />
      </div>
    </div>
  );
}
