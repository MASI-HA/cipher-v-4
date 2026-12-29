"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  RefreshCw,
  Search,
  ShieldAlert,
} from "lucide-react";

interface ModuleFinding {
  id: string;
  module: "WHOIS" | "DNS RECORDS" | "SSL / TLS" | "HTTP HEADERS";
  runtimeMs: number;
  findingsCount: number;
  status: "OK" | "WARN";
  summary: string;
  details: string[];
}

const SAMPLE_FINDINGS: ModuleFinding[] = [
  {
    id: "whois",
    module: "WHOIS",
    runtimeMs: 287,
    findingsCount: 7,
    status: "OK",
    summary:
      "Domain: target-corp.com · Registrar: GoDaddy.com, LLC · Created: 2014-03-12",
    details: [
      "Name servers: ns1.target-corp.com, ns2.target-corp.com",
      "DNSSEC: unsigned (potential spoofing surface)",
      "Expiration window: > 180 days remaining",
    ],
  },
  {
    id: "dns",
    module: "DNS RECORDS",
    runtimeMs: 184,
    findingsCount: 7,
    status: "OK",
    summary:
      "[A] target-corp.com -> 203.0.113.42 · [MX] 10 mail.target-corp.com",
    details: [
      "SPF record present; DMARC policy set to p=quarantine",
      "CAA restricts issuance to DigiCert & Let's Encrypt",
      "Wildcard TXT verification record detected",
    ],
  },
  {
    id: "tls",
    module: "SSL / TLS",
    runtimeMs: 142,
    findingsCount: 4,
    status: "WARN",
    summary:
      "TLS 1.3 enabled · Legacy TLS 1.1 handshake rejected · SAN matched",
    details: ["Cipher suite: TLS_AES_256_GCM_SHA384", "OCSP stapling active"],
  },
  {
    id: "headers",
    module: "HTTP HEADERS",
    runtimeMs: 96,
    findingsCount: 5,
    status: "WARN",
    summary: "HSTS active · Missing Permissions-Policy on /api/v2 endpoints",
    details: [
      "X-Frame-Options: SAMEORIGIN",
      "Content-Security-Policy: strict-dynamic configured",
    ],
  },
];

export function ReportsView() {
  const [target, setTarget] = useState("target-corp.com");
  const [query, setQuery] = useState("");
  const [running, setRunning] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_FINDINGS;
    return SAMPLE_FINDINGS.filter(
      (f) =>
        f.module.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q) ||
        f.details.some((d) => d.toLowerCase().includes(q)),
    );
  }, [query]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setRunning(true);
    window.setTimeout(() => setRunning(false), 650);
  };

  const handleCopy = async (item: ModuleFinding) => {
    try {
      await navigator.clipboard.writeText(`${item.module}: ${item.summary}`);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 1300);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-4 pb-8 font-sans text-slate-100">
      {/* Hero & Scan Bar */}
      <section className="soc-panel px-6 py-7 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">
          <FileText className="h-3 w-3" />
          Intel Reports
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Deep Target Analysis
        </h1>
        <p className="mx-auto mt-1.5 max-w-xl text-sm text-slate-400">
          Run 10 intel modules in parallel and assemble a unified intelligence
          report.
        </p>

        <form
          onSubmit={handleGenerate}
          className="mx-auto mt-6 flex max-w-2xl flex-col gap-2.5 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="target-corp.com"
              className="h-11 w-full rounded-xl border border-white/12 bg-[#060a10] pl-10 pr-4 font-mono text-sm text-white outline-none transition focus:border-cyan-400/50"
            />
          </div>
          <button
            type="submit"
            disabled={running}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${running ? "animate-spin" : ""}`} />
            {running ? "Scanning..." : "Generate"}
          </button>
        </form>
      </section>

      {/* Target Profile & Risk Score */}
      <section className="soc-panel flex flex-col justify-between gap-4 px-6 py-5 lg:flex-row lg:items-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Target Profile
          </div>
          <div className="mt-1 font-mono text-2xl font-semibold text-white">
            {target || "target-corp.com"}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
            <span className="text-emerald-300">2.4s runtime</span>
            <span>10/10 modules OK</span>
            <span className="text-amber-300">31 findings</span>
          </div>
        </div>

        <div className="flex items-center gap-6 rounded-xl border border-rose-400/25 bg-rose-500/[0.06] px-5 py-3.5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Risk Score
            </div>
            <div className="mt-0.5 font-mono text-3xl font-bold tabular-nums text-rose-300">
              91
              <span className="text-base font-normal text-slate-400">/100</span>
            </div>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Threat Level
            </div>
            <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-rose-300">
              <ShieldAlert className="h-4 w-4" />
              CRITICAL
            </div>
          </div>
        </div>
      </section>

      {/* Module Findings */}
      <section className="soc-panel overflow-hidden">
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5 sm:flex-row sm:items-center">
          <div className="text-sm font-semibold text-white">
            Module Findings ({filtered.length})
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter WHOIS, DNS, SSL..."
              className="h-8 w-full rounded-lg border border-white/10 bg-[#060a10] pl-8 pr-3 font-mono text-xs text-slate-200 outline-none focus:border-cyan-400/40"
            />
          </div>
        </div>

        <div className="grid gap-3 p-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isOpen = !!expanded[item.id];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#070b11]/85 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="font-mono text-xs font-semibold text-white">
                        {item.module}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[10px]">
                      <span className="text-slate-400">{item.runtimeMs}ms</span>
                      <span className="rounded border border-rose-400/30 bg-rose-500/15 px-1.5 py-0.5 text-rose-200">
                        {item.findingsCount} findings
                      </span>
                      <span
                        className={`rounded border px-1.5 py-0.5 ${
                          item.status === "OK"
                            ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-200"
                            : "border-amber-400/30 bg-amber-500/15 text-amber-200"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 font-mono text-xs text-slate-300">
                    {item.summary}
                  </p>

                  {isOpen && (
                    <ul className="mt-3 space-y-1.5 border-t border-white/[0.06] pt-2.5 font-mono text-[11px] text-slate-400">
                      {item.details.map((d) => (
                        <li key={d}>· {d}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-xs text-slate-400">
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [item.id]: !isOpen }))
                    }
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                    {isOpen ? "Collapse" : "Expand"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedId === item.id ? "Copied" : "Copy"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
