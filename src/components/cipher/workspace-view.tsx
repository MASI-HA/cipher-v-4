"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderPlus,
  Network,
  Clock,
  MapPin,
  Download,
  Loader2,
  CheckCircle2,
  ShieldAlert,
  AlertTriangle,
  Globe,
  Server,
  Building2,
  Folder,
  Mail,
  Shield,
  Database,
  Cpu,
  X,
  type LucideIcon,
} from "lucide-react";
import { ENTITY_GRAPH, THREAT_INTEL, TIMELINE, GEO_MARKERS } from "@/lib/cipher-data";
import { useCipherStore } from "@/lib/cipher-store";
import { cn } from "@/lib/utils";
import { RealWorldMap } from "./real-world-map";

const ICONS: Record<string, LucideIcon> = {
  domain: Globe,
  ip: Server,
  org: Building2,
  subdomain: Folder,
  email: Mail,
  vulnerability: Shield,
  cve: ShieldAlert,
  source: Database,
};

const SOURCES = [
  "DNS & Domains",
  "Emails & Breaches",
  "Subdomain Enum",
  "Threat Intel",
  "Geolocation",
];

type Tab = "graph" | "intel" | "timeline" | "geo";

export function WorkspaceView() {
  const { pushLog, incrementScans, addThreats } = useCipherStore();
  const [target, setTarget] = useState("");
  const [project, setProject] = useState("");
  const [selectedSources, setSelectedSources] = useState<string[]>([
    "DNS & Domains",
    "Subdomain Enum",
    "Threat Intel",
  ]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>("graph");
  const [data, setData] = useState<{
    risk_score: number;
    graph: typeof ENTITY_GRAPH;
    threat_intel: typeof THREAT_INTEL;
    timeline: typeof TIMELINE;
    map: typeof GEO_MARKERS;
  } | null>(null);

  const toggleSource = (s: string) =>
    setSelectedSources((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const start = async () => {
    if (!target) return;
    setRunning(true);
    setData(null);
    setProgress(0);
    pushLog(`WORKSPACE: Initiating investigation on ${target}`, "exec", `شروع تحقیق روی ${target}`);

    // Simulate progress + logs
    const steps = [
      "Resolving WHOIS records...",
      "Querying DNS (A, MX, TXT, NS)...",
      "Enumerating subdomains via crt.sh...",
      "Cross-referencing threat-intel feeds...",
      "Correlating entity graph...",
      "Mapping geolocation...",
    ];
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 500));
      pushLog(`WORKSPACE: ${steps[i]}`, "info");
      setProgress(((i + 1) / steps.length) * 100);
    }

    pushLog("WORKSPACE: Investigation complete", "success", "تحقیق کامل شد");
    incrementScans();
    addThreats(3);
    setData({
      risk_score: 67,
      graph: ENTITY_GRAPH,
      threat_intel: THREAT_INTEL,
      timeline: TIMELINE,
      map: GEO_MARKERS,
    });
    setActiveTab("graph");
    setRunning(false);
  };

  const exportReport = () => {
    if (!data) return;
    const html = `<!DOCTYPE html><html><head><title>CIPHER Report — ${target}</title></head><body>
<h1>OSINT Investigation Report</h1>
<p>Target: ${target}</p>
<p>Risk Score: ${data.risk_score}/100</p>
<h2>Threat Intel</h2><ul>${data.threat_intel.map((t) => `<li>${t.type} — ${t.detail}</li>`).join("")}</ul>
<h2>Timeline</h2><ul>${data.timeline.map((t) => `<li>${t.date}: ${t.event}</li>`).join("")}</ul>
</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CIPHER_Report_${target}.html`;
    a.click();
  };

  const TABS: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
    { id: "graph", label: "Entity Graph", icon: Network },
    { id: "intel", label: "Threat Intel", icon: ShieldAlert },
    { id: "timeline", label: "Timeline", icon: Clock },
    { id: "geo", label: "Geospatial", icon: MapPin },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 overflow-hidden">
        {/* Left config panel */}
        <aside className="hidden w-72 shrink-0 border-r border-[var(--cipher-border)] bg-[var(--cipher-surface)]/40 p-5 md:block">
          <div className="mb-5 flex items-center gap-2">
            <FolderPlus className="h-5 w-5 text-[#06B6D4]" />
            <h2 className="text-sm font-bold text-white">New Investigation</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                Project Name
              </label>
              <input
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder="Operation Codename"
                className="w-full rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] px-3 py-2 text-sm text-white placeholder-[var(--cipher-muted)] focus:outline-none focus:border-[#06B6D4]"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                Target
              </label>
              <input
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="example.com"
                className="w-full rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] px-3 py-2 font-mono text-sm text-white placeholder-[var(--cipher-muted)] focus:outline-none focus:border-[#06B6D4]"
              />
            </div>
            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
                Modules
              </label>
              <div className="space-y-1.5">
                {SOURCES.map((s) => {
                  const sel = selectedSources.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => toggleSource(s)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg border p-2 text-[11px] transition-colors",
                        sel
                          ? "border-[#06B6D4]/40 bg-[#06B6D4]/10 text-white"
                          : "border-[var(--cipher-border)] bg-[var(--cipher-elevated)] text-[var(--cipher-muted)] hover:text-white"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-3 w-3 items-center justify-center rounded border",
                          sel ? "border-[#06B6D4] bg-[#06B6D4] text-black" : "border-[var(--cipher-muted)]"
                        )}
                      >
                        {sel && <CheckCircle2 className="h-2 w-2" />}
                      </div>
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={start}
              disabled={running || !target}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] py-2.5 text-sm font-bold text-black transition-all hover:brightness-110 disabled:opacity-40"
              style={{ boxShadow: "0 0 18px -6px #06B6D4" }}
            >
              {running ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {running ? "Scanning..." : "Launch Scan"}
            </button>

            {running && (
              <div>
                <div className="mb-1 flex justify-between font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
                  <span>Progress</span>
                  <span>{progress.toFixed(0)}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full bg-[#06B6D4]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header with tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cipher-border)] bg-[var(--cipher-surface)]/40 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-2 md:hidden">
              <FolderPlus className="h-4 w-4 text-[#06B6D4]" />
              <input
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="target.com"
                className="rounded border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] px-2 py-1 font-mono text-xs text-white"
              />
              <button
                onClick={start}
                disabled={running || !target}
                className="rounded bg-[#06B6D4] px-3 py-1 text-xs font-bold text-black disabled:opacity-40"
              >
                Scan
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-[#06B6D4]/15 text-[#06B6D4]"
                        : "text-[var(--cipher-muted)] hover:text-white"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {data && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)] px-3 py-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
                    Risk
                  </span>
                  <span
                    className={cn(
                      "text-sm font-bold",
                      data.risk_score > 60 ? "text-rose-400" : "text-amber-400"
                    )}
                  >
                    {data.risk_score}/100
                  </span>
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/5">
                    <div
                      className={cn("h-full", data.risk_score > 60 ? "bg-rose-500" : "bg-amber-500")}
                      style={{ width: `${data.risk_score}%` }}
                    />
                  </div>
                </div>
                <button
                  onClick={exportReport}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400 transition-colors hover:bg-emerald-500/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export
                </button>
              </div>
            )}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-hidden p-6">
            {!data && !running && <EmptyState />}
            {running && <RunningState progress={progress} />}
            {data && !running && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  {activeTab === "graph" && <EntityGraph data={data.graph} />}
                  {activeTab === "intel" && <ThreatIntelList data={data.threat_intel} />}
                  {activeTab === "timeline" && <TimelineView data={data.timeline} />}
                  {activeTab === "geo" && <GeoView data={data.map} />}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center text-[var(--cipher-muted)]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="mb-6"
      >
        <Network className="h-16 w-16 opacity-20" />
      </motion.div>
      <h3 className="mb-2 text-lg font-semibold text-white">Ready for intelligence gathering</h3>
      <p className="max-w-md text-sm">
        Configure your target and modules on the left panel, then launch a multi-source OSINT scan.
      </p>
    </div>
  );
}

function RunningState({ progress }: { progress: number }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        className="mb-6 h-16 w-16 rounded-full border-2 border-[#06B6D4]/20 border-t-[#06B6D4]"
      />
      <h3 className="mb-2 font-mono text-sm uppercase tracking-widest text-[#06B6D4]">
        Running OSINT modules
      </h3>
      <p className="text-sm text-[var(--cipher-muted)]">{progress.toFixed(0)}% complete</p>
    </div>
  );
}

function EntityGraph({ data }: { data: typeof ENTITY_GRAPH }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<typeof data.nodes[0] | null>(null);
  const positionsRef = useRef<Record<string, { x: number; y: number; vx: number; vy: number; fixed: boolean }>>({});
  const rafRef = useRef<number>(0);
  const dragRef = useRef<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dimRef = useRef({ w: 0, h: 0 });
  const [positions, setPositions] = useState<Record<string, { x: number; y: number; vx: number; vy: number; fixed: boolean }>>({});

  // Initialize positions in a circle
  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      dimRef.current = { w, h };
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.3;
      const newPos: Record<string, { x: number; y: number; vx: number; vy: number; fixed: boolean }> = {};
      data.nodes.forEach((n, i) => {
        if (n.id === "root") {
          newPos[n.id] = { x: cx, y: cy, vx: 0, vy: 0, fixed: true };
        } else {
          const a = (i / data.nodes.length) * 2 * Math.PI;
          newPos[n.id] = {
            x: cx + Math.cos(a) * r,
            y: cy + Math.sin(a) * r,
            vx: 0,
            vy: 0,
            fixed: false,
          };
        }
      });
      positionsRef.current = newPos;
      setPositions(newPos);
    };
    update();
    const obs = new ResizeObserver(update);
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [data]);

  // Force simulation loop
  useEffect(() => {
    let frameCount = 0;
    const simulate = () => {
      const pos = positionsRef.current;
      const { w, h } = dimRef.current;
      if (!w || !h || Object.keys(pos).length === 0) {
        rafRef.current = requestAnimationFrame(simulate);
        return;
      }
      const cx = w / 2;
      const cy = h / 2;

      // Repulsion between all nodes
      const nodeIds = Object.keys(pos);
      for (let i = 0; i < nodeIds.length; i++) {
        for (let j = i + 1; j < nodeIds.length; j++) {
          const a = pos[nodeIds[i]];
          const b = pos[nodeIds[j]];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist2 = dx * dx + dy * dy + 0.01;
          const dist = Math.sqrt(dist2);
          const force = 8000 / dist2;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          if (!a.fixed) { a.vx -= fx; a.vy -= fy; }
          if (!b.fixed) { b.vx += fx; b.vy += fy; }
        }
      }

      // Attraction along edges (springs)
      data.links.forEach((link) => {
        const a = pos[link.source];
        const b = pos[link.target];
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy + 0.01);
        const targetDist = 140;
        const force = (dist - targetDist) * 0.04;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        if (!a.fixed) { a.vx += fx; a.vy += fy; }
        if (!b.fixed) { b.vx -= fx; b.vy -= fy; }
      });

      // Centering force (pull toward center)
      Object.values(pos).forEach((p) => {
        if (p.fixed) return;
        p.vx += (cx - p.x) * 0.005;
        p.vy += (cy - p.y) * 0.005;
      });

      // Update positions with damping
      Object.values(pos).forEach((p) => {
        if (p.fixed) return;
        p.vx *= 0.85;
        p.vy *= 0.85;
        p.x += p.vx;
        p.y += p.vy;
        // Boundary
        const margin = 60;
        p.x = Math.max(margin, Math.min(w - margin, p.x));
        p.y = Math.max(margin, Math.min(h - margin, p.y));
      });

      // Sync to state every 2 frames for re-render
      frameCount++;
      if (frameCount % 2 === 0) {
        // Shallow copy to trigger re-render
        setPositions({ ...pos });
      }
      rafRef.current = requestAnimationFrame(simulate);
    };
    rafRef.current = requestAnimationFrame(simulate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [data]);

  // Drag handlers
  const onNodeMouseDown = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    dragRef.current = id;
    if (positionsRef.current[id]) {
      positionsRef.current[id].fixed = true;
    }
  };
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dragRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const p = positionsRef.current[dragRef.current];
      if (!p) return;
      p.x = e.clientX - rect.left;
      p.y = e.clientY - rect.top;
      p.vx = 0;
      p.vy = 0;
    };
    const onUp = () => {
      if (dragRef.current && positionsRef.current[dragRef.current]) {
        if (dragRef.current !== "root") {
          positionsRef.current[dragRef.current].fixed = false;
        }
      }
      dragRef.current = null;
                  setDraggingId(null);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-black/40"
    >
      <div className="cyber-grid-sm absolute inset-0 opacity-50" />

      {/* Radar sweep */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(34,211,238,0.05) 60deg, transparent 120deg)",
        }}
      />

      {/* SVG links with curved Bezier */}
      <svg className="absolute inset-0 h-full w-full pointer-events-none">
        <defs>
          <linearGradient id="link-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </linearGradient>
          <filter id="link-glow">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>
        {data.links.map((link, i) => {
          const s = positions[link.source];
          const t = positions[link.target];
          if (!s || !t) return null;
          // Curved path with control point offset
          const mx = (s.x + t.x) / 2;
          const my = (s.y + t.y) / 2;
          const dx = t.x - s.x;
          const dy = t.y - s.y;
          const len = Math.sqrt(dx * dx + dy * dy);
          const offset = 30;
          const perpX = -dy / (len || 1) * offset;
          const perpY = dx / (len || 1) * offset;
          const cx = mx + perpX;
          const cy = my + perpY;
          const path = `M ${s.x} ${s.y} Q ${cx} ${cy} ${t.x} ${t.y}`;
          const isHighlight = selected?.id === link.source || selected?.id === link.target;
          return (
            <g key={i}>
              {/* Base line */}
              <path
                d={path}
                fill="none"
                stroke={isHighlight ? "#22D3EE" : "#1E2128"}
                strokeWidth={isHighlight ? 2 : 1.2}
                opacity={isHighlight ? 0.6 : 0.4}
              />
              {/* Animated flow */}
              <motion.path
                d={path}
                fill="none"
                stroke="url(#link-grad)"
                strokeWidth={isHighlight ? 2.5 : 1.8}
                strokeDasharray="8 16"
                animate={{ strokeDashoffset: [0, -48] }}
                transition={{ duration: isHighlight ? 1.2 : 2, repeat: Infinity, ease: "linear" }}
                opacity={isHighlight ? 1 : 0.5}
              />
              {/* Moving particle along curve */}
              <motion.circle
                r={isHighlight ? 3 : 2}
                fill={isHighlight ? "#FFFFFF" : "#22D3EE"}
                style={{ filter: "drop-shadow(0 0 4px #22D3EE)" }}
              >
                <animateMotion
                  dur={`${isHighlight ? 2 : 3}s`}
                  repeatCount="indefinite"
                  path={path}
                />
              </motion.circle>
            </g>
          );
        })}
      </svg>

      {/* Nodes (draggable) */}
      {data.nodes.map((node, i) => {
        const p = positions[node.id];
        if (!p) return null;
        const isRoot = node.id === "root";
        const Icon = ICONS[node.type] ?? Cpu;
        const isSelected = selected?.id === node.id;
        const isDragging = draggingId === node.id;
        return (
          <motion.div
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.06, type: "spring", stiffness: 200, damping: 20 }}
            className="absolute flex cursor-grab flex-col items-center active:cursor-grabbing"
            style={{
              left: p.x,
              top: p.y,
              transform: "translate(-50%, -50%)",
              transition: isDragging ? "none" : undefined,
            }}
            onMouseDown={onNodeMouseDown(node.id)}
            onClick={(e) => {
              e.stopPropagation();
              setSelected(node);
            }}
          >
            {/* Pulsing glow */}
            <motion.div
              className="absolute inset-0 rounded-full blur-xl"
              style={{ background: node.color }}
              animate={{
                opacity: isSelected ? [0.4, 0.7, 0.4] : [0.2, 0.4, 0.2],
                scale: isSelected ? [1.2, 1.4, 1.2] : [1, 1.15, 1],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            {isRoot && (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-5 rounded-full border border-dashed opacity-40"
                  style={{ borderColor: node.color }}
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-7 rounded-full border border-dotted opacity-25"
                  style={{ borderColor: node.color }}
                />
              </>
            )}
            <motion.div
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.92 }}
              className={cn(
                "relative flex items-center justify-center rounded-full border-2 bg-[var(--cipher-surface)] backdrop-blur-md",
                isRoot ? "h-16 w-16" : "h-12 w-12"
              )}
              style={{
                borderColor: node.color,
                color: node.color,
                boxShadow: isSelected
                  ? `0 0 40px ${node.color}, 0 0 80px ${node.color}40`
                  : `0 0 16px ${node.color}60`,
              }}
            >
              <Icon className={isRoot ? "h-7 w-7" : "h-5 w-5"} />
              {/* Inner ring */}
              <div
                className="absolute inset-1 rounded-full border opacity-30"
                style={{ borderColor: node.color }}
              />
            </motion.div>
            <div
              className="mt-2 rounded-md border bg-[var(--cipher-surface)]/90 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-md"
              style={{ borderColor: isSelected ? node.color : "var(--cipher-border)" }}
            >
              {node.label}
            </div>
          </motion.div>
        );
      })}

      {/* Hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
        drag nodes to reposition · click to inspect
      </div>

      {/* Info panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute right-5 top-5 w-72 rounded-xl border bg-[var(--cipher-surface)]/95 p-4 backdrop-blur-xl"
            style={{ borderColor: `${selected.color}55` }}
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2" style={{ color: selected.color }}>
                {(() => {
                  const Icon = ICONS[selected.type] ?? Cpu;
                  return <Icon className="h-4 w-4" />;
                })()}
                <span className="text-sm font-bold text-white">{selected.label}</span>
              </div>
              <button onClick={() => setSelected(null)} className="text-[var(--cipher-muted)] hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div
              className="mb-2 inline-block rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
              style={{ background: `${selected.color}20`, color: selected.color }}
            >
              {selected.type}
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--cipher-muted)]">
              {selected.info}
            </p>
            {/* Connection count */}
            <div className="mt-3 border-t border-[var(--cipher-border)] pt-2 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
              {data.links.filter((l) => l.source === selected.id || l.target === selected.id).length} connections
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ThreatIntelList({ data }: { data: typeof THREAT_INTEL }) {
  const severityColor: Record<string, string> = {
    Critical: "#F43F5E",
    High: "#FB923C",
    Medium: "#F59E0B",
    Low: "#10B981",
  };
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      <h3 className="mb-4 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
        ▸ Threat Intelligence ({data.length} findings)
      </h3>
      {data.map((item, i) => {
        const color = severityColor[item.severity];
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-start gap-4 rounded-xl border bg-[var(--cipher-surface)]/60 p-4"
            style={{ borderColor: `${color}40` }}
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" style={{ color }} />
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="text-sm font-bold text-white">{item.type}</span>
                <span
                  className="rounded px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider"
                  style={{ background: `${color}20`, color }}
                >
                  {item.severity}
                </span>
              </div>
              <p className="text-[12px] text-[var(--cipher-muted)]">{item.detail}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function TimelineView({ data }: { data: typeof TIMELINE }) {
  return (
    <div className="mx-auto max-w-2xl">
      <h3 className="mb-6 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
        ▸ Investigation Timeline
      </h3>
      <div className="relative ml-3 space-y-6 border-l border-[var(--cipher-border)] pl-6">
        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div
              className="absolute -left-[27px] top-1 h-3 w-3 rounded-full"
              style={{
                background: "#06B6D4",
                boxShadow: "0 0 10px #06B6D4",
              }}
            />
            <div className="font-mono text-[11px] text-[#06B6D4]">{item.date}</div>
            <div className="mt-1 text-sm font-semibold text-white">{item.event}</div>
            <div className="mt-0.5 font-mono text-[10px] text-[var(--cipher-muted)]">
              via {item.source}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function GeoView({ data }: { data: typeof GEO_MARKERS }) {
  const [selected, setSelected] = useState<typeof GEO_MARKERS[0] | null>(null);

  // Build cities for the real map
  const mapCities = data.map((loc) => ({
    name: loc.city,
    country: loc.country,
    lat: loc.lat,
    lng: loc.lng,
  }));

  // Build "attack" arcs between consecutive markers — repurposed as connection links
  const mapAttacks = data.slice(0, -1).map((loc, i) => {
    const next = data[i + 1];
    return {
      id: `geo-link-${i}`,
      from: { name: loc.city, country: loc.country, lat: loc.lat, lng: loc.lng },
      to: { name: next.city, country: next.country, lat: next.lat, lng: next.lng },
      color: "#22D3EE",
      severity: "low" as const,
    };
  });

  return (
    <div className="relative h-full overflow-hidden rounded-xl border border-[var(--cipher-border)] bg-black/40">
      <div className="cyber-grid-sm pointer-events-none absolute inset-0 opacity-30" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(34,211,238,0.08) 0%, transparent 70%)",
        }}
      />

      <h3 className="absolute left-5 top-5 z-20 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
        ▸ Geospatial distribution ({data.length} nodes)
      </h3>

      {/* Real topojson world map */}
      <div className="absolute inset-0 z-0">
        <RealWorldMap
          cities={mapCities}
          attacks={mapAttacks}
          onCityClick={(c) => {
            const found = data.find((d) => d.city === c.name);
            if (found) setSelected(found);
          }}
          showCityLabels="always"
          showGraticule
          glow
          countryFill="rgba(34,211,238,0.06)"
          countryStroke="rgba(34,211,238,0.3)"
          countryStrokeWidth={0.5}
          cityColor="#FB7185"
          hotCityColor="#FB7185"
          arcWidth={1}
          arcOpacity={0.6}
          arcGlow={false}
        />
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 left-5 z-20 flex gap-3 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" style={{ boxShadow: "0 0 4px #FB7185" }} />
          Server node
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-px w-4 bg-[var(--cipher-cyan)]" />
          Connection
        </div>
      </div>

      {/* Selected info */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute right-5 top-5 z-30 w-56 overflow-hidden rounded-xl border border-rose-500/40 bg-[var(--cipher-surface)]/95 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-rose-500/30 bg-rose-500/10 px-3 py-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-rose-400" />
                <span className="text-xs font-bold text-white">{selected.label}</span>
              </div>
              <button onClick={() => setSelected(null)} className="text-[var(--cipher-muted)] hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2 p-3 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">CITY</span>
                <span className="text-white">{selected.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">COUNTRY</span>
                <span className="text-white">{selected.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">IP</span>
                <span className="text-[var(--cipher-cyan)]">{selected.ip}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">LAT</span>
                <span className="text-white">{selected.lat.toFixed(2)}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">LNG</span>
                <span className="text-white">{selected.lng.toFixed(2)}°</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
