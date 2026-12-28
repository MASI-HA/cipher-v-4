"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ShieldAlert,
  Zap,
  Crosshair,
  TrendingUp,
  Globe,
  Cpu,
  HardDrive,
  Network,
  ArrowUpRight,
  Play,
  Radar,
  Database,
  Bug,
  Lock,
  Eye,
  Server,
  type LucideIcon,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useCipherStore } from "@/lib/cipher-store";
import {
  useDriftMetric,
  useAnimatedCounter,
  useScrollReveal,
} from "@/lib/cipher-hooks";
import { CIPHER_TOOLS } from "@/lib/cipher-data";
import { TelemetryBadge } from "@/components/cipher/telemetry-badge";
import { useDashboardTelemetry } from "@/lib/use-dashboard-telemetry";
import { GlitchText } from "./glitch-text";
import { useRef } from "react";

// 24-hour attack trend (attacks vs blocked)
const ATTACK_TREND = Array.from({ length: 24 }).map((_, i) => ({
  hour: `${i}h`,
  attacks: Math.floor(20 + Math.random() * 80 + Math.sin(i / 3) * 30),
  blocked: Math.floor(15 + Math.random() * 70 + Math.sin(i / 3) * 25),
}));

// Module performance â€” success rate per module
const MODULE_PERF = [
  { name: "WHOIS", value: 98, color: "#22D3EE" },
  { name: "DNS", value: 95, color: "#34D399" },
  { name: "Subdom", value: 87, color: "#A78BFA" },
  { name: "SSL", value: 92, color: "#FBBF24" },
  { name: "Ports", value: 76, color: "#FB7185" },
  { name: "CVE", value: 89, color: "#67E8F9" },
];

// Risk distribution
const RISK_DISTRIBUTION = [
  { name: "Critical", value: 4, fill: "#FB7185" },
  { name: "High", value: 8, fill: "#FBBF24" },
  { name: "Medium", value: 14, fill: "#22D3EE" },
  { name: "Low", value: 23, fill: "#34D399" },
];

// Attack vectors by type (pie chart)
const ATTACK_VECTORS = [
  { name: "DDoS", value: 35, fill: "#FB7185" },
  { name: "SQL Injection", value: 22, fill: "#FBBF24" },
  { name: "XSS", value: 18, fill: "#A78BFA" },
  { name: "Brute Force", value: 15, fill: "#FB923C" },
  { name: "Port Scan", value: 10, fill: "#22D3EE" },
];

// Top target countries
const TOP_TARGETS = [
  { country: "USA", flag: "ðŸ‡ºðŸ‡¸", attacks: 1247, color: "#FB7185" },
  { country: "Germany", flag: "ðŸ‡©ðŸ‡ª", attacks: 892, color: "#FBBF24" },
  { country: "UK", flag: "ðŸ‡¬ðŸ‡§", attacks: 743, color: "#22D3EE" },
  { country: "Japan", flag: "ðŸ‡¯ðŸ‡µ", attacks: 621, color: "#A78BFA" },
  { country: "France", flag: "ðŸ‡«ðŸ‡·", attacks: 489, color: "#34D399" },
];

export function DashboardView() {
  const { mode, setView, scansCompleted, threatsDetected } = useCipherStore();
  const accent = mode === "osint" ? "#22D3EE" : "#34D399";

  const cpu = useDriftMetric(48, 30, 78, 2400);
  const mem = useDriftMetric(62, 50, 80, 3000);
  const rps = useDriftMetric(120, 40, 240, 1200);
  const net = useDriftMetric(14, 4, 32, 1800);

  const telemetry = useDashboardTelemetry();
  const liveScans = telemetry.counts.scans > 0 ? telemetry.counts.scans : scansCompleted || 247;
  const liveThreats = telemetry.counts.threats > 0 ? telemetry.counts.threats : threatsDetected || 18;

  const scans = useAnimatedCounter(liveScans, 1200);
  const threats = useAnimatedCounter(liveThreats, 1400);
  const targets = useAnimatedCounter(38, 1000);
  const uptime = useAnimatedCounter(99.97, 1500);

  const quickTools = CIPHER_TOOLS.filter((t) => t.tags?.includes("vip")).slice(0, 4);
  useScrollReveal<HTMLDivElement>();

  return (
    <div className="px-4 py-5 md:px-6 lg:px-8 md:py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2.5 text-xs font-mono tracking-wide text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          <span className="uppercase text-slate-400">Telemetry</span>
          <span className="text-white/20">/</span>
          <span className="tabular-nums text-slate-200">
            API: {telemetry.counts.backendStatus.toUpperCase()}
          </span>
        </div>
        <TelemetryBadge
          source={telemetry.source}
          latencyMs={telemetry.latencyMs}
          lastSync={telemetry.lastSync}
          error={telemetry.error}
          loading={telemetry.loading}
          onRetry={() => void telemetry.refresh()}
        />
      </div>
      {/* â•â•â• Hero header â•â•â• */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <div
            className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.25em]"
            style={{ color: accent }}
          >
            â–¸ Command Center Â· {mode.toUpperCase()} mode
          </div>
          <h1 className="text-2xl font-bold text-white lg:text-4xl">
            Welcome back, <GlitchText text="Operator" className="gradient-aurora" />
          </h1>
          <p className="mt-1 text-[12px] text-[var(--cipher-muted)] md:text-sm">
            Real-time intelligence streaming Â· {CIPHER_TOOLS.length} modules loaded Â·{" "}
            <span className="text-[var(--cipher-cyan)]">{Math.round(scans)}</span> scans this session
          </p>
        </div>
        <button
          onClick={() => setView("arsenal")}
          className="group flex items-center gap-2 rounded-xl border border-[var(--cipher-cyan)]/30 bg-[var(--cipher-cyan)]/5 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-[var(--cipher-cyan)]/15"
        >
          <Zap className="h-4 w-4" style={{ color: accent }} />
          Launch operation
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </motion.div>

      {/* â•â•â• Top metric cards â•â•â• */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <MetricCard
          label="Scans Completed"
          value={Math.round(scans)}
          delta="+12.4%"
          icon={Activity}
          accent="#22D3EE"
          delay={0.05}
        />
        <MetricCard
          label="Threats Detected"
          value={Math.round(threats)}
          delta="+3 critical"
          icon={ShieldAlert}
          accent="#FB7185"
          delay={0.1}
        />
        <MetricCard
          label="Active Targets"
          value={Math.round(targets)}
          delta="+5 today"
          icon={Crosshair}
          accent="#A78BFA"
          delay={0.15}
        />
        <MetricCard
          label="System Uptime"
          value={Number(uptime.toFixed(2))}
          suffix="%"
          delta="30 days"
          icon={TrendingUp}
          accent="#34D399"
          delay={0.2}
        />
      </div>

      {/* â•â•â• Charts row 1: Attack trend (2/3) + Risk distribution (1/3) â•â•â• */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Attack trend chart */}
        <ChartCard className="lg:col-span-2" title="Attack Activity" subtitle="Last 24 hours Â· real-time" accent={accent}>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={ATTACK_TREND} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="grad-attacks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FB7185" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#FB7185" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="grad-blocked" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34D399" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" stroke="#6E7BA3" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#6E7BA3" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "rgba(7,9,26,0.95)",
                  border: "1px solid rgba(34,211,238,0.3)",
                  borderRadius: "12px",
                  fontSize: "11px",
                }}
              />
              <Area type="monotone" dataKey="attacks" stroke="#FB7185" strokeWidth={2} fill="url(#grad-attacks)" />
              <Area type="monotone" dataKey="blocked" stroke="#34D399" strokeWidth={2} fill="url(#grad-blocked)" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-3 flex gap-4 font-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" /> Attacks
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Blocked
            </span>
          </div>
        </ChartCard>

        {/* Risk distribution radial */}
        <ChartCard title="Risk Distribution" subtitle="Active findings" accent={accent}>
          <ResponsiveContainer width="100%" height={200}>
            <RadialBarChart innerRadius="30%" outerRadius="100%" data={RISK_DISTRIBUTION} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 30]} tick={false} />
              <RadialBar background={{ fill: "rgba(255,255,255,0.04)" }} dataKey="value" cornerRadius={6} />
              <Tooltip
                contentStyle={{
                  background: "rgba(7,9,26,0.95)",
                  border: "1px solid rgba(34,211,238,0.3)",
                  borderRadius: "12px",
                  fontSize: "11px",
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[9px] uppercase tracking-wider">
            {RISK_DISTRIBUTION.map((r) => (
              <div key={r.name} className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.fill }} />
                <span className="text-[var(--cipher-muted)]">{r.name}</span>
                <span className="text-white">{r.value}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* â•â•â• Charts row 2: Module performance + System telemetry â•â•â• */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Module performance â€” now with per-bar colors */}
        <ChartCard title="Module Performance" subtitle="Success rate per module" accent={accent}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MODULE_PERF} layout="vertical" margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="#6E7BA3" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" stroke="#6E7BA3" fontSize={10} tickLine={false} axisLine={false} width={50} />
              <Tooltip
                contentStyle={{
                  background: "rgba(7,9,26,0.95)",
                  border: "1px solid rgba(34,211,238,0.3)",
                  borderRadius: "12px",
                  fontSize: "11px",
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {MODULE_PERF.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Telemetry gauges */}
        <div className="glass-aurora rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
              â–¸ System Telemetry
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
              <span className="status-pulse h-1 w-1 rounded-full bg-emerald-400" />
              NOMINAL
            </span>
          </div>
          <div className="space-y-5">
            <Gauge label="CPU Load" value={cpu} max={100} suffix="%" icon={Cpu} accent="#22D3EE" />
            <Gauge label="Memory" value={mem} max={100} suffix="%" icon={HardDrive} accent="#A78BFA" />
            <Gauge label="Scan Rate" value={rps} max={300} suffix="rps" icon={Zap} accent="#FBBF24" />
            <Gauge label="Network I/O" value={net} max={40} suffix="MB/s" icon={Network} accent="#34D399" />
          </div>
        </div>
      </div>

      {/* â•â•â• Charts row 3: Attack vectors pie + Top targets â•â•â• */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Attack vectors pie chart */}
        <ChartCard title="Attack Vectors" subtitle="Distribution by type" accent={accent}>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={ATTACK_VECTORS}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {ATTACK_VECTORS.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "rgba(7,9,26,0.95)",
                  border: "1px solid rgba(34,211,238,0.3)",
                  borderRadius: "12px",
                  fontSize: "11px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[9px] uppercase tracking-wider">
            {ATTACK_VECTORS.map((v) => (
              <div key={v.name} className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: v.fill }} />
                <span className="text-[var(--cipher-muted)]">{v.name}</span>
                <span className="text-white">{v.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Top target countries */}
        <div className="glass-aurora rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
              â–¸ Top Target Countries
            </span>
            <Globe className="h-3.5 w-3.5 text-[var(--cipher-cyan)]" />
          </div>
          <div className="space-y-3">
            {TOP_TARGETS.map((t, i) => {
              const maxAttacks = TOP_TARGETS[0].attacks;
              const pct = (t.attacks / maxAttacks) * 100;
              return (
                <motion.div
                  key={t.country}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-base">{t.flag}</span>
                  <span className="w-16 shrink-0 text-xs font-medium text-white">{t.country}</span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + i * 0.05, duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: t.color, boxShadow: `0 0 8px ${t.color}80` }}
                    />
                  </div>
                  <span className="w-12 shrink-0 text-right font-mono text-xs tabular-nums text-white">
                    {t.attacks.toLocaleString()}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* â•â•â• Quick launch + Active investigation â•â•â• */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* Quick launch */}
        <div className="glass-aurora rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
              â–¸ Quick Launch
            </span>
            <button
              onClick={() => setView("arsenal")}
              className="text-[10px] font-mono uppercase tracking-wider text-[var(--cipher-cyan)] hover:text-white"
            >
              All â†’
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {quickTools.map((t, i) => (
              <motion.button
                key={t.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                onClick={() => setView("arsenal")}
                className="group flex flex-col items-start gap-1 rounded-lg border border-white/5 bg-black/30 p-3 text-left transition-all hover:border-[var(--cipher-cyan)]/40 hover:bg-[var(--cipher-cyan)]/5"
              >
                <div className="flex w-full items-center justify-between">
                  <Play className="h-3 w-3 text-[var(--cipher-muted)] group-hover:text-[var(--cipher-cyan)]" />
                  <span className="text-[8px] font-mono uppercase text-[var(--cipher-muted)]">
                    {t.execution}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-white">{t.name}</div>
                <div className="font-mono text-[9px] text-[var(--cipher-muted)]">{t.command}</div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Active investigation */}
        <div className="glass-aurora rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
              â–¸ Active Investigation
            </span>
            <Globe className="h-3.5 w-3.5 text-[var(--cipher-cyan)]" />
          </div>
          <div className="mb-4 font-mono text-sm text-white">target-corp.com</div>
          <div className="mb-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-black/30 p-2">
              <div className="text-lg font-bold text-[var(--cipher-cyan)]">14</div>
              <div className="text-[8px] uppercase tracking-wider text-[var(--cipher-muted)]">Subdomains</div>
            </div>
            <div className="rounded-lg bg-black/30 p-2">
              <div className="text-lg font-bold text-amber-400">4</div>
              <div className="text-[8px] uppercase tracking-wider text-[var(--cipher-muted)]">Open ports</div>
            </div>
            <div className="rounded-lg bg-black/30 p-2">
              <div className="text-lg font-bold text-rose-400">3</div>
              <div className="text-[8px] uppercase tracking-wider text-[var(--cipher-muted)]">Findings</div>
            </div>
          </div>
          <button
            onClick={() => setView("workspace")}
            className="w-full rounded-lg border border-white/10 bg-white/5 py-2 text-[11px] font-medium text-white transition-colors hover:bg-white/10"
          >
            Open Workspace â†’
          </button>
        </div>
      </div>
    </div>
  );
}

/* â•â•â• Sub-components â•â•â• */

function MetricCard({
  label,
  value,
  suffix = "",
  delta,
  icon: Icon,
  accent,
  delay,
}: {
  label: string;
  value: number;
  suffix?: string;
  delta: string;
  icon: LucideIcon;
  accent: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-aurora spotlight-card group relative overflow-hidden rounded-2xl p-4 md:p-5"
    >
      <div
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full blur-3xl opacity-30 transition-opacity group-hover:opacity-60"
        style={{ background: accent }}
      />
      <div className="relative z-10">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--cipher-muted)]">
            {label}
          </span>
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg border"
            style={{ background: `${accent}10`, borderColor: `${accent}30` }}
          >
            <Icon className="h-3.5 w-3.5" style={{ color: accent }} />
          </div>
        </div>
        <div className="flex items-end gap-1">
          <span className="font-mono text-2xl font-bold tabular-nums text-white md:text-3xl">
            {typeof value === "number" ? value.toLocaleString() : value}
          </span>
          {suffix && <span className="mb-0.5 text-sm" style={{ color: accent }}>{suffix}</span>}
        </div>
        <div className="mt-1.5 flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider">
          <TrendingUp className="h-2.5 w-2.5 text-emerald-400" />
          <span className="text-emerald-400">{delta}</span>
        </div>
      </div>
    </motion.div>
  );
}

function ChartCard({
  children,
  title,
  subtitle,
  accent,
  className = "",
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  accent: string;
  className?: string;
}) {
  return (
    <div className={`glass-aurora rounded-2xl p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">{title}</div>
          {subtitle && (
            <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
              {subtitle}
            </div>
          )}
        </div>
        <div
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: accent, boxShadow: `0 0 6px ${accent}` }}
        />
      </div>
      {children}
    </div>
  );
}

function Gauge({
  label,
  value,
  max,
  suffix,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number;
  max: number;
  suffix: string;
  icon: LucideIcon;
  accent: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
        <span className="flex items-center gap-1.5 text-[var(--cipher-muted)]">
          <Icon className="h-3 w-3" style={{ color: accent }} />
          {label}
        </span>
        <span className="tabular-nums text-white">
          {value.toFixed(value < 10 ? 1 : 0)}
          <span className="ml-0.5 text-[var(--cipher-muted)]">{suffix}</span>
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full"
          style={{ background: accent, boxShadow: `0 0 8px ${accent}80` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

