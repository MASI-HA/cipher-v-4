"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useCipherStore } from "@/lib/cipher-store";
import { BootSequence } from "@/components/cipher/boot-sequence";
import { AppShell } from "@/components/cipher/app-shell";
import { LandingView } from "@/components/cipher/landing-view";

export default function Home() {
  const { view, bootDone } = useCipherStore();

  // Boot → Landing transition happens automatically via BootSequence
  useEffect(() => {
    if (bootDone && view === "boot") {
      useCipherStore.getState().setView("landing");
    }
  }, [bootDone, view]);

  // Boot screen — fixed overlay, no scroll
  if (view === "boot") {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[var(--cipher-bg)] text-[var(--cipher-text)]">
        <AnimatePresence>
          <BootSequence key="boot" />
        </AnimatePresence>
      </main>
    );
  }

  // Landing — body handles scroll (overflow-x hidden in globals.css)
  if (view === "landing" && bootDone) {
    return (
      <main className="bg-[var(--cipher-bg)] text-[var(--cipher-text)]">
        <LandingView />
      </main>
    );
  }

  // App shell — full height, no body scroll (shell manages its own scroll)
  return (
    <main className="relative h-screen overflow-hidden bg-[var(--cipher-bg)] text-[var(--cipher-text)]">
      <AppShell />
    </main>
  );
}
