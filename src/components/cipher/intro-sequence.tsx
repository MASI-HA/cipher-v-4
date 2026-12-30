"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface IntroSequenceProps {
  onComplete: () => void;
  forceShow?: boolean;
}

const BOOT_STEPS = [
  "Mounting glassmorphic SOC shell...",
  "Syncing telemetry & tool adapters...",
  "Verifying zero-leak client bundle...",
  "Command Center ready.",
];

export function IntroSequence({
  onComplete,
  forceShow = false,
}: IntroSequenceProps) {
  const [visible, setVisible] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(12);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [exiting, setExiting] = useState<boolean>(false);

  const finishedRef = useRef<boolean>(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      setVisible(false);
      onCompleteRef.current();
    }, 340);
  }, []);

  useEffect(() => {
    if (
      !forceShow &&
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      const reducedTimer = window.setTimeout(() => {
        setVisible(false);
        onCompleteRef.current();
      }, 0);
      return () => window.clearTimeout(reducedTimer);
    }

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : Math.min(100, prev + 7)));
    }, 95);

    const stepTimer = window.setInterval(() => {
      setStepIndex((prev) => (prev < BOOT_STEPS.length - 1 ? prev + 1 : prev));
    }, 440);

    const doneTimer = window.setTimeout(() => {
      finishIntro();
    }, 1850);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(stepTimer);
      window.clearTimeout(doneTimer);
    };
  }, [finishIntro, forceShow]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CIPHER intro sequence"
      className={[
        "fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#04080e]/95 px-4 backdrop-blur-2xl transition-all duration-300",
        "pt-[var(--cipher-safe-top)] pb-[var(--cipher-safe-bottom)]",
        exiting ? "pointer-events-none scale-[1.02] opacity-0" : "opacity-100",
      ].join(" ")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(16,185,129,0.22), transparent 55%), linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 36px 36px, 36px 36px",
        }}
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-emerald-400/25 bg-[#070d16]/90 p-6 text-slate-100 shadow-[0_0_60px_rgba(16,185,129,0.14)] sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10">
              <img
                src="/icon"
                alt="CIPHER"
                className="h-8 w-8 rounded-lg object-cover"
              />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 ring-2 ring-[#070d16]" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-300/90">
                CIPHER v4
              </div>
              <h1 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                Cyber Intelligence Platform
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={finishIntro}
            className="min-h-[38px] rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
          >
            Skip
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#04080f]/90 p-4 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-2 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {BOOT_STEPS[stepIndex]}
            </span>
            <span className="tabular-nums text-slate-200">{progress}%</span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <span className="font-mono">OSINT · Telemetry · SecOps</span>
          <button
            type="button"
            onClick={finishIntro}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 font-medium text-emerald-200 transition hover:bg-emerald-500/25"
          >
            Enter Command Center
          </button>
        </div>
      </div>
    </div>
  );
}
