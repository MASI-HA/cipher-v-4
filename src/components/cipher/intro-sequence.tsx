"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Radar, ShieldCheck, Sparkles, Terminal } from "lucide-react";

interface IntroSequenceProps {
  forceShow?: boolean;
  onComplete?: () => void;
  onSkip?: () => void;
}

const BOOT_STEPS = [
  "Mounting encrypted telemetry bus...",
  "Hydrating DNS, WHOIS & TLS adapters...",
  "Calibrating geo-threat & 3D topology layers...",
  "Verifying zero-trust session posture...",
];

export function IntroSequence({ onComplete, onSkip, forceShow: _forceShow }: IntroSequenceProps) {
  const [progress, setProgress] = useState(12);
  const [stepIndex, setStepIndex] = useState(0);

  const finish = useMemo(
    () => () => {
      if (onComplete) onComplete();
      else if (onSkip) onSkip();
    },
    [onComplete, onSkip],
  );

  useEffect(() => {
    const pTimer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : Math.min(100, prev + Math.ceil(Math.random() * 9))));
    }, 140);

    const sTimer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % BOOT_STEPS.length);
    }, 850);

    return () => {
      window.clearInterval(pTimer);
      window.clearInterval(sTimer);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") (onSkip ?? finish)();
      if (e.key === "Enter" && progress >= 60) finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish, onSkip, progress]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#040810] px-4 text-slate-100">
      {/* Ambient radial glow & subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(16,185,129,0.16),rgba(34,211,238,0.08)_38%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(148,163,184,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.14)_1px,transparent_1px)] [background-size:44px_44px]"
      />

      {/* Animated scan sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "-100%" }}
        animate={{ y: "220%" }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent"
      />

      {/* Main glass card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl rounded-2xl border border-emerald-400/20 bg-[#070d17]/90 p-6 shadow-[0_0_80px_rgba(16,185,129,0.14)] backdrop-blur-2xl sm:p-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-2xl border border-dashed border-emerald-400/50"
              />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/25 bg-emerald-500/10 font-mono text-lg font-bold text-emerald-300">
                Z
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-emerald-300/90">
                <Radar className="h-3.5 w-3.5 animate-pulse" />
                <span>CIPHER V4</span>
              </div>
              <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Cyber Intelligence Platform
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onSkip ?? finish}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
          >
            Skip
          </button>
        </div>

        {/* Progress bar */}
        <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#04070d]/90 p-4">
          <div className="flex items-center justify-between gap-3 font-mono text-xs">
            <span className="flex items-center gap-2 text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span className="truncate">{BOOT_STEPS[stepIndex]}</span>
            </span>
            <span className="font-semibold text-emerald-300 tabular-nums">{progress}%</span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={{ width: "12%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 shadow-[0_0_16px_rgba(52,211,153,0.65)]"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[10px] text-slate-400">
            <span className="inline-flex items-center gap-1 text-emerald-300/80">
              <ShieldCheck className="h-3 w-3" /> ZERO-TRUST READY
            </span>
            <span className="inline-flex items-center gap-1 text-cyan-300/80">
              <Cpu className="h-3 w-3" /> ADAPTERS ONLINE
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Sparkles className="h-3 w-3" /> OSINT · TELEMETRY · SECOPS
            </span>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-slate-500">
            Press ESC to skip · ENTER to launch
          </span>
          <button
            type="button"
            onClick={finish}
            className="group inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 font-mono text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            <span>Enter Command Center</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

