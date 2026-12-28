"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  FolderOpen,
  Clock,
  Crosshair,
  ShieldAlert,
  FileText,
  Download,
  ChevronRight,
  Lock,
  Globe,
  Server,
  Database,
} from "lucide-react";
import { useScrollReveal } from "@/lib/cipher-hooks";

interface Mission {
  id: string;
  code: string;
  title: string;
  status: "active" | "completed" | "pending" | "classified";
  severity: "low" | "medium" | "high" | "critical";
  date: string;
  target: string;
  summary: string;
  findings: number;
  duration: string;
  operator: string;
  classification: string;
}

const MISSIONS: Mission[] = [
  {
    id: "1",
    code: "OP-NIGHTFALL-2026",
    title: "Operation Nightfall",
    status: "active",
    severity: "critical",
    date: "2026-11-08",
    target: "shadow-corp.io",
    summary:
      "Multi-stage investigation into a suspected APT group targeting financial infrastructure. Initial reconnaissance revealed 14 subdomains, 3 of which expose development environments. Active exploitation evidence detected.",
    findings: 8,
    duration: "6h 42m",
    operator: "operator@cipher",
    classification: "TOP SECRET // EYES ONLY",
  },
  {
    id: "2",
    code: "OP-GHOSTPROTOCOL-2026",
    title: "Ghost Protocol",
    status: "completed",
    severity: "high",
    date: "2026-11-05",
    target: "acme-banking.com",
    summary:
      "Comprehensive security audit of online banking platform. Discovered reflected XSS in payment portal and SQL injection in user lookup API. All findings remediated within 72 hours.",
    findings: 4,
    duration: "4h 18m",
    operator: "operator@cipher",
    classification: "CONFIDENTIAL",
  },
  {
    id: "3",
    code: "OP-IRONHIDE-2026",
    title: "Iron Hide",
    status: "completed",
    severity: "medium",
    date: "2026-11-02",
    target: "gov-portal.example",
    summary:
      "Pre-deployment security assessment for government portal. Identified missing security headers, outdated TLS configuration, and 2 medium-severity CVEs in underlying CMS.",
    findings: 6,
    duration: "3h 12m",
    operator: "operator@cipher",
    classification: "CONFIDENTIAL",
  },
  {
    id: "4",
    code: "OP-BLACKOUT-2026",
    title: "Blackout",
    status: "classified",
    severity: "critical",
    date: "2026-10-28",
    target: "[REDACTED]",
    summary:
      "[REDACTED] — Full mission details require clearance level APEX-9. Contact your handler for access authorization.",
    findings: 0,
    duration: "[REDACTED]",
    operator: "[REDACTED]",
    classification: "BLACK // BURN AFTER READING",
  },
  {
    id: "5",
    code: "OP-SILVERTHREAD-2026",
    title: "Silver Thread",
    status: "pending",
    severity: "low",
    date: "2026-11-10",
    target: "startup-tech.io",
    summary:
      "Scheduled OSINT sweep of emerging tech startup. Routine due-diligence investigation requested by partner firm. No active threats identified during preliminary scan.",
    findings: 0,
    duration: "—",
    operator: "operator@cipher",
    classification: "INTERNAL",
  },
];

const STATUS_META: Record<string, { color: string; label: string }> = {
  active: { color: "#34D399", label: "ACTIVE" },
  completed: { color: "#22D3EE", label: "COMPLETED" },
  pending: { color: "#FBBF24", label: "PENDING" },
  classified: { color: "#FB7185", label: "CLASSIFIED" },
};

const SEVERITY_META: Record<string, { color: string; label: string }> = {
  low: { color: "#34D399", label: "LOW" },
  medium: { color: "#FBBF24", label: "MEDIUM" },
  high: { color: "#FB7185", label: "HIGH" },
  critical: { color: "#FB7185", label: "CRITICAL" },
};

export function MissionsView() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative">
      {/* Sticky progress bar */}
      <div className="sticky top-0 z-30 h-1 bg-transparent">
        <motion.div
          style={{ width: progressWidth }}
          className="h-full bg-gradient-to-r from-[var(--cipher-cyan)] via-[var(--cipher-violet)] to-[var(--cipher-fuchsia)]"
        />
      </div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden px-6 py-12 md:px-10 md:py-20"
      >
        <div className="aurora-bg-static pointer-events-none absolute inset-0" />
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative">
          <div className="mb-3 flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-[var(--cipher-cyan)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[var(--cipher-cyan)]">
              ▌ Mission Briefings
            </span>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
            Case <span className="gradient-aurora">Files</span>
          </h1>
          <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--cipher-muted)]">
            A chronological archive of authorized investigations. Each file documents
            the target, methodology, findings, and outcome. Scroll to navigate the timeline.
          </p>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative mx-auto max-w-4xl px-6 pb-24 md:px-10">
        {/* Vertical line */}
        <div className="absolute left-10 top-0 h-full w-px bg-gradient-to-b from-transparent via-[var(--cipher-cyan)]/30 to-transparent md:left-14" />

        <div className="space-y-12">
          {MISSIONS.map((m, i) => (
            <MissionCard key={m.id} mission={m} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MissionCard({ mission, index }: { mission: Mission; index: number }) {
  const revealRef = useScrollReveal<HTMLDivElement>();
  const statusMeta = STATUS_META[mission.status];
  const sevMeta = SEVERITY_META[mission.severity];
  const isClassified = mission.status === "classified";

  return (
    <motion.div
      ref={revealRef}
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="reveal relative pl-12 md:pl-20"
    >
      {/* Timeline dot */}
      <div className="absolute left-7 top-7 md:left-11">
        <div
          className="flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[var(--cipher-bg)]"
          style={{ borderColor: statusMeta.color }}
        >
          <div
            className="status-pulse h-2 w-2 rounded-full"
            style={{ background: statusMeta.color }}
          />
        </div>
      </div>

      <div
        className="glass-aurora spotlight-card group relative overflow-hidden rounded-2xl border-l-2 transition-all duration-300 hover:scale-[1.01]"
        style={{ borderLeftColor: statusMeta.color }}
      >
        {/* Holographic classified overlay */}
        {isClassified && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <div
              className="rotate-[-12deg] rounded-lg border-2 px-6 py-2 font-mono text-2xl font-bold uppercase tracking-[0.3em] opacity-30"
              style={{
                color: "#FB7185",
                borderColor: "#FB7185",
                background: "rgba(251,113,133,0.05)",
              }}
            >
              Classified
            </div>
          </div>
        )}

        {/* Animated scan line on hover */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${statusMeta.color}08 50%, transparent 100%)`,
          }}
          animate={{ backgroundPosition: ["0% 0%", "0% 100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />

        {/* Header */}
        <div
          className="relative z-10 border-b border-[var(--cipher-border)] px-5 py-4 md:px-7 md:py-5"
          style={{
            background: `linear-gradient(135deg, ${statusMeta.color}12, transparent 70%)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider"
                style={{ background: `${statusMeta.color}15`, color: statusMeta.color }}
              >
                {statusMeta.label}
              </span>
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider"
                style={{ background: `${sevMeta.color}15`, color: sevMeta.color }}
              >
                {sevMeta.label}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-[var(--cipher-muted)]">
              <Clock className="h-3 w-3" />
              {mission.date}
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-[var(--cipher-cyan)]">{mission.code}</span>
          </div>
          <h3 className="mt-1 text-xl font-bold text-white md:text-2xl">{mission.title}</h3>
        </div>

        {/* Body */}
        <div className="relative z-10 px-5 py-5 md:px-7 md:py-6">
          {/* Target + meta grid */}
          <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <MetaItem icon={Crosshair} label="Target" value={mission.target} mono />
            <MetaItem icon={FileText} label="Findings" value={String(mission.findings)} />
            <MetaItem icon={Clock} label="Duration" value={mission.duration} />
            <MetaItem icon={Lock} label="Class" value={mission.classification.split(" ")[0]} />
          </div>

          {/* Summary */}
          <p className="text-[13px] leading-relaxed text-[var(--cipher-text)]">
            {mission.summary}
          </p>

          {/* Findings indicator (visual) */}
          {!isClassified && mission.findings > 0 && (
            <div className="mt-4 flex items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
                Findings severity:
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: Math.min(mission.findings, 10) }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="h-1.5 w-3 rounded-full"
                    style={{
                      background: i < 2 ? "#FB7185" : i < 5 ? "#FBBF24" : "#34D399",
                      boxShadow: `0 0 4px ${i < 2 ? "#FB7185" : i < 5 ? "#FBBF24" : "#34D399"}`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cipher-border)] pt-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
              <Server className="h-3 w-3" />
              <span>operator:</span>
              <span className="text-white">{mission.operator}</span>
            </div>
            <button
              disabled={isClassified}
              className="group flex items-center gap-2 rounded-lg border border-[var(--cipher-border)] bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white transition-all hover:border-[var(--cipher-cyan)]/40 hover:bg-[var(--cipher-cyan)]/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download className="h-3 w-3" />
              {isClassified ? "Access Denied" : "Download Dossier"}
              {!isClassified && (
                <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MetaItem({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Server;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="rounded-lg border border-[var(--cipher-border)] bg-black/30 p-3">
      <div className="mb-1 flex items-center gap-1.5 text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className={`text-[12px] text-white ${mono ? "font-mono" : "font-medium"}`}>
        {value}
      </div>
    </div>
  );
}
