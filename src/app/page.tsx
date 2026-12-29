"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/cipher/app-shell";
import { BootSequence } from "@/components/cipher/boot-sequence";

const INTRO_STORAGE_KEY = "cipher_v4_intro_seen";

export default function Page() {
  const [checked, setChecked] = useState(false);
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    try {
      const seen = window.localStorage.getItem(INTRO_STORAGE_KEY) === "1";
      setShowIntro(!seen);
    } catch {
      setShowIntro(true);
    } finally {
      setChecked(true);
    }
  }, []);

  const completeIntro = () => {
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);
  };

  if (!checked) {
    return <main className="min-h-screen bg-[#05080e]" />;
  }

  if (showIntro) {
    return (
      <main className="min-h-screen bg-[#05080e] text-slate-100">
        <BootSequence
          onComplete={completeIntro}
          onEnter={completeIntro}
          onFinish={completeIntro}
        />
      </main>
    );
  }

  return <AppShell />;
}
