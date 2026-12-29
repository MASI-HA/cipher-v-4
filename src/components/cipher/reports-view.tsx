"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  FileText,
  Radar,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

interface ReportModule {
  id: string;
  title: string;
  durationMs: number;
  findings: number;
  status: "OK" | "WARN";
  preview: string;
  details: string[];
}

const BASE_MODULES: ReportModule[] = [
  {
    id: "whois",
    title: "WHOIS",
    durationMs: 2076,
    findings: 7,
    status: "OK",
    preview:
      "Domain: target-corp.com · Registrar: GoDaddy.com, LLC · Created: 2014-03-12",
    details: [
      "Expires: 2027-03-12",
      "DNSSEC: unsigned",
      "Name servers: ns1.edge-dns.net, ns2.edge-dns.net",
    ],
  },
  {
    id: "dns",
    title: "DNS RECORDS",
    durationMs: 916,
    findings: 7,
    status: "OK",
    preview:
      "[A] target-corp.com -> 203.0.113.42 · [MX] 10 mail.target-corp.com",
    details: [
      "[AAAA] 2001:db8:220:1:248:1893:25c8:1946",
      "[TXT] v=spf1 include:_spf.target-corp.com ~all",
      '[CAA] 0 issue "letsencrypt.org"',
    ],
  },
  {
    id: "subdomains",
    title: "SUBDOMAINS",
    durationMs: 3650,
    findings: 2,
    status: "OK",
    preview:
      "Found 14 subdomains via crt.sh: www.target-corp.com, api.target-corp.com",
    details: [
      "mail.target-corp.com (MX active)",
      "dev.target-corp.com (TLS 1.3)",
      "admin.target-corp.com (restricted)",
    ],
  },
  {
    id: "ssl",
    title: "SSL/TLS",
    durationMs: 1875,
    findings: 0,
    status: "OK",
    preview:
      "Host: target-corp.com · Protocol: TLSv1.3 · Issuer: Let's Encrypt R3",
    details: [
      "Cipher: TLS_AES_128_GCM_SHA256",
      "OCSP stapling: enabled",
      "HSTS max-age: 31536000; includeSubDomains",
    ],
  },
  {
    id: "headers",
    title: "HTTP HEADERS",
    durationMs: 1824,
    findings: 7,
    status: "OK",
    preview:
      "URL: https://target-corp.com · Status: 200 OK · Server: nginx/1.24.0",
    details: [
      "X-Content-Type-Options: nosniff",
      "X-Frame-Options: SAMEORIGIN",
      "Referrer-Policy: strict-origin-when-cross-origin",
    ],
  },
  {
    id: "ports",
    title: "PORT SCAN",
    durationMs: 4040,
    findings: 1,
    status: "OK",
    preview:
      "22/tcp open ssh (OpenSSH 8.9p1) · 80/tcp open http (nginx 1.24.0)",
    details: [
      "443/tcp open https",
      "8443/tcp filtered",
      "No exposed database ports detected",
    ],
  },
  {
    id: "tech",
    title: "TECH FINGERPRINT",
    durationMs: 2112,
    findings: 6,
    status: "OK",
    preview: "Edge CDN · React/Next.js frontend · WAF policy active",
    details: ["Compression: Brotli", "HTTP/2 & HTTP/3 negotiation enabled"],
  },
  {
    id: "cve",
    title: "CVE MATCH",
    durationMs: 2277,
    findings: 1,
    status: "WARN",
    preview: "1 advisory correlation flagged for edge build review",
    details: [
      "Severity: CRITICAL (requires patch verification)",
      "Recommended action: verify container base image digest",
    ],
  },
];

export function ReportsView() {
  const [target, setTarget] = useState("target-corp.com");
  const [activeTarget, setActiveTarget] = useState("target-corp.com");
  const [filter, setFilter] = useState("");
  const [generating, setGenerating] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = target.trim() || "target-corp.com";
    setGenerating(true);
    window.setTimeout(() => {
      setActiveTarget(clean);
      setGenerating(false);
    }, 600);
  };

  const modules = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return BASE_MODULES.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.preview.toLowerCase().includes(q),
    );
  }, [filter]);

  const totalFindings = useMemo(
    () => BASE_MODULES.reduce((acc, m) => acc + m.findings, 0),
    [],
  );

  const riskScore = useMemo(() => {
    const seed = activeTarget
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return 78 + (seed % 20);
  }, [activeTarget]);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (mod: ReportModule) => {
    const text = `${mod.title} (${activeTarget})\n${mod.preview}\n${mod.details.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(mod.id);
      window.setTimeout(() => setCopiedId(null), 1400);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="space-y-4 pb-8 font-sans text-slate-100">
      {/* Hero Generator Panel */}
      <section className="soc-panel px-5 py-7 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">
          <Sparkles className="h-3 w-3" />
          Intel Reports
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Deep Target <span className="text-cyan-300">Analysis</span>
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Run 10 OSINT modules in parallel and assemble a unified intelligence
          report.
        </p>

        <form
          onSubmit={handleGenerate}
          className="mx-auto mt-5 flex max-w-2xl flex-col gap-2.5 sm:flex-row"
        >
          <label className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
            <input
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="target-corp.com"
              className="h-11 w-full rounded-xl border border-white/12 bg-[#0b1117] pl-10 pr-4 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={generating}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${generating ? "animate-spin" : ""}`}
            />
            {generating ? "Running..." : "Generate"}
          </button>
        </form>
      </section>

      {/* Target Profile Summary */}
      <section className="soc-panel flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Target Profile
          </div>
          <h2 className="mt-1 font-mono text-2xl font-semibold text-white sm:text-3xl">
            {activeTarget}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Radar className="h-3.5 w-3.5 text-cyan-300" />
              2.4s runtime
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-emerald-300" />
              10/10 modules OK
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-300" />
              {totalFindings} findings
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Risk Score
            </div>
            <div className="font-mono text-4xl font-bold tabular-nums text-rose-400">
              {riskScore}
              <span className="text-base font-normal text-slate-400">/100</span>
            </div>
          </div>
          <div className="border-l border-white/10 pl-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Threat Level
            </div>
            <div className="mt-1 font-mono text-lg font-bold tracking-wider text-rose-400">
              {riskScore >= 85 ? "CRITICAL" : "HIGH"}
            </div>
          </div>
        </div>
      </section>

      {/* Module Filter Bar */}
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="text-xs font-medium text-slate-300">
          Module Findings ({modules.length})
        </div>
        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter WHOIS, DNS, SSL..."
            className="h-8 w-56 rounded-lg border border-white/10 bg-[#0b1117] pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
          />
        </label>
      </div>

      {/* 2-Column Module Cards */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {modules.map((mod) => {
          const isOpen = Boolean(expanded[mod.id]);
          const isCopied = copiedId === mod.id;
          return (
            <article key={mod.id} className="soc-panel p-4">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-white">
                    {mod.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="text-slate-400 tabular-nums">
                    {mod.durationMs}ms
                  </span>
                  <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300 tabular-nums">
                    {mod.findings} findings
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 ${
                      mod.status === "OK"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {mod.status}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                {mod.preview}
              </p>

              {isOpen && (
                <ul className="mt-3 space-y-1.5 rounded-lg border border-white/[0.06] bg-[#070c11] p-3 font-mono text-[11px] text-slate-300">
                  {mod.details.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              )}

              <div className="mt-3.5 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => toggleExpand(mod.id)}
                  className="inline-flex items-center gap-1 text-slate-400 transition hover:text-cyan-300"
                >
                  {isOpen ? (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" /> Collapse
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" /> Expand
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(mod)}
                  className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
