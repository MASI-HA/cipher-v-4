"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  MemoryStick,
  HardDrive,
  Monitor,
  Gpu,
  Wifi,
  Clock,
  Compass,
  Fingerprint,
  Battery,
  BatteryCharging,
  Server,
  Copy,
  Check,
} from "lucide-react";
import { useDeviceSpecs } from "@/lib/use-device-specs";

/**
 * Live operator dashboard — shows the user's REAL device specs in a
 * compact, animated grid. This is the centerpiece of the landing hero.
 */
export function DeviceDashboard({ compact = false }: { compact?: boolean }) {
  const { specs, battery, fingerprint, ready } = useDeviceSpecs();
  const probeLabel = compact ? 'PROBE' : 'CLIENT-ONLY / PROBE';
  const [batteryTick, setBatteryTick] = useState(0);
  const [copied, setCopied] = useState(false);
  const [liveTime, setLiveTime] = useState("");

  // re-render every few seconds in case battery updates (battery API events)
  useEffect(() => {
    const i = setInterval(() => setBatteryTick((t) => t + 1), 8000);
    return () => clearInterval(i);
  }, []);

  // Live clock — updates every second for that "alive" feel
  useEffect(() => {
    const update = () => {
      const d = new Date();
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
      setLiveTime(
        d.toLocaleTimeString("en-US", { hour12: false, timeZone: tz }) +
          " · " +
          tz.split("/").pop()?.replace(/_/g, " ")
      );
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  const handleCopy = async () => {
    if (!fingerprint) return;
    try {
      await navigator.clipboard.writeText(fingerprint);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback: select text
    }
  };

  const find = (k: string) => specs.find((s) => s.key === k);

  // Primary tiles — the most exciting specs
  const tiles: Array<{
    key: string;
    label: string;
    icon: typeof Cpu;
    color: string;
    getValue: () => string;
    getDetail?: () => string;
  }> = [
    {
      key: "os",
      label: "OPERATING SYSTEM",
      icon: Server,
      color: "#22D3EE",
      getValue: () => find("os")?.value || "Detecting…",
      getDetail: () => find("device")?.value || "",
    },
    {
      key: "cpu",
      label: "PROCESSOR CORES",
      icon: Cpu,
      color: "#A78BFA",
      getValue: () => find("cores")?.value || "—",
      getDetail: () => find("arch")?.value || "",
    },
    {
      key: "ram",
      label: "MEMORY (RAM)",
      icon: MemoryStick,
      color: "#E879F9",
      getValue: () => find("ram")?.value || "Restricted",
    },
    {
      key: "gpu",
      label: "GRAPHICS (GPU)",
      icon: Gpu,
      color: "#FBBF24",
      getValue: () => {
        const v = find("gpu")?.value;
        if (!v) return "Detecting…";
        return v.length > 24 ? v.slice(0, 22) + "…" : v;
      },
      getDetail: () => find("gpu")?.detail || "",
    },
    {
      key: "screen",
      label: "DISPLAY",
      icon: Monitor,
      color: "#34D399",
      getValue: () => find("screen")?.value || "—",
      getDetail: () => {
        const dpr = find("dpr")?.value;
        const color = find("color")?.value;
        return [dpr, color].filter(Boolean).join(" · ");
      },
    },
    {
      key: "net",
      label: "NETWORK",
      icon: Wifi,
      color: "#FB7185",
      getValue: () => {
        const v = find("net")?.value;
        if (!v) return "Detecting…";
        return v.length > 22 ? v.slice(0, 20) + "…" : v;
      },
      getDetail: () => find("net")?.detail || "",
    },
    {
      key: "tz",
      label: "TIMEZONE",
      icon: Clock,
      color: "#67E8F9",
      getValue: () => find("tz")?.value || "—",
      getDetail: () => find("tz")?.detail || "",
    },
    {
      key: "browser",
      label: "BROWSER",
      icon: Compass,
      color: "#F472B6",
      getValue: () => find("browser")?.value || "—",
      getDetail: () => find("lang")?.value || "",
    },
  ];

  return (
    <div className="relative w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-400/20 bg-slate-950/55 px-3.5 py-2 backdrop-blur-md"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" /><span className="font-mono text-[10px] uppercase tracking-widest text-cyan-200">{probeLabel}</span></div><span className="font-mono text-[10px] text-slate-400">{ready ? "LOCAL TELEMETRY READY" : "PROBING..."}</span></div>
      {/* Fingerprint banner — clickable to copy */}
      <motion.button
        type="button"
        onClick={handleCopy}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
        title="Click to copy your fingerprint"
        className="group mb-3 flex w-full items-center justify-between rounded-lg border border-[var(--cipher-cyan)]/25 bg-gradient-to-r from-[var(--cipher-cyan)]/8 to-transparent px-3 py-2 text-left transition-colors hover:border-[var(--cipher-cyan)]/50"
      >
        <div className="flex items-center gap-2">
          <Fingerprint className="h-3.5 w-3.5 text-[var(--cipher-cyan)]" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]">
            Your Device Fingerprint
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-bold text-[var(--cipher-cyan)] sm:text-xs">
            {fingerprint || "CIPHER-PROBE…"}
          </span>
          <motion.div
            initial={false}
            animate={{ scale: copied ? [1, 1.2, 1] : 1 }}
            className="flex h-5 w-5 items-center justify-center rounded border border-[var(--cipher-cyan)]/30 bg-black/30 text-[var(--cipher-cyan)] transition-colors group-hover:bg-[var(--cipher-cyan)]/10"
          >
            {copied ? (
              <Check className="h-3 w-3 text-emerald-400" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </motion.div>
        </div>
      </motion.button>

      {/* Live time strip */}
      <div className="mb-3 flex items-center justify-between rounded-lg border border-[var(--cipher-border)] bg-black/30 px-3 py-1.5">
        <div className="flex items-center gap-2">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-[var(--cipher-cyan)]"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]">
            local clock
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-white">
          {liveTime || "loading…"}
        </span>
      </div>

      {/* Grid of live tiles */}
      <div className={compact ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 gap-2.5 md:grid-cols-4"}>
        {tiles.map((tile, i) => {
          const Icon = tile.icon;
          return (
            <motion.div
              key={tile.key}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                delay: 0.15 + i * 0.06,
                type: "spring",
                stiffness: 200,
                damping: 18,
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              className="group relative overflow-hidden rounded-lg border border-[var(--cipher-border)] bg-black/40 p-2.5 backdrop-blur-md transition-colors hover:border-[var(--cipher-cyan)]/30"
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${tile.color}15, transparent 70%)`,
                }}
              />

              <div className="relative flex items-center gap-1.5">
                <div
                  className="flex h-5 w-5 items-center justify-center rounded"
                  style={{ background: `${tile.color}15`, border: `1px solid ${tile.color}30` }}
                >
                  <Icon className="h-3 w-3" style={{ color: tile.color }} />
                </div>
                <span
                  className="font-mono text-[7px] uppercase tracking-widest sm:text-[8px]"
                  style={{ color: tile.color }}
                >
                  {tile.label}
                </span>
              </div>

              <div className="relative mt-1.5 truncate font-mono text-[11px] font-semibold text-white sm:text-xs">
                {tile.getValue()}
              </div>
              {tile.getDetail && (
                <div className="relative mt-0.5 truncate font-mono text-[8px] text-[var(--cipher-muted)]">
                  {tile.getDetail()}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Battery + storage row (mobile-friendly) */}
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        {/* Battery */}
        <div className="flex items-center gap-2 rounded-lg border border-[var(--cipher-border)] bg-black/30 px-3 py-2">
          {battery.charging ? (
            <BatteryCharging className="h-4 w-4 text-emerald-400" />
          ) : (
            <Battery
              className="h-4 w-4"
              style={{ color: battery.level !== null && battery.level < 0.2 ? "#FB7185" : "#22D3EE" }}
            />
          )}
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]">
            Battery
          </span>
          <span className="ml-auto font-mono text-xs font-bold text-white">
            <span className="tabular-nums">{battery.level !== null ? `${Math.round(battery.level * 100)}%` : "n/a"}</span>
          </span>
        </div>

        {/* Storage */}
        <div className="flex items-center gap-2 rounded-lg border border-[var(--cipher-border)] bg-black/30 px-3 py-2">
          <HardDrive className="h-4 w-4 text-[var(--cipher-violet)]" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]">
            Storage
          </span>
          <span className="ml-auto truncate font-mono text-xs font-bold text-white">
            {find("storage")?.value || "n/a"}
          </span>
        </div>
      </div>

      {/* Live signal — pulses to show it's real-time */}
      <div className="mt-2.5 flex items-center justify-center gap-2 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]">
        <span className="relative flex h-1.5 w-1.5">
          <motion.span
            className="absolute inset-0 rounded-full bg-emerald-400"
            animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        <span>live · probed from your browser · nothing sent to servers</span>
      </div>
    </div>
  );
}
