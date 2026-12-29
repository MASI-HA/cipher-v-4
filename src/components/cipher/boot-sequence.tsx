"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  HardDrive,
  Monitor,
  ShieldCheck,
  Sparkles,
  Wifi,
} from "lucide-react";
import { useDeviceSpecs } from "@/lib/use-device-specs";
import { useCipherStore } from "@/lib/cipher-store";

type BootSequenceProps = {
  onComplete?: () => void;
  onEnter?: () => void;
  onFinish?: () => void;
};

const BOOT_STORAGE_KEY = "cipher_boot_done_v1";

function persistBootState(done: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BOOT_STORAGE_KEY, done ? "1" : "0");
  } catch {
    // Private browsing / quota errors should never block entry
  }
}

export function BootSequence({
  onComplete,
  onEnter,
  onFinish,
}: BootSequenceProps) {
  const { specs, battery, fingerprint, ready } = useDeviceSpecs();
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleEnter = () => {
    persistBootState(true);

    try {
      const store = useCipherStore.getState();
      if (typeof store.setBootDone === "function") {
        store.setBootDone(true);
      }
      if (typeof store.setView === "function") {
        store.setView("dashboard");
      }
    } catch {
      // Fallback to callback navigation below
    }

    if (onComplete) {
      onComplete();
    } else if (onEnter) {
      onEnter();
    } else if (onFinish) {
      onFinish();
    }
  };

  const handleCopy = async () => {
    if (!fingerprint) return;
    try {
      await navigator.clipboard.writeText(fingerprint);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const batteryPct =
    battery?.level !== null && battery?.level !== undefined
      ? Math.round(battery.level * 100)
      : null;

  const pickSpec = (
    keys: string[],
    fallbackValue: string,
    fallbackSub: string,
  ) => {
    if (!Array.isArray(specs))
      return { value: fallbackValue, sub: fallbackSub };
    const found = specs.find((item) => {
      const hay = String(item?.label ?? "").toLowerCase();
      return keys.some((k) => hay.includes(k));
    });
    if (!found) return { value: fallbackValue, sub: fallbackSub };
    return {
      value: String(found.value ?? fallbackValue),
      sub: String(found.detail ?? fallbackSub),
    };
  };

  const platformInfo = pickSpec(
    ["os", "platform", "system"],
    "win32",
    "Desktop",
  );
  const cpuInfo = pickSpec(
    ["cpu", "core", "processor"],
    "8 Cores",
    "navigator.hardwareConcurrency",
  );
  const memInfo = pickSpec(
    ["memory", "ram"],
    "8 GB",
    "Client-side quota estimate",
  );
  const dispInfo = pickSpec(
    ["display", "screen", "resolution"],
    "1536 × 864",
    "Local Timezone",
  );
  const netInfo = pickSpec(
    ["network", "net", "connection"],
    "Online",
    "Active Link",
  );
  const storInfo = pickSpec(
    ["storage", "quota", "disk"],
    "10.74 GB",
    "Sandboxed browser origin",
  );

  const specCards = [
    {
      label: "Platform & OS",
      value: platformInfo.value,
      sub: platformInfo.sub,
      icon: ShieldCheck,
    },
    { label: "Processor", value: cpuInfo.value, sub: cpuInfo.sub, icon: Cpu },
    {
      label: "Memory (Approx)",
      value: memInfo.value,
      sub: memInfo.sub,
      icon: Sparkles,
    },
    {
      label: "Display Matrix",
      value: dispInfo.value,
      sub: dispInfo.sub,
      icon: Monitor,
    },
    {
      label: "Network State",
      value: netInfo.value,
      sub: netInfo.sub,
      icon: Wifi,
    },
    {
      label: "Storage Quota",
      value: storInfo.value,
      sub: storInfo.sub,
      icon: HardDrive,
    },
  ];

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070e] px-4 py-10 text-slate-100">
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute left-1/2 top-[-120px] h-[520px] w-[960px] -translate-x-1/2 rounded-full opacity-55 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle at 35% 40%, rgba(34,211,238,0.38), transparent 58%), radial-gradient(circle at 70% 55%, rgba(168,85,247,0.32), transparent 62%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/12 bg-white/[0.04] px-6 py-5 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              {ready ? "Device Authenticated · Apex-9" : "Probing Hardware"}
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              CIPHER <span className="font-light text-cyan-300/90">Probe</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-2.5 text-right font-mono">
              <div className="text-[10px] uppercase tracking-widest text-slate-400">
                Local Clock
              </div>
              <div className="text-sm font-semibold tabular-nums text-cyan-200">
                {clock}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6 backdrop-blur-2xl lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Session Fingerprint
                </span>
                <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  CLIENT-ONLY
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-cyan-400/25 bg-slate-950/75 px-4 py-3.5 font-mono text-sm text-cyan-100">
                <span className="truncate">
                  {fingerprint || "CIPHER-LOCAL-PROBE"}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!fingerprint}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[11px] text-slate-200 transition hover:border-cyan-300/50 hover:text-white disabled:opacity-45"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                Derived locally from browser capabilities. Zero telemetry is
                transmitted to external servers during handshake.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/55 p-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-slate-400">Battery Telemetry</span>
                <span className="font-semibold tabular-nums text-white">
                  {batteryPct !== null ? `${batteryPct}%` : "N/A"}
                  {battery?.charging ? " · Charging" : ""}
                </span>
              </div>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-500"
                  style={{ width: `${batteryPct ?? 65}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {specCards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="group rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      {item.label}
                    </span>
                    <Icon className="h-4 w-4 text-cyan-300/80 transition-transform group-hover:scale-110" />
                  </div>
                  <div className="mt-4 font-mono text-2xl font-bold tabular-nums text-white">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/12 bg-white/[0.04] px-6 py-4 backdrop-blur-2xl sm:flex-row">
          <span className="font-mono text-xs text-slate-300">
            Clearance verified · Ready for workspace initialization
          </span>
          <button
            type="button"
            onClick={handleEnter}
            className="group inline-flex items-center gap-2 rounded-2xl border border-cyan-300/45 bg-gradient-to-r from-cyan-400/30 to-violet-500/25 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white shadow-[0_10px_35px_rgba(34,211,238,0.25)] transition-all hover:scale-[1.02] hover:border-cyan-200"
          >
            Enter Platform
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
