"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Download,
  Globe,
  Layers,
  Mail,
  Network,
  Play,
  Radar,
  Server,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";

type WorkspaceTab = "graph" | "intel" | "timeline" | "geo";

interface ModuleItem {
  id: string;
  label: string;
  riskWeight: number;
  icon: React.ElementType;
}

interface GraphNode {
  id: string;
  label: string;
  type: "domain" | "mail" | "ip" | "cve" | "host";
  risk: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  x: number;
  y: number;
  accent: string;
  ring: string;
  summary: string;
}

const MODULES: ModuleItem[] = [
  { id: "dns", label: "DNS & Domains", riskWeight: 8, icon: Globe },
  { id: "breach", label: "Emails & Breaches", riskWeight: 14, icon: Mail },
  { id: "sub", label: "Subdomain Enum", riskWeight: 11, icon: Network },
  { id: "intel", label: "Threat Intel", riskWeight: 19, icon: ShieldAlert },
  { id: "geo", label: "Geolocation", riskWeight: 6, icon: Radar },
];

const GRAPH_NODES: GraphNode[] = [
  {
    id: "root",
    label: "target-corp.com",
    type: "domain",
    risk: "MEDIUM",
    x: 56,
    y: 54,
    accent: "text-cyan-300",
    ring: "border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_28px_rgba(34,211,238,0.22)]",
    summary: "Primary apex domain · WHOIS verified · 14 subdomains mapped.",
  },
  {
    id: "dev",
    label: "dev.target-corp.com",
    type: "host",
    risk: "HIGH",
    x: 47,
    y: 26,
    accent: "text-amber-300",
    ring: "border-amber-400/50 bg-amber-400/10 shadow-[0_0_24px_rgba(251,191,36,0.18)]",
    summary: "Staging ingress exposed on TLS 1.2 · Verbose headers detected.",
  },
  {
    id: "admin-mail",
    label: "admin@target-corp.com",
    type: "mail",
    risk: "HIGH",
    x: 68,
    y: 18,
    accent: "text-sky-300",
    ring: "border-sky-400/50 bg-sky-400/10 shadow-[0_0_24px_rgba(56,189,248,0.18)]",
    summary: "Referenced in 2 historic credential dumps · MFA enforced.",
  },
  {
    id: "cve",
    label: "CVE-2024-3094",
    type: "cve",
    risk: "CRITICAL",
    x: 78,
    y: 38,
    accent: "text-rose-300",
    ring: "border-rose-400/50 bg-rose-400/10 shadow-[0_0_26px_rgba(251,113,133,0.22)]",
    summary:
      "Advisory correlation on edge build pipeline · Patch verification pending.",
  },
  {
    id: "ip",
    label: "203.0.113.42",
    type: "ip",
    risk: "MEDIUM",
    x: 71,
    y: 69,
    accent: "text-emerald-300",
    ring: "border-emerald-400/50 bg-emerald-400/10 shadow-[0_0_24px_rgba(52,211,153,0.18)]",
    summary: "ASN 64512 · 4 open ports (80, 443, 8443, 22) · Geo: EU-West.",
  },
  {
    id: "mail",
    label: "mail.target-corp.com",
    type: "mail",
    risk: "LOW",
    x: 36,
    y: 56,
    accent: "text-indigo-300",
    ring: "border-indigo-400/50 bg-indigo-400/10 shadow-[0_0_22px_rgba(129,140,248,0.18)]",
    summary: "SPF, DKIM, and DMARC strict policy active.",
  },
  {
    id: "admin-sub",
    label: "admin.target-corp.com",
    type: "host",
    risk: "CRITICAL",
    x: 45,
    y: 83,
    accent: "text-rose-300",
    ring: "border-rose-400/50 bg-rose-400/10 shadow-[0_0_24px_rgba(251,113,133,0.2)]",
    summary: "Restricted control plane · Rate limiting active.",
  },
  {
    id: "api",
    label: "api.target-corp.com",
    type: "host",
    risk: "MEDIUM",
    x: 66,
    y: 88,
    accent: "text-violet-300",
    ring: "border-violet-400/50 bg-violet-400/10 shadow-[0_0_22px_rgba(167,139,250,0.18)]",
    summary: "GraphQL & REST gateway · 128 req/s baseline.",
  },
];

const EDGES: Array<[string, string]> = [
  ["root", "dev"],
  ["root", "admin-mail"],
  ["root", "cve"],
  ["root", "ip"],
  ["root", "mail"],
  ["root", "admin-sub"],
  ["root", "api"],
  ["dev", "cve"],
  ["ip", "api"],
];

export function WorkspaceView() {
  const [tab, setTab] = useState<WorkspaceTab>("graph");
  const [codename, setCodename] = useState("");
  const [target, setTarget] = useState("divar.ir");
  const [enabledModules, setEnabledModules] = useState<string[]>([
    "dns",
    "breach",
    "sub",
    "intel",
    "geo",
  ]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("root");
  const [scanning, setScanning] = useState(false);
  const [lastRun, setLastRun] = useState("Ready · Baseline loaded");

  const riskScore = useMemo(() => {
    const base = 9;
    const sum = MODULES.filter((m) => enabledModules.includes(m.id)).reduce(
      (acc, m) => acc + m.riskWeight,
      0,
    );
    return Math.min(99, base + sum);
  }, [enabledModules]);

  const selectedNode =
    GRAPH_NODES.find((n) => n.id === selectedNodeId) ?? GRAPH_NODES[0];

  const toggleModule = (id: string) => {
    setEnabledModules((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleLaunchScan = () => {
    setScanning(true);
    setLastRun(
      `Running ${enabledModules.length} modules on ${target || "target"}...`,
    );
    window.setTimeout(() => {
      setScanning(false);
      setLastRun(
        `Completed · ${codename.trim() || "OP-CIPHER"} against ${target || "target"}`,
      );
    }, 900);
  };

  const handleExport = () => {
    const payload = {
      operation: codename.trim() || "OP-CIPHER",
      target,
      riskScore,
      modules: enabledModules,
      selectedNode: selectedNode.label,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(target || "investigation").replace(/[^a-z0-9.-]/gi, "_")}-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderNodeIcon = (type: GraphNode["type"]) => {
    switch (type) {
      case "mail":
        return <Mail className="h-4 w-4" />;
      case "ip":
        return <Server className="h-4 w-4" />;
      case "cve":
        return <ShieldAlert className="h-4 w-4" />;
      case "host":
        return <Terminal className="h-4 w-4" />;
      default:
        return <Globe className="h-4 w-4" />;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-3.5 pb-8 font-sans text-slate-100 lg:grid-cols-12">
      {/* Left: New Investigation Config */}
      <aside className="soc-panel flex flex-col justify-between p-4 lg:col-span-3">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <h2 className="text-sm font-semibold text-white">
                New Investigation
              </h2>
            </div>
            <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
              {enabledModules.length}/{MODULES.length}
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Project Name
            </label>
            <input
              value={codename}
              onChange={(e) => setCodename(e.target.value)}
              placeholder="Operation Codename"
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0b1117] px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Target
            </label>
            <input
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="example.com"
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0b1117] px-3 font-mono text-xs text-cyan-200 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Modules
            </div>
            <div className="space-y-1.5">
              {MODULES.map((mod) => {
                const Icon = mod.icon;
                const active = enabledModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                      active
                        ? "border-cyan-400/35 bg-cyan-400/[0.08] text-white"
                        : "border-white/[0.06] bg-white/[0.015] text-slate-400 hover:border-white/15"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        className={`h-3.5 w-3.5 ${active ? "text-cyan-300" : "text-slate-500"}`}
                      />
                      {mod.label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? "bg-cyan-300" : "bg-slate-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={handleLaunchScan}
            disabled={scanning}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-teal-300 text-xs font-semibold text-slate-950 transition hover:brightness-110 disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {scanning ? "Scanning..." : "Launch Scan"}
          </button>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate">{lastRun}</span>
          </div>
        </div>
      </aside>

      {/* Main Canvas + Sub-Tabs */}
      <section className="soc-panel flex flex-col overflow-hidden lg:col-span-9">
        {/* Top Sub-Tab & Risk Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "graph", label: "Entity Graph", icon: Network },
                { id: "intel", label: "Threat Intel", icon: ShieldAlert },
                { id: "timeline", label: "Timeline", icon: Activity },
                { id: "geo", label: "Geospatial", icon: Globe },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border border-cyan-400/35 bg-cyan-400/15 text-cyan-200"
                      : "border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1117] px-3 py-1.5 text-xs">
              <span className="font-mono text-[10px] text-slate-400">RISK</span>
              <span className="font-mono font-semibold tabular-nums text-white">
                {riskScore}/100
              </span>
              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all"
                  style={{ width: `${riskScore}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleExport}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 text-xs font-medium text-emerald-200 transition hover:bg-emerald-400/20"
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* Active View Body */}
        {tab === "graph" && (
          <div className="relative flex min-h-[470px] flex-1 flex-col justify-between bg-[#05080c]">
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 58% 52%, rgba(34,211,238,0.14), transparent 55%), radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 22px 22px",
              }}
            />

            {/* SVG Edges */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full">
              {EDGES.map(([fromId, toId]) => {
                const a = GRAPH_NODES.find((n) => n.id === fromId);
                const b = GRAPH_NODES.find((n) => n.id === toId);
                if (!a || !b) return null;
                const highlighted =
                  selectedNodeId === fromId || selectedNodeId === toId;
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={`${a.x}%`}
                    y1={`${a.y}%`}
                    x2={`${b.x}%`}
                    y2={`${b.y}%`}
                    stroke={
                      highlighted
                        ? "rgba(34,211,238,0.55)"
                        : "rgba(148,163,184,0.22)"
                    }
                    strokeWidth={highlighted ? 1.8 : 1}
                    strokeDasharray={highlighted ? undefined : "4 4"}
                  />
                );
              })}
            </svg>

            {/* Interactive Nodes */}
            {GRAPH_NODES.map((node) => {
              const isSelected = node.id === selectedNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 transition ${
                    isSelected ? "scale-105" : "hover:scale-105"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${node.ring} ${node.accent} ${
                      isSelected ? "ring-2 ring-cyan-300/70" : ""
                    }`}
                  >
                    {renderNodeIcon(node.type)}
                  </div>
                  <span className="rounded bg-[#080d12]/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-200 border border-white/10 whitespace-nowrap">
                    {node.label}
                  </span>
                </button>
              );
            })}

            {/* Bottom Legend & Inspector */}
            <div className="relative z-10 mt-auto flex flex-col gap-2.5 p-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Click any node to inspect · Target: {target || "unassigned"}
              </div>

              <div className="soc-panel max-w-md px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono font-semibold ${selectedNode.accent}`}
                  >
                    {selectedNode.label}
                  </span>
                  <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {selectedNode.risk}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">
                  {selectedNode.summary}
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === "intel" && (
          <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
            {[
              {
                id: "CVE-2024-3094",
                sev: "CRITICAL",
                desc: "Edge supply-chain advisory correlated with staging artifact.",
              },
              {
                id: "DMARC-AUDIT",
                sev: "LOW",
                desc: "Mail authentication records properly configured on apex domain.",
              },
              {
                id: "TLS-CIPHER",
                sev: "MEDIUM",
                desc: "Legacy cipher suite observed on secondary subdomain.",
              },
              {
                id: "BREACH-IDX",
                sev: "HIGH",
                desc: "2 administrative addresses appeared in historical OSINT dumps.",
              },
            ].map((item) => (
              <div key={item.id} className="soc-panel p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-white">
                    {item.id}
                  </span>
                  <span className="rounded border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                    {item.sev}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "timeline" && (
          <div className="space-y-3 p-4">
            {[
              [
                "14:50",
                "Passive DNS & CT logs enumerated for " + (target || "target"),
              ],
              [
                "14:52",
                "Email breach correlation completed across 5 OSINT indices",
              ],
              [
                "14:54",
                `Risk score synthesized at ${riskScore}/100 with ${enabledModules.length} active modules`,
              ],
            ].map(([time, text]) => (
              <div
                key={time}
                className="soc-panel flex items-center gap-3 px-4 py-3 text-xs"
              >
                <span className="font-mono text-cyan-300">{time}</span>
                <Layers className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-slate-200">{text}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "geo" && (
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
            {[
              ["Primary Edge", "EU-West · 203.0.113.42", "18ms RTT"],
              ["DNS Resolver", "Anycast Global", "11ms RTT"],
              ["Mail Relay", "Verified MX Cluster", "24ms RTT"],
            ].map(([title, sub, rtt]) => (
              <div key={title} className="soc-panel p-4">
                <div className="text-xs text-slate-400">{title}</div>
                <div className="mt-1.5 font-mono text-sm font-semibold text-white">
                  {sub}
                </div>
                <div className="mt-2 font-mono text-[11px] text-emerald-300">
                  {rtt}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
