"use client";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import {
  Shield,
  Activity,
  Lock,
  Zap,
  Cpu,
  Eye,
  Crosshair,
  ArrowRight,
  Globe,
  Sparkles,
  ChevronDown,
  Radar,
  GitBranch,
  FileText,
  CheckCircle2,
  Network,
  Database,
  Target,
  Fingerprint,
  Scan,
  Layers,
  Radio,
  Terminal,
  Cpu as CpuIcon,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { useClock } from "@/lib/cipher-hooks";
import { GlitchText } from "./glitch-text";
import { WorldMapSilhouette } from "./world-map-silhouette";
import { DeviceDashboard } from "./device-dashboard";

/* ════════════════════════════════════════════════════════════════
   CIPHER v3.5.4 — Landing (redesigned)
   • Hero: clean headline + live device dashboard + world map bg
   • Scroll-driven sections with parallax + stagger
   • Real topojson world map (kept as-is per user request)
   • Fully responsive: mobile-first, tablet, desktop, ultrawide
   ════════════════════════════════════════════════════════════════ */

export function LandingView() {
  const enterApp = useCipherStore((s) => s.enterApp);
  const time = useClock();

  return (
    <div className="relative min-h-screen w-full bg-[var(--cipher-bg)]">
      {/* Ambient background — fixed, very light */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="aurora-bg-static absolute inset-0" />
        <div className="cyber-grid absolute inset-0 opacity-20" />
      </div>

      <Hero time={time} onEnter={() => enterApp("osint")} />
      <ModulesSection />
      <CapabilitiesSection />
      <ThreatIntelSection onEnter={() => enterApp("pentest")} />
      <FinalCTA onEnter={() => enterApp("osint")} />
      <LandingFooter time={time} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
   SECTION 1 — HERO
   ════════════════════════════════════════════════════════════════ */
function Hero({ time, onEnter }: { time: string; onEnter: () => void }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax: title moves up, map fades, dashboard shifts slightly
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const mapY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const mapOpacity = useTransform(scrollYProgress, [0, 0.7], [0.5, 0]);
  const dashY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-start px-4 pb-20 pt-6 md:px-8 md:pt-10"
    >
      {/* World map silhouette — kept exactly as requested */}
      <motion.div
        style={{ y: mapY, opacity: mapOpacity }}
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[60vh] overflow-hidden"
      >
        <WorldMapSilhouette className="h-full w-full opacity-40" />
      </motion.div>

      <div className="relative z-10 w-full max-w-5xl">
        {/* Top status bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)] md:mb-8 md:text-[10px]"
        >
          <div className="flex items-center gap-2">
            <span className="status-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-emerald-400">SYSTEM ONLINE</span>
            <span className="text-white/10">·</span>
            <span>v3.5.4-apex</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">SOC2 TYPE II</span>
            <span className="hidden sm:inline text-white/10">·</span>
            <span className="text-[var(--cipher-cyan)] tabular-nums">{time}</span>
          </div>
        </motion.div>

        {/* Title block */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="mb-6 text-center md:mb-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--cipher-cyan)]/25 bg-[var(--cipher-cyan)]/5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-cyan)] md:text-[10px]"
          >
            <Radio className="h-3 w-3" />
            <span>Cyber Intelligence Platform · OSINT + Pentest</span>
          </motion.div>

          <h1 className="text-5xl font-bold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            <GlitchText text="CIPHER" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mt-4 max-w-2xl text-balance text-sm text-[var(--cipher-text)]/70 md:text-base lg:text-lg"
          >
            Zero-trust reconnaissance, threat intelligence, and adversary
            emulation — all running live against{" "}
            <span className="text-[var(--cipher-cyan)]">your device</span> right now.
          </motion.p>
        </motion.div>

        {/* Device dashboard — the centerpiece */}
        <motion.div
          style={{ y: dashY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="glass-aurora-tinted rounded-2xl p-3 md:p-5"
        >
          <DeviceDashboard />
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            onClick={onEnter}
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 font-mono text-xs uppercase tracking-widest text-black sm:w-auto md:text-sm"
            style={{
              background: "linear-gradient(135deg, #22D3EE 0%, #A78BFA 50%, #E879F9 100%)",
              boxShadow: "0 8px 32px -8px rgba(34,211,238,0.6)",
            }}
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Zap className="h-4 w-4" />
            <span>Enter Platform</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href="#modules"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--cipher-border)] bg-white/5 px-6 py-3 font-mono text-xs uppercase tracking-widest text-white backdrop-blur-md transition-colors hover:border-[var(--cipher-cyan)]/30 hover:bg-white/10 sm:w-auto"
          >
            <Scan className="h-4 w-4" />
            <span>Explore Modules</span>
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-10 flex flex-col items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]"
        >
          <span>scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4 text-[var(--cipher-cyan)]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   SECTION 2 — MODULES (scroll-reveal grid)
   ════════════════════════════════════════════════════════════════ */
function ModulesSection() {
  const modules = [
    { icon: Radar, name: "Recon", desc: "Subdomain enum, DNS, WHOIS, cert transparency", color: "#22D3EE", count: 8 },
    { icon: Eye, name: "OSINT", desc: "Username lookup, breach intel, social graphing", color: "#A78BFA", count: 6 },
    { icon: Crosshair, name: "Exploit", desc: "CVE mapping, payload generation, sandbox exec", color: "#FB7185", count: 5 },
    { icon: Network, name: "Network", desc: "Port scan, service ID, banner grab, TLS audit", color: "#34D399", count: 4 },
    { icon: Database, name: "Intel", desc: "IOC ingest, MITRE ATT&CK, STIX bundling", color: "#FBBF24", count: 3 },
    { icon: FileText, name: "Reports", desc: "Auto-generated PDF/HTML audit deliverables", color: "#67E8F9", count: 0 },
  ];

  return (
    <section
      id="modules"
      className="relative z-10 px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center md:mb-14"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--cipher-violet)]/25 bg-[var(--cipher-violet)]/5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-violet)]">
            <Layers className="h-3 w-3" />
            <span>Operational Modules</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            <span className="gradient-aurora-static">26 Modules</span>
            <span className="text-white"> · One Engine</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--cipher-muted)] md:text-base">
            From subdomain enumeration through adversarial emulation, every
            module is sandboxed, audited, and chainable in your workspace.
          </p>
        </motion.div>

        {/* Module grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-black/30 p-5 backdrop-blur-md transition-colors hover:border-[var(--cipher-cyan)]/30"
              >
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ background: `radial-gradient(circle at 30% 0%, ${m.color}12, transparent 70%)` }}
                />
                <div className="relative flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{ background: `${m.color}10`, borderColor: `${m.color}30` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: m.color }} />
                  </div>
                  {m.count > 0 && (
                    <span
                      className="rounded border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider"
                      style={{ color: m.color, borderColor: `${m.color}30`, background: `${m.color}08` }}
                    >
                      {m.count} tools
                    </span>
                  )}
                </div>
                <h3 className="relative mt-3 font-mono text-base font-bold text-white">{m.name}</h3>
                <p className="relative mt-1 text-xs text-[var(--cipher-muted)]">{m.desc}</p>
                <div className="relative mt-4 flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)] transition-colors group-hover:text-[var(--cipher-cyan)]">
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   SECTION 3 — CAPABILITIES (split layout with live counters)
   ════════════════════════════════════════════════════════════════ */
function CapabilitiesSection() {
  return (
    <section className="relative z-10 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--cipher-emerald)]/25 bg-[var(--cipher-emerald)]/5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-emerald)]">
              <Activity className="h-3 w-3" />
              <span>Capabilities</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              <span className="text-white">Built like an </span>
              <span className="gradient-aurora-static">adversary.</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--cipher-muted)] md:text-base">
              Every layer of CIPHER mirrors real red-team tradecraft — from the
              zero-trust SSRF shields guarding tool execution through the
              tamper-evident audit chain that records every keystroke.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { icon: Lock, title: "Zero-Trust SSRF Shield", desc: "1,247 private ranges blocked at the gateway" },
                { icon: GitBranch, title: "Tamper-Evident Audit", desc: "SHA-256 hash chain on every action" },
                { icon: Cpu, title: "Sandboxed Execution", desc: "user+net+pid+mnt isolation per module" },
                { icon: Fingerprint, title: "Client-Side Fingerprinting", desc: "your device reports its own profile — nothing leaves" },
              ].map((cap, i) => {
                const Icon = cap.icon;
                return (
                  <motion.li
                    key={cap.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3 rounded-lg border border-[var(--cipher-border)] bg-black/20 p-3"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--cipher-cyan)]/30 bg-[var(--cipher-cyan)]/5">
                      <Icon className="h-3.5 w-3.5 text-[var(--cipher-cyan)]" />
                    </div>
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-white">{cap.title}</div>
                      <div className="mt-0.5 text-xs text-[var(--cipher-muted)]">{cap.desc}</div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Right: live stat tiles */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-3 self-start"
          >
            <StatTile icon={Radar} label="Modules Loaded" to={26} color="#22D3EE" />
            <StatTile icon={Database} label="CVE Entries" to={241847} color="#A78BFA" format="k" />
            <StatTile icon={Activity} label="IOCs Tracked" to={8.4} suffix="M" color="#FB7185" decimals={1} />
            <StatTile icon={Shield} label="Audit Rules" to={247} color="#34D399" />
            <StatTile icon={Network} label="Private Ranges" to={1247} color="#FBBF24" />
            <StatTile icon={Target} label="MITRE Tactics" to={14} color="#67E8F9" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatTile({
  icon: Icon,
  label,
  to,
  suffix,
  color,
  decimals = 0,
  format,
}: {
  icon: typeof Cpu;
  label: string;
  to: number;
  suffix?: string;
  color: string;
  decimals?: number;
  format?: "k" | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          const dur = 1400;
          const t0 = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - t0) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(to * eased);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, started]);

  const display =
    format === "k" && to >= 1000
      ? (val / 1000).toFixed(1) + "K"
      : val.toFixed(decimals);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-black/30 p-4 backdrop-blur-md transition-colors hover:border-[color]/30"
      style={{ ["--color" as string]: color }}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}15, transparent 70%)` }}
      />
      <div className="relative flex items-center gap-2">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-lg border"
          style={{ background: `${color}10`, borderColor: `${color}30` }}
        >
          <Icon className="h-3.5 w-3.5" style={{ color }} />
        </div>
        <span className="font-mono text-[8px] uppercase tracking-widest" style={{ color }}>{label}</span>
      </div>
      <div className="relative mt-2 font-mono text-2xl font-bold text-white md:text-3xl">
        {display}
        <span className="text-base" style={{ color }}>{suffix}</span>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   SECTION 4 — THREAT INTEL (split with live map snippet)
   ════════════════════════════════════════════════════════════════ */
function ThreatIntelSection({ onEnter }: { onEnter: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const mapScale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]), { stiffness: 80, damping: 20 });

  return (
    <section
      ref={ref}
      className="relative z-10 overflow-hidden px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: live map */}
          <motion.div
            style={{ scale: mapScale }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--cipher-cyan)]/20 bg-black/40 backdrop-blur-md"
          >
            <WorldMapSilhouette
              className="absolute inset-0 h-full w-full opacity-90"
              glow
              showArcs
              arcCount={8}
              arcSeed={11}
            />
            {/* HUD overlay */}
            <div className="absolute left-3 top-3 flex items-center gap-2 rounded border border-[var(--cipher-cyan)]/30 bg-black/60 px-2 py-1 font-mono text-[8px] uppercase tracking-widest text-[var(--cipher-cyan)] backdrop-blur">
              <Radio className="h-2.5 w-2.5" />
              <span>live · global attack telemetry</span>
            </div>
            <div className="absolute bottom-3 right-3 rounded border border-[var(--cipher-rose)]/30 bg-black/60 px-2 py-1 font-mono text-[8px] uppercase tracking-widest text-[var(--cipher-rose)] backdrop-blur">
              <span className="status-pulse mr-1 inline-block h-1 w-1 rounded-full bg-[var(--cipher-rose)]" />
              23 nodes
            </div>
          </motion.div>

          {/* Right: copy + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--cipher-rose)]/25 bg-[var(--cipher-rose)]/5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-rose)]">
              <Target className="h-3 w-3" />
              <span>Threat Intelligence</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              <span className="text-white">Real attacks. </span>
              <span className="gradient-aurora-static">Real cities.</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--cipher-muted)] md:text-base">
              23 cities. 12 attack vectors. 15 ports. Live payload traces stream
              across the map — XSS, SQLi, RCE attempts, brute force — each
              click-through reveals source, target, and exploit detail.
            </p>

            <ul className="mt-5 space-y-2">
              {[
                "MITRE ATT&CK v15 mapping on every event",
                "Geolocated source → target arcs",
                "Real payload samples (sanitized)",
                "Click any node for full attack detail",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-2 text-xs text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--cipher-emerald)]" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <button
              onClick={onEnter}
              className="group mt-6 inline-flex items-center gap-2 rounded-xl border border-[var(--cipher-rose)]/30 bg-[var(--cipher-rose)]/5 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:border-[var(--cipher-rose)]/60 hover:bg-[var(--cipher-rose)]/10"
            >
              <Crosshair className="h-4 w-4 text-[var(--cipher-rose)]" />
              <span>Launch Pentest Console</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   SECTION 5 — FINAL CTA
   ════════════════════════════════════════════════════════════════ */
function FinalCTA({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="relative z-10 px-4 py-24 md:px-8 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[var(--cipher-cyan)]/20 bg-gradient-to-br from-black/60 via-black/40 to-black/60 p-8 text-center backdrop-blur-xl md:p-14"
      >
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-[80px]"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.4), transparent 70%)" }}
        />

        <div className="relative">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--cipher-cyan)]/25 bg-[var(--cipher-cyan)]/5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-cyan)]">
            <Sparkles className="h-3 w-3" />
            <span>Authorized Operators Only</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            <span className="text-white">Ready to </span>
            <span className="gradient-aurora-static">deploy?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[var(--cipher-muted)] md:text-base">
            Enter the platform with OSINT or Pentest mode. Your session is
            isolated, audited, and ready for operation.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={onEnter}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-black sm:w-auto"
              style={{
                background: "linear-gradient(135deg, #22D3EE 0%, #A78BFA 50%, #E879F9 100%)",
                boxShadow: "0 8px 32px -8px rgba(34,211,238,0.6)",
              }}
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Zap className="h-4 w-4" />
              <span>Enter as OSINT</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => useCipherStore.getState().enterApp("pentest")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--cipher-rose)]/30 bg-[var(--cipher-rose)]/5 px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-[var(--cipher-rose)]/10 sm:w-auto"
            >
              <Crosshair className="h-4 w-4 text-[var(--cipher-rose)]" />
              <span>Enter as Pentest</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
   FOOTER
   ════════════════════════════════════════════════════════════════ */
function LandingFooter({ time }: { time: string }) {
  return (
    <footer className="safe-bottom relative z-10 border-t border-[var(--cipher-border)] bg-black/40 px-4 py-6 backdrop-blur-md md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)] md:flex-row">
        <div className="flex items-center gap-2">
          <Shield className="h-3 w-3 text-[var(--cipher-cyan)]" />
          <span>CIPHER v3.5.4-apex · build 7a3f9c2</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="status-pulse h-1 w-1 rounded-full bg-emerald-400" />
            SOC2 TYPE II
          </span>
          <span className="text-white/10">·</span>
          <span>UTC sync · {time}</span>
        </div>
      </div>
    </footer>
  );
}
