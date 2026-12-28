"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Cpu,
  HardDrive,
  Network,
  Lock,
  Database,
  Server,
  Activity,
  Fingerprint,
  Terminal,
  CheckCircle2,
  ChevronRight,
  Monitor,
  MemoryStick,
  Wifi,
  Globe,
  Clock,
  Compass,
  Gpu,
  Box,
  Smartphone,
  Hand,
  Grid3x3,
  Palette,
  Languages,
  Cookie,
  Hash,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { useDeviceSpecs, DeviceSpec } from "@/lib/use-device-specs";

/* icon map — keyed by the string names from use-device-specs */
const ICON_MAP: Record<string, typeof Cpu> = {
  Monitor,
  Smartphone,
  Cpu,
  Fingerprint,
  MemoryStick,
  HardDrive,
  Hand,
  Grid3x3,
  Palette,
  Gpu,
  Box,
  Wifi,
  Globe,
  Compass,
  Languages,
  Clock,
  Cookie,
  Hash,
  Network,
  Server,
  Database,
  Activity,
};

const CATEGORY_META: Record<
  DeviceSpec["category"],
  { color: string; icon: typeof Cpu; label: string }
> = {
  SYSTEM: { color: "#22D3EE", icon: Monitor, label: "SYSTEM PROFILE" },
  HARDWARE: { color: "#A78BFA", icon: Cpu, label: "HARDWARE PROBE" },
  DISPLAY: { color: "#E879F9", icon: Grid3x3, label: "DISPLAY MATRIX" },
  GRAPHICS: { color: "#FBBF24", icon: Gpu, label: "GRAPHICS PIPELINE" },
  NETWORK: { color: "#34D399", icon: Wifi, label: "NETWORK TOPOLOGY" },
  BROWSER: { color: "#FB7185", icon: Compass, label: "BROWSER ENV" },
  SESSION: { color: "#67E8F9", icon: Hash, label: "SESSION AUTH" },
};

const STATUS_COLOR: Record<DeviceSpec["status"], string> = {
  ok: "#34D399",
  info: "#22D3EE",
  warn: "#FBBF24",
};

const STATUS_LABEL: Record<DeviceSpec["status"], string> = {
  ok: "OK",
  info: "INFO",
  warn: "WARN",
};

export function BootSequence() {
  const setBootDone = useCipherStore((s) => s.setBootDone);
  const { specs, battery, fingerprint, ready } = useDeviceSpecs();

  const [visibleCount, setVisibleCount] = useState(0);
  const [phase, setPhase] = useState<"probe" | "ready" | "fade">("probe");
  const [bootClock, setBootClock] = useState("00:00:00");
  const startTimeRef = useRef<number | null>(null);

  // boot elapsed clock
  useEffect(() => {
    if (startTimeRef.current === null) startTimeRef.current = Date.now();
    const i = setInterval(() => {
      const base = startTimeRef.current ?? Date.now();
      startTimeRef.current = base;
      const elapsed = Math.floor((Date.now() - base) / 1000);
      const h = String(Math.floor(elapsed / 3600)).padStart(2, "0");
      const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
      const s = String(elapsed % 60).padStart(2, "0");
      setBootClock(`${h}:${m}:${s}`);
    }, 500);
    return () => clearInterval(i);
  }, []);

  // Reveal specs one at a time — slower so the user can actually read them
  // When all specs are revealed, we stop at "ready" phase and WAIT for the
  // user to click the ENTER button (handleEnter).
  useEffect(() => {
    if (!ready || specs.length === 0) return;
    let i = 0;
    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      if (i >= specs.length) {
        // All specs revealed — show the ENTER button. Do NOT auto-advance.
        setTimeout(() => {
          if (!cancelled) setPhase("ready");
        }, 400);
        return;
      }
      setVisibleCount(i + 1);
      i++;
      // ~280ms per spec — readable, not too slow
      setTimeout(tick, 240 + Math.random() * 80);
    };
    const start = setTimeout(tick, 400);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, [ready, specs.length]); // removed setBootDone from deps — we call it on click now

  // User clicked ENTER → fade out → set bootDone → routing in page.tsx takes over
  const handleEnter = () => {
    setPhase("fade");
    setTimeout(() => setBootDone(true), 700);
  };

  // Allow keyboard: Enter or Space triggers handleEnter when ready
  useEffect(() => {
    if (phase !== "ready") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  const progress = specs.length ? (visibleCount / specs.length) * 100 : 0;
  const visible = specs.slice(0, visibleCount);

  // group visible by category, in spec order
  const grouped = visible.reduce<Record<string, DeviceSpec[]>>((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});
  const groupOrder: DeviceSpec["category"][] = [
    "SYSTEM",
    "HARDWARE",
    "DISPLAY",
    "GRAPHICS",
    "NETWORK",
    "BROWSER",
    "SESSION",
  ];

  return (
    <AnimatePresence>
      {phase !== "fade" && (
        <motion.div
          exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[var(--cipher-bg)]"
        >
          {/* Ambient layers (cheap, GPU-friendly) */}
          <div className="aurora-bg-static pointer-events-none absolute inset-0 z-0" />
          <div className="cyber-grid pointer-events-none absolute inset-0 z-0 opacity-25" />
          <div className="crt-scanlines pointer-events-none absolute inset-0 z-10" />

          {/* Two soft orbs — much lighter than v3 */}
          <div
            className="pointer-events-none absolute -top-32 -right-32 z-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
            style={{ background: "radial-gradient(circle, #22D3EE, transparent 70%)" }}
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-32 z-0 h-[360px] w-[360px] rounded-full opacity-15 blur-[120px]"
            style={{ background: "radial-gradient(circle, #A78BFA, transparent 70%)" }}
          />

          <div className="relative z-20 w-full max-w-6xl px-4 py-5 md:px-8 md:py-6">
            {/* ═══ TOP: CIPHER branding ═══ */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex flex-col items-center md:mb-6"
            >
              <div className="mb-3 flex items-center gap-3 md:gap-4">
                <motion.div
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 18 }}
                  className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--cipher-cyan)]/40 bg-[var(--cipher-cyan)]/10 md:h-14 md:w-14"
                  style={{ boxShadow: "0 0 32px -8px rgba(34,211,238,0.6)" }}
                >
                  <Shield className="h-6 w-6 text-[var(--cipher-cyan)] md:h-7 md:w-7" />
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-xl border border-[var(--cipher-cyan)]"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <h1
                    className="text-3xl font-bold leading-none tracking-tighter md:text-5xl"
                    style={{ textShadow: "0 0 40px rgba(34,211,238,0.4)" }}
                  >
                    <span className="gradient-aurora-static">CIPHER</span>
                  </h1>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.4em] text-[var(--cipher-muted)] md:text-[10px]">
                    Cyber Intelligence Platform
                  </span>
                </div>
              </div>

              {/* System info bar — now shows REAL fingerprint */}
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)] md:text-[10px]">
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-[var(--cipher-cyan)]" />
                  v3.5.0-apex
                </span>
                <span className="text-white/10">·</span>
                <span>
                  uid <span className="text-[var(--cipher-cyan)]">{fingerprint || "CIPHER-PROBING…"}</span>
                </span>
                <span className="text-white/10">·</span>
                <span className="flex items-center gap-1.5">
                  <Lock className="h-2.5 w-2.5 text-[var(--cipher-rose)]" />
                  clearance: <span className="text-[var(--cipher-rose)]">APEX-9</span>
                </span>
                <span className="text-white/10">·</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="status-pulse h-1 w-1 rounded-full bg-emerald-400" />
                  SOC2 TYPE II
                </span>
                <span className="text-white/10">·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-2.5 w-2.5" />
                  T+{bootClock}
                </span>
              </div>
            </motion.div>

            {/* ═══ MIDDLE: Boot log + side panel ═══ */}
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 md:gap-4">
              {/* Boot log (2/3) */}
              <div className="lg:col-span-2">
                <div className="relative overflow-hidden rounded-xl border border-[var(--cipher-cyan)]/20 bg-black/60 backdrop-blur-md">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-[var(--cipher-cyan)]/15 bg-gradient-to-r from-[var(--cipher-cyan)]/5 to-transparent px-4 py-2">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-[var(--cipher-cyan)]" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                        device probe · tty0
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--cipher-muted)]">
                      {visibleCount}/{specs.length || "—"}
                    </span>
                  </div>

                  {/* Body — grouped by category */}
                  <div className="h-[300px] overflow-y-auto scroll-cipher p-3 font-mono text-[10px] leading-relaxed md:text-[11px] md:h-[340px]">
                    {!ready && (
                      <div className="flex items-center gap-2 py-2 text-[var(--cipher-cyan)]">
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.7, repeat: Infinity }}
                        >
                          ▋
                        </motion.span>
                        <span className="text-[var(--cipher-muted)]">
                          probing client environment…
                        </span>
                      </div>
                    )}
                    {groupOrder.map((cat) => {
                      const steps = grouped[cat];
                      if (!steps || steps.length === 0) return null;
                      const meta = CATEGORY_META[cat];
                      const Icon = meta.icon;
                      return (
                        <div key={cat} className="mb-3">
                          <div
                            className="mb-1 flex items-center gap-1.5 border-b pb-0.5 text-[9px] uppercase tracking-widest"
                            style={{ color: meta.color, borderColor: `${meta.color}30` }}
                          >
                            <Icon className="h-3 w-3" />
                            <span>{meta.label}</span>
                          </div>
                          {steps.map((step, i) => {
                            const SIcon = ICON_MAP[step.icon] || Cpu;
                            return (
                              <motion.div
                                key={`${cat}-${step.key}-${i}`}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.18 }}
                                className="flex items-center gap-2 py-[3px]"
                              >
                                <SIcon
                                  className="h-3 w-3 shrink-0"
                                  style={{ color: STATUS_COLOR[step.status] }}
                                />
                                <span className="w-24 shrink-0 text-white md:w-28">
                                  {step.label}
                                </span>
                                <span className="truncate text-[var(--cipher-text)]/90">
                                  {step.value}
                                </span>
                                {step.detail && (
                                  <span className="hidden truncate text-[var(--cipher-muted)] md:inline">
                                    · {step.detail}
                                  </span>
                                )}
                                <span
                                  className="ml-auto shrink-0 text-[8px] uppercase"
                                  style={{ color: STATUS_COLOR[step.status] }}
                                >
                                  {STATUS_LABEL[step.status]}
                                </span>
                              </motion.div>
                            );
                          })}
                        </div>
                      );
                    })}
                    {ready && visibleCount < specs.length && (
                      <div className="flex items-center gap-2 py-0.5 text-[var(--cipher-cyan)]">
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.7, repeat: Infinity }}
                        >
                          ▋
                        </motion.span>
                        <span className="text-[var(--cipher-muted)]">resolving…</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Side panel — live system summary */}
              <div className="hidden lg:block">
                <div className="relative h-full overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-black/40 p-4 backdrop-blur-md">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                    <Activity className="h-3 w-3 text-[var(--cipher-cyan)]" />
                    Live Operator Profile
                  </div>

                  {/* Big fingerprint display */}
                  <div className="mb-4 rounded-lg border border-[var(--cipher-cyan)]/20 bg-[var(--cipher-cyan)]/5 p-3">
                    <div className="mb-1 font-mono text-[8px] uppercase tracking-widest text-[var(--cipher-muted)]">
                      Session Fingerprint
                    </div>
                    <div className="font-mono text-sm font-bold text-[var(--cipher-cyan)] break-all">
                      {fingerprint || "·   ·   ·   ·"}
                    </div>
                  </div>

                  {/* Quick stats grid */}
                  <div className="mb-3 grid grid-cols-2 gap-2">
                    {[
                      {
                        label: "CPU",
                        value: specs.find((s) => s.key === "cores")?.value || "—",
                        icon: Cpu,
                        color: "#A78BFA",
                      },
                      {
                        label: "RAM",
                        value: specs.find((s) => s.key === "ram")?.value || "—",
                        icon: MemoryStick,
                        color: "#22D3EE",
                      },
                      {
                        label: "GPU",
                        value: specs.find((s) => s.key === "gpu")?.value?.split(" ")[0] || "—",
                        icon: Gpu,
                        color: "#FBBF24",
                      },
                      {
                        label: "NET",
                        value: specs.find((s) => s.key === "net")?.value?.split("·")[0] || "—",
                        icon: Wifi,
                        color: "#34D399",
                      },
                    ].map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div
                          key={stat.label}
                          className="rounded border border-[var(--cipher-border)] bg-black/30 p-2"
                        >
                          <div
                            className="mb-1 flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider"
                            style={{ color: stat.color }}
                          >
                            <Icon className="h-2.5 w-2.5" />
                            {stat.label}
                          </div>
                          <div className="truncate font-mono text-[10px] text-white">
                            {stat.value}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Battery + screen */}
                  <div className="space-y-1.5">
                    {battery.level !== null && (
                      <div className="flex items-center gap-2 rounded border border-[var(--cipher-border)] bg-black/30 px-2 py-1.5">
                        <Activity
                          className="h-3 w-3"
                          style={{ color: battery.charging ? "#34D399" : "#22D3EE" }}
                        />
                        <span className="font-mono text-[9px] uppercase tracking-wider text-white">
                          Battery
                        </span>
                        <span className="ml-auto font-mono text-[9px] text-[var(--cipher-muted)]">
                          {Math.round(battery.level * 100)}%{" "}
                          {battery.charging ? "⚡" : ""}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 rounded border border-[var(--cipher-border)] bg-black/30 px-2 py-1.5">
                      <Monitor className="h-3 w-3 text-[var(--cipher-fuchsia)]" />
                      <span className="font-mono text-[9px] uppercase tracking-wider text-white">
                        Display
                      </span>
                      <span className="ml-auto font-mono text-[9px] text-[var(--cipher-muted)]">
                        {specs.find((s) => s.key === "screen")?.value || "—"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 rounded border border-[var(--cipher-border)] bg-black/30 px-2 py-1.5">
                      <Clock className="h-3 w-3 text-[var(--cipher-rose)]" />
                      <span className="font-mono text-[9px] uppercase tracking-wider text-white">
                        Zone
                      </span>
                      <span className="ml-auto font-mono text-[9px] text-[var(--cipher-muted)]">
                        {specs.find((s) => s.key === "tz")?.value || "—"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══ BOTTOM: Progress ═══ */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 md:mt-5"
            >
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                <div className="flex items-center gap-2 text-[var(--cipher-muted)]">
                  {phase === "ready" ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">CLIENT VERIFIED · SYSTEM READY</span>
                    </>
                  ) : (
                    <>
                      <motion.span
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="h-2 w-2 rounded-full bg-[var(--cipher-cyan)]"
                      />
                      <span className="text-[var(--cipher-cyan)]">
                        FINGERPRINTING · {Math.round(progress)}%
                      </span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-3 text-[var(--cipher-muted)]">
                  <span className="hidden sm:inline">
                    PROBE · {visibleCount}/{specs.length || "—"}
                  </span>
                  <span className="hidden sm:inline">·</span>
                  <span className="flex items-center gap-1">
                    <Cpu className="h-3 w-3" /> live
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative h-1.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #22D3EE, #A78BFA, #E879F9)",
                    boxShadow: "0 0 12px rgba(34,211,238,0.6)",
                  }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                    backgroundSize: "200% 100%",
                  }}
                  animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Ready prompt — clickable ENTER button (user must click to proceed) */}
              <AnimatePresence>
                {phase === "ready" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="mt-5 flex flex-col items-center gap-2"
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>device authenticated · clearance verified</span>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleEnter}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-7 py-3 font-mono text-xs uppercase tracking-widest text-black md:text-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, #22D3EE 0%, #A78BFA 50%, #E879F9 100%)",
                        boxShadow:
                          "0 8px 32px -8px rgba(34,211,238,0.6), 0 0 0 1px rgba(255,255,255,0.1) inset",
                      }}
                    >
                      {/* Shimmer sweep */}
                      <span
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                        aria-hidden
                      />
                      <Shield className="h-4 w-4" />
                      <span>Enter Platform</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                    <div className="font-mono text-[8px] uppercase tracking-widest text-[var(--cipher-muted)]">
                      press enter or click to continue
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
