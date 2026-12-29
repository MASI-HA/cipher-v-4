"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import { AppShell } from "@/components/cipher/app-shell";
import { BootSequence } from "@/components/cipher/boot-sequence";

const INTRO_STORAGE_KEY = "cipher_intro_seen_v1";
const INTRO_EVENT = "cipher:intro-change";

function subscribeIntro(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(INTRO_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(INTRO_EVENT, handler);
  };
}

function getIntroSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(INTRO_STORAGE_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function HomePage() {
  const showIntro = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    () => false,
  );

  const completeIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new Event(INTRO_EVENT));
    }
  }, []);

  if (showIntro) {
    return (
      <BootSequence
        onComplete={completeIntro}
        onEnter={completeIntro}
        onFinish={completeIntro}
      />
    );
  }

  return <AppShell />;
}
