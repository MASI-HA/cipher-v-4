"use client";
import { TelemetryBadge } from "@/components/cipher/telemetry-badge";
import { useDashboardTelemetry } from "@/lib/use-dashboard-telemetry";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Activity,
  CheckCircle2,
  XCircle,
  Loader2,
  FileText,
  Clock,
  Server,
  Zap,
  ShieldAlert,
  AlertTriangle,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { streamScan } from "@/lib/cipher-hooks";
import { cn } from "@/lib/utils";

interface ModuleResult {
  id: string;
  name: string;
  status: "pending" | "running" | "success" | "failed";
  duration?: number;
  output: string;
  findings: number;
}

const MODULES: Array<{ id: string; name: string; est: number; baseOutput: (t: string) => string }> = [
  {
    id: "whois",
    name: "WHOIS",
    est: 1800,
    baseOutput: (t) =>
      `Domain: ${t}\nRegistrar: GoDaddy.com, LLC\nCreated: 2014-03-12\nExpires: 2027-03-12\nName Servers: ns1.${t}, ns2.${t}\nStatus: clientTransferProhibited`,
  },
  {
    id: "dns",
    name: "DNS Records",
    est: 1200,
    baseOutput: (t) =>
      `[A]     ${t}    → 203.0.113.42\n[AAAA]  ${t}    → 2606:2800:220:1:248:1893:25c8:1946\n[MX]    10 mail.${t}\n[NS]    ns1.${t}\n[NS]    ns2.${t}\n[TXT]   v=spf1 include:_spf.google.com ~all\n[SOA]   ns1.${t} admin@${t}`,
  },
  {
    id: "subdomains",
    name: "Subdomains",
    est: 3500,
    baseOutput: (t) =>
      `Found 14 subdomains via crt.sh:\n  - www.${t}\n  - api.${t}\n  - mail.${t}\n  - admin.${t}\n  - dev.${t}\n  - staging.${t}\n  - blog.${t}\n  - cdn.${t}\n  - docs.${t}\n  - vpn.${t}\n  ... 4 more`,
  },
  {
    id: "ssl",
    name: "SSL/TLS",
    est: 1500,
    baseOutput: (t) =>
      `Host: ${t}\nProtocol: TLSv1.3\nIssuer: Let's Encrypt R3\nValid: 2026-08-15 → 2026-11-13 (4 days left)\nSANs: ${t}, www.${t}, api.${t}\n✓ Strong cipher suite\n⚠ Certificate expiring soon`,
  },
  {
    id: "headers",
    name: "HTTP Headers",
    est: 1400,
    baseOutput: (t) =>
      `URL: https://${t}\nStatus: 200 OK\nServer: nginx/1.24.0\nX-Powered-By: Express\n\nSecurity Headers:\n  ✗ Content-Security-Policy MISSING\n  ✗ Strict-Transport-Security MISSING\n  ✗ X-Frame-Options MISSING\n  ✓ X-Content-Type-Options: nosniff\nScore: 25/100`,
  },
  {
    id: "ports",
    name: "Port Scan",
    est: 4000,
    baseOutput: (t) =>
      `Port scan for ${t} (203.0.113.42):\n  22/tcp   open   ssh        OpenSSH 8.9p1\n  80/tcp   open   http       nginx 1.24.0\n  443/tcp  open   https      nginx 1.24.0\n  8080/tcp open   http-proxy\n  3306/tcp filtered mysql\n\n4 open, 1 filtered`,
  },
  {
    id: "tech",
    name: "Tech Fingerprint",
    est: 1800,
    baseOutput: (t) =>
      `Tech stack detected on https://${t}:\n  - Web Server: nginx 1.24.0\n  - CMS: WordPress 6.4.2\n  - JS: jQuery 3.7.1, React 18.2\n  - Analytics: Google Analytics 4\n  - CDN: Cloudflare\n  - Framework: Next.js 14`,
  },
  {
    id: "cve",
    name: "CVE Match",
    est: 2200,
    baseOutput: () =>
      `Top CVEs for 'nginx' (5 of 23 total):\n  CVE-2024-7347  — nginx resolver DoS\n  CVE-2023-44487 — HTTP/2 Rapid Reset (Critical)\n  CVE-2022-41741 — nginx memory leak\n  CVE-2021-23017 — DNS resolver vulnerability\n  CVE-2019-20372 — Request smuggling`,
  },
  {
    id: "wayback",
    name: "Wayback",
    est: 2400,
    baseOutput: (t) =>
      `Archived snapshots of ${t}:\n  2024-11-09 12:34  → web.archive.org/web/202411091234*/${t}\n  2024-08-15 09:12  → web.archive.org/web/202408150912*/${t}\n  2024-03-22 18:45  → web.archive.org/web/202403221845*/${t}\n  ... 23 more snapshots`,
  },
  {
    id: "threat",
    name: "URL Threat",
    est: 1100,
    baseOutput: (t) =>
      `URL Threat Analysis: https://${t}\nRisk Score: 35/100 → LOW\n  - HTTPS enabled\n  - Domain age: 12+ years (low risk)\n  - No suspicious TLD\n  - No URL shortener\n  - 1 risky keyword in path: 'admin'`,
  },
];

export function ReportsView() {
  const telemetry = useDashboardTelemetry();
  const { pushLog, incrementScans, addThreats } = useCipherStore();
  const [target, setTarget] = useState("target-corp.com");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<ModuleResult[]>([]);
  const [report, setReport] = useState<{ riskScore: number; level: string; successCount: number; totalDuration: number } | null>(null);

  const startScan = async () => {
    if (!target || running) return;
    setRunning(true);
    setReport(null);
    setResults(MODULES.map((m) => ({ id: m.id, name: m.name, status: "pending", output: "", findings: 0 })));
    pushLog(`REPORT: Initiating full target analysis on ${target}`, "exec");

    const start = performance.now();
    let successCount = 0;
    let totalFindings = 0;

    await Promise.all(
      MODULES.map((m, idx) =>
        new Promise<void>((resolve) => {
          setResults((p) => p.map((r) => (r.id === m.id ? { ...r, status: "running" } : r)));
          pushLog(`REPORT: [${idx + 1}/${MODULES.length}] ${m.name} running...`, "info");
          setTimeout(() => {
            const failed = Math.random() < 0.08;
            const duration = Math.round(m.est * (0.7 + Math.random() * 0.6));
            const findings = failed ? 0 : Math.floor(Math.random() * 8) + 1;
            const output = failed ? `[-] ${m.name} timed out after 30s` : m.baseOutput(target);
            setResults((p) =>
              p.map((r) =>
                r.id === m.id
                  ? {
                      ...r,
                      status: failed ? "failed" : "success",
                      duration,
                      output,
                      findings,
                    }
                  : r
              )
            );
            if (!failed) {
              successCount++;
              totalFindings += findings;
            }
            pushLog(
              `REPORT: ${m.name} ${failed ? "FAILED" : "completed"} (${duration}ms)`,
              failed ? "error" : "success"
            );
            resolve();
          }, m.est * 0.6);
        })
      )
    );

    const totalDuration = Math.round(performance.now() - start);
    const riskScore = Math.min(95, 25 + totalFindings * 5 + Math.floor(Math.random() * 15));
    const level =
      riskScore >= 70 ? "CRITICAL" : riskScore >= 50 ? "HIGH" : riskScore >= 30 ? "MEDIUM" : "LOW";

    setReport({ riskScore, level, successCount, totalDuration });
    pushLog(`REPORT: Full analysis complete in ${(totalDuration / 1000).toFixed(1)}s`, "success");
    pushLog(`REPORT: Risk score ${riskScore}/100 (${level}) — ${totalFindings} total findings`, "warning");
    incrementScans();
    addThreats(totalFindings);
    setRunning(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300 tabular-nums">
          <span className="text-slate-400">SCANS: <strong className="text-slate-100">{telemetry.counts.scans}</strong></span>
          <span className="text-white/20">|</span>
          <span className="text-slate-400">THREATS: <strong className="text-amber-300">{telemetry.counts.threats}</strong></span>
          <span className="text-white/20">|</span>
          <span className="text-slate-400">AUDITS: <strong className="text-cyan-300">{telemetry.counts.audits}</strong></span>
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
      
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="mb-2 text-3xl font-bold text-white lg:text-4xl">
          Deep Target <span className="gradient-cyan">Analysis</span>
        </h1>
        <p className="mb-6 text-sm text-[var(--cipher-muted)]">
          Run {MODULES.length} OSINT modules in parallel and assemble a unified intelligence report.
        </p>

        {/* Search */}
        <div className="relative mx-auto max-w-2xl">
          <div
            className="absolute -inset-1 rounded-xl blur-md opacity-30 transition-opacity"
            style={{ background: "linear-gradient(90deg, #06B6D4, #A78BFA)" }}
          />
          <div className="relative flex items-center rounded-xl border border-[var(--cipher-border)] bg-[var(--cipher-surface)] p-2 shadow-2xl">
            <Search className="ml-3 h-5 w-5 text-[var(--cipher-muted)]" />
            <input
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && startScan()}
              placeholder="Enter target domain..."
              className="flex-1 bg-transparent px-4 py-3 font-mono text-base text-white placeholder-[var(--cipher-muted)] focus:outline-none"
            />
            <button
              onClick={startScan}
              disabled={running || !target}
              className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-black transition-transform hover:scale-105 disabled:opacity-40"
            >
              {running ? <Activity className="h-4 w-4 animate-pulse" /> : <Zap className="h-4 w-4" />}
              {running ? "Analyzing..." : "Generate"}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Loading visualization */}
      <AnimatePresence>
        {running && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-8 flex flex-col items-center py-12"
          >
            <div className="relative mb-6 h-24 w-24">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-t-2 border-[#06B6D4]"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border-b-2 border-[#A78BFA]"
              />
              <Activity className="absolute inset-0 m-auto h-7 w-7 animate-pulse text-white" />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#06B6D4]">
              Executing {MODULES.length} modules in parallel
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary card */}
      {report && !running && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="gradient-card mb-6 overflow-hidden rounded-2xl p-6"
        >
          <div
            className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full blur-3xl"
            style={{
              background: report.riskScore > 60 ? "rgba(251,113,133,0.12)" : "rgba(34,211,238,0.10)",
            }}
          />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                ▸ Target Profile
              </div>
              <div className="font-mono text-2xl text-white md:text-3xl">{target}</div>
              <div className="mt-2 flex items-center gap-4 text-[11px] text-[var(--cipher-muted)]">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {(report.totalDuration / 1000).toFixed(1)}s
                </span>
                <span className="flex items-center gap-1">
                  <Server className="h-3 w-3" /> {report.successCount}/{MODULES.length} modules OK
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="h-3 w-3" /> {results.reduce((a, b) => a + b.findings, 0)} findings
                </span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                  Risk Score
                </div>
                <div
                  className={cn(
                    "text-4xl font-bold md:text-5xl",
                    report.riskScore > 60 ? "text-rose-400" : "text-amber-400"
                  )}
                  style={{
                    textShadow:
                      report.riskScore > 60
                        ? "0 0 30px rgba(251,113,133,0.5)"
                        : "0 0 30px rgba(251,191,36,0.4)",
                  }}
                >
                  {report.riskScore}
                  <span className="text-base text-[var(--cipher-muted)]">/100</span>
                </div>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                  Threat Level
                </div>
                <div
                  className={cn(
                    "text-lg font-bold md:text-xl",
                    report.level === "CRITICAL"
                      ? "gradient-aurora-static"
                      : report.level === "HIGH"
                        ? "text-amber-400"
                        : "text-emerald-400"
                  )}
                >
                  {report.level}
                </div>
              </div>
            </div>
          </div>
          {/* Risk progress bar */}
          <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full"
              style={{
                background:
                  report.riskScore > 60
                    ? "linear-gradient(90deg, #FBBF24, #FB7185, #F43F5E)"
                    : "linear-gradient(90deg, #34D399, #22D3EE, #FBBF24)",
                boxShadow:
                  report.riskScore > 60
                    ? "0 0 12px rgba(251,113,133,0.6)"
                    : "0 0 12px rgba(251,191,36,0.5)",
              }}
              initial={{ width: 0 }}
              animate={{ width: `${report.riskScore}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}

      {/* Module results grid */}
      {(results.length > 0 || running) && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {results.map((r, idx) => (
            <ModuleResultCard key={r.id} result={r} delay={idx * 0.04} />
          ))}
        </div>
      )}

      {results.length === 0 && !running && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="mb-6 opacity-10"
          >
            <FileText className="h-16 w-16" />
          </motion.div>
          <h3 className="mb-2 text-lg font-semibold text-white">No reports yet</h3>
          <p className="max-w-md text-sm text-[var(--cipher-muted)]">
            Enter a target domain above and CIPHER will execute {MODULES.length} OSINT modules in
            parallel, generating a unified intelligence report.
          </p>
        </div>
      )}
    </div>
  );
}

function ModuleResultCard({ result, delay }: { result: ModuleResult; delay: number }) {
  const [expanded, setExpanded] = useState(false);

  const statusMeta: Record<ModuleResult["status"], { color: string; icon: typeof CheckCircle2; label: string }> = {
    pending: { color: "#6E7BA3", icon: Clock, label: "Pending" },
    running: { color: "#22D3EE", icon: Loader2, label: "Running" },
    success: { color: "#34D399", icon: CheckCircle2, label: "OK" },
    failed: { color: "#FB7185", icon: XCircle, label: "Failed" },
  };
  const meta = statusMeta[result.status];
  const Icon = meta.icon;
  const hasOutput = result.output && result.output.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 20 }}
      className="gradient-card spotlight-card group relative overflow-hidden rounded-xl"
      style={{
        borderColor: result.status === "failed" ? "rgba(251,113,133,0.3)" : undefined,
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute left-0 top-0 h-[1px] w-full opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${meta.color}, transparent)` }}
      />
      {/* Glow when running */}
      {result.status === "running" && (
        <motion.div
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl"
          style={{ background: `${meta.color}40` }}
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      <div
        className="flex items-center justify-between border-b border-[var(--cipher-border)] px-4 py-3"
        style={{
          background: `linear-gradient(135deg, ${meta.color}10, transparent)`,
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg border"
            style={{ background: `${meta.color}15`, borderColor: `${meta.color}30` }}
          >
            <Icon
              className={cn("h-3.5 w-3.5", result.status === "running" && "animate-spin")}
              style={{ color: meta.color }}
            />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            {result.name}
          </span>
        </div>
        <div className="flex items-center gap-2.5 font-mono text-[10px] text-[var(--cipher-muted)]">
          {result.duration !== undefined && (
            <span className="tabular-nums">{result.duration}ms</span>
          )}
          {result.findings > 0 && (
            <span
              className="rounded px-1.5 py-0.5 font-bold"
              style={{
                background: result.findings > 2 ? "rgba(251,113,133,0.15)" : "rgba(251,191,36,0.15)",
                color: result.findings > 2 ? "#FB7185" : "#FBBF24",
              }}
            >
              {result.findings} findings
            </span>
          )}
          <span
            className="rounded px-1.5 py-0.5 font-bold uppercase"
            style={{ background: `${meta.color}15`, color: meta.color }}
          >
            {meta.label}
          </span>
        </div>
      </div>

      {hasOutput && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="block w-full px-4 py-3 text-left transition-colors hover:bg-white/[0.02]"
        >
          <pre
            className={cn(
              "whitespace-pre-wrap break-all font-mono text-[11px] leading-relaxed text-[var(--cipher-muted)] transition-all",
              !expanded && "max-h-16 overflow-hidden"
            )}
            dir="ltr"
          >
            {result.output}
          </pre>
          <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px]" style={{ color: meta.color }}>
            <span>{expanded ? "− Collapse" : "+ Expand"}</span>
          </div>
        </button>
      )}

      {!hasOutput && result.status === "pending" && (
        <div className="px-4 py-3">
          <div className="h-1 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full"
              style={{ background: meta.color }}
              animate={{ width: ["0%", "100%", "0%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
