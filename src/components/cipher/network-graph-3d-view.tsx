"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  Crosshair,
  Eye,
  EyeOff,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Sparkles,
  X,
} from "lucide-react";

type Domain = "CORE" | "OSINT" | "PENTEST" | "INTEL";

interface GraphNode {
  id: string;
  label: string;
  domain: Domain;
  status: "ONLINE" | "ACTIVE" | "STANDBY";
  latencyMs: number;
  position: [number, number, number];
  connections: string[];
}

const DOMAIN_META: Record<
  Domain,
  { color: string; hex: number; badge: string; desc: string }
> = {
  CORE: {
    color: "#38bdf8",
    hex: 0x38bdf8,
    badge: "border-sky-400/40 bg-sky-500/15 text-sky-200",
    desc: "Orchestration, bus & state engine",
  },
  OSINT: {
    color: "#a78bfa",
    hex: 0xa78bfa,
    badge: "border-violet-400/40 bg-violet-500/15 text-violet-200",
    desc: "WHOIS, CT logs, DNS & asset discovery",
  },
  PENTEST: {
    color: "#fb7185",
    hex: 0xfb7185,
    badge: "border-rose-400/40 bg-rose-500/15 text-rose-200",
    desc: "Port matrix, exploit checks & probes",
  },
  INTEL: {
    color: "#34d399",
    hex: 0x34d399,
    badge: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
    desc: "Threat feeds, IOC correlation & reports",
  },
};

const NODES: GraphNode[] = [
  {
    id: "cipher-core",
    label: "CIPHER Core",
    domain: "CORE",
    status: "ONLINE",
    latencyMs: 4,
    position: [0, 0, 0],
    connections: ["recon-engine", "vuln-matrix", "ioc-broker", "event-bus"],
  },
  {
    id: "event-bus",
    label: "Event Bus",
    domain: "CORE",
    status: "ONLINE",
    latencyMs: 6,
    position: [0, 2.2, 0.8],
    connections: ["cipher-core", "dns-mapper", "siem-sink"],
  },
  {
    id: "policy-guard",
    label: "ZeroTrust Guard",
    domain: "CORE",
    status: "ACTIVE",
    latencyMs: 9,
    position: [-2.4, -0.8, 1.4],
    connections: ["cipher-core", "tls-probe"],
  },
  {
    id: "recon-engine",
    label: "Auto Recon",
    domain: "OSINT",
    status: "ACTIVE",
    latencyMs: 18,
    position: [2.8, 1.4, -1.2],
    connections: ["cipher-core", "sub-enum", "ct-watcher"],
  },
  {
    id: "sub-enum",
    label: "Subdomain Mesh",
    domain: "OSINT",
    status: "ONLINE",
    latencyMs: 22,
    position: [4.5, 2.5, -0.4],
    connections: ["recon-engine", "dns-mapper"],
  },
  {
    id: "ct-watcher",
    label: "CT Log Stream",
    domain: "OSINT",
    status: "STANDBY",
    latencyMs: 31,
    position: [3.6, -0.6, 2.3],
    connections: ["recon-engine", "ioc-broker"],
  },
  {
    id: "dns-mapper",
    label: "DNS Resolver",
    domain: "OSINT",
    status: "ONLINE",
    latencyMs: 12,
    position: [1.6, 3.3, 1.6],
    connections: ["event-bus", "sub-enum"],
  },
  {
    id: "vuln-matrix",
    label: "Vuln Matrix",
    domain: "PENTEST",
    status: "ACTIVE",
    latencyMs: 27,
    position: [-3.1, 1.9, -1.5],
    connections: ["cipher-core", "tls-probe", "exploit-sim"],
  },
  {
    id: "tls-probe",
    label: "TLS Inspector",
    domain: "PENTEST",
    status: "ONLINE",
    latencyMs: 15,
    position: [-4.6, 0.3, 0.9],
    connections: ["policy-guard", "vuln-matrix"],
  },
  {
    id: "exploit-sim",
    label: "Vector Sim",
    domain: "PENTEST",
    status: "STANDBY",
    latencyMs: 41,
    position: [-2.9, -2.5, -1.8],
    connections: ["vuln-matrix", "red-telemetry"],
  },
  {
    id: "red-telemetry",
    label: "Attack Telemetry",
    domain: "PENTEST",
    status: "ACTIVE",
    latencyMs: 19,
    position: [-0.8, -3.2, 1.7],
    connections: ["exploit-sim", "siem-sink"],
  },
  {
    id: "ioc-broker",
    label: "IOC Broker",
    domain: "INTEL",
    status: "ACTIVE",
    latencyMs: 11,
    position: [2.5, -2.4, -0.6],
    connections: ["cipher-core", "ct-watcher", "siem-sink"],
  },
  {
    id: "siem-sink",
    label: "SOC Sink",
    domain: "INTEL",
    status: "ONLINE",
    latencyMs: 7,
    position: [0.3, -1.7, -2.7],
    connections: ["event-bus", "red-telemetry", "ioc-broker"],
  },
  {
    id: "report-synth",
    label: "Intel Synth",
    domain: "INTEL",
    status: "ONLINE",
    latencyMs: 14,
    position: [4.2, -2.1, -2.2],
    connections: ["ioc-broker", "siem-sink"],
  },
];

const DOMAINS: Domain[] = ["CORE", "OSINT", "PENTEST", "INTEL"];

export function NetworkGraph3DView() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeDomains, setActiveDomains] = useState<Domain[]>([...DOMAINS]);
  const [selectedId, setSelectedId] = useState<string>(NODES[0].id);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const visibleNodes = useMemo(
    () => NODES.filter((n) => activeDomains.includes(n.domain)),
    [activeDomains],
  );

  const selectedNode = useMemo(
    () =>
      visibleNodes.find((n) => n.id === selectedId) ??
      visibleNodes[0] ??
      NODES[0],
    [visibleNodes, selectedId],
  );

  const edgeCount = useMemo(() => {
    const ids = new Set(visibleNodes.map((n) => n.id));
    const seen = new Set<string>();
    for (const n of visibleNodes) {
      for (const target of n.connections) {
        if (!ids.has(target)) continue;
        const key = [n.id, target].sort().join("--");
        seen.add(key);
      }
    }
    return seen.size;
  }, [visibleNodes]);

  const toggleDomain = (domain: Domain) => {
    setActiveDomains((prev) => {
      if (prev.includes(domain)) {
        return prev.length === 1 ? prev : prev.filter((d) => d !== domain);
      }
      return [...prev, domain];
    });
  };

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    const width = host.clientWidth || 960;
    const height = host.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0, 1.4, 11.2);
    camera.position.copy(defaultCamPos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const graphGroup = new THREE.Group();
    scene.add(graphGroup);

    // Subtle orbital reference ring
    const ringGeo = new THREE.RingGeometry(5.2, 5.24, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.35;
    ring.position.y = -2.6;
    graphGroup.add(ring);

    // Ambient starfield particles
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 24;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3),
    );
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.06,
      transparent: true,
      opacity: 0.45,
    });
    graphGroup.add(new THREE.Points(starGeo, starMat));

    const visibleIds = new Set(visibleNodes.map((n) => n.id));
    const nodeMap = new Map(visibleNodes.map((n) => [n.id, n]));

    // Edges
    const drawnEdges = new Set<string>();
    for (const node of visibleNodes) {
      for (const targetId of node.connections) {
        if (!visibleIds.has(targetId)) continue;
        const key = [node.id, targetId].sort().join("--");
        if (drawnEdges.has(key)) continue;
        drawnEdges.add(key);

        const target = nodeMap.get(targetId);
        if (!target) continue;

        const isHighlighted =
          node.id === selectedNode.id || target.id === selectedNode.id;

        const points = [
          new THREE.Vector3(...node.position),
          new THREE.Vector3(...target.position),
        ];
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
        const lineMat = new THREE.LineBasicMaterial({
          color: isHighlighted ? 0x67e8f9 : DOMAIN_META[node.domain].hex,
          transparent: true,
          opacity: isHighlighted ? 0.85 : 0.28,
        });
        graphGroup.add(new THREE.Line(lineGeo, lineMat));
      }
    }

    // Nodes + Halos
    const meshes: THREE.Mesh[] = [];
    for (const node of visibleNodes) {
      const isSelected = node.id === selectedNode.id;
      const meta = DOMAIN_META[node.domain];
      const radius =
        node.id === "cipher-core" ? 0.42 : isSelected ? 0.34 : 0.24;

      const geo = new THREE.SphereGeometry(radius, 24, 24);
      const mat = new THREE.MeshBasicMaterial({
        color: isSelected ? 0xffffff : meta.hex,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...node.position);
      mesh.userData = { nodeId: node.id };
      graphGroup.add(mesh);
      meshes.push(mesh);

      const haloGeo = new THREE.RingGeometry(radius * 1.45, radius * 1.85, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: meta.hex,
        transparent: true,
        opacity: isSelected ? 0.85 : 0.32,
        side: THREE.DoubleSide,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(...node.position);
      halo.lookAt(camera.position);
      graphGroup.add(halo);
    }

    // Drag & Raycast interactions
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragging = false;
    let dragMoved = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0;
    let targetRotX = 0.12;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      dragMoved = false;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
      targetRotY += dx * 0.0065;
      targetRotX = Math.max(-0.9, Math.min(0.9, targetRotX + dy * 0.005));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = dragging && !dragMoved;
      dragging = false;
      if (!wasClick) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.nodeId as string | undefined;
        if (hitId) setSelectedId(hitId);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.position.z = Math.max(
        5.5,
        Math.min(18, camera.position.z + e.deltaY * 0.006),
      );
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: false });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 960;
      const h = host.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (autoRotate && !dragging) {
        targetRotY += 0.0032;
      }
      graphGroup.rotation.y += (targetRotY - graphGroup.rotation.y) * 0.08;
      graphGroup.rotation.x += (targetRotX - graphGroup.rotation.x) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [visibleNodes, selectedNode.id, autoRotate, resetSignal]);

  return (
    <div className="space-y-4 pb-8 font-sans text-slate-100">
      {/* Header */}
      <section className="soc-panel flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-end">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
            3D Topology · Three.js
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Module Network Graph
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Interactive 3D visualization of CIPHER module relationships. Drag to
            rotate, scroll to zoom.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DOMAINS.map((domain) => {
            const active = activeDomains.includes(domain);
            const meta = DOMAIN_META[domain];
            return (
              <button
                key={domain}
                type="button"
                onClick={() => toggleDomain(domain)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] transition ${
                  active
                    ? meta.badge
                    : "border-white/10 bg-white/[0.02] text-slate-500 hover:text-slate-300"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                {domain}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 3D Stage */}
      <section className="soc-panel overflow-hidden">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#080d14]/85 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <Layers className="h-4 w-4 text-cyan-300" />
            <div>
              <span className="text-sm font-semibold text-white">
                CIPHER Module Graph
              </span>
              <span className="ml-2.5 font-mono text-[11px] text-slate-400">
                {visibleNodes.length} nodes · {edgeCount} edges · force-topology
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs text-slate-200 hover:border-cyan-400/40"
            >
              {autoRotate ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              {autoRotate ? "Pause" : "Orbit"}
            </button>
            <button
              type="button"
              onClick={() => setShowLabels((l) => !l)}
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs text-slate-200 hover:border-cyan-400/40"
            >
              {showLabels ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              Chips
            </button>
            <button
              type="button"
              onClick={() => setResetSignal((s) => s + 1)}
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs text-slate-200 hover:border-cyan-400/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Canvas Stage */}
        <div className="relative h-[520px] w-full bg-[radial-gradient(circle_at_50%_48%,rgba(34,211,238,0.12),rgba(4,7,12,0.98)_68%)]">
          <div
            ref={containerRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
          />

          {/* Quick Node Chips */}
          {showLabels && (
            <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap gap-1.5">
              {visibleNodes.slice(0, 8).map((node) => {
                const isSel = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`pointer-events-auto rounded-md border px-2 py-0.5 font-mono text-[10px] backdrop-blur-md transition ${
                      isSel
                        ? "border-cyan-300/70 bg-cyan-400/20 text-white"
                        : "border-white/10 bg-[#080d14]/75 text-slate-300 hover:border-white/25"
                    }`}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected Node Glass Inspector */}
          <aside className="bottom-4 right-4 w-full max-w-[300px] rounded-xl border border-white/12 bg-[#090e16]/88 p-4 shadow-2xl backdrop-blur-xl sm:absolute">
            <div className="flex items-start justify-between gap-2 border-b border-white/[0.08] pb-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  <span className="text-sm font-semibold text-white">
                    {selectedNode.label}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {DOMAIN_META[selectedNode.domain].desc}
                </p>
              </div>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                  DOMAIN_META[selectedNode.domain].badge
                }`}
              >
                {selectedNode.domain}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                <div className="text-[9px] text-slate-500">STATUS</div>
                <div className="mt-0.5 text-emerald-300">
                  {selectedNode.status}
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                <div className="text-[9px] text-slate-500">LATENCY</div>
                <div className="mt-0.5 tabular-nums text-cyan-200">
                  {selectedNode.latencyMs}ms
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                <Share2 className="h-3 w-3 text-cyan-300" />
                {selectedNode.connections.length} peers
              </span>
              <button
                type="button"
                onClick={() => setResetSignal((s) => s + 1)}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300 hover:text-cyan-200"
              >
                <Crosshair className="h-3 w-3" />
                Center View
              </button>
            </div>
          </aside>
        </div>

        {/* Bottom Hint Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#080d14] px-4 py-2 font-mono text-[10px] text-slate-400">
          <span>DRAG TO ROTATE · SCROLL TO ZOOM · CLICK NODE TO INSPECT</span>
          <span className="text-cyan-300/90">
            SELECTED: {selectedNode.id.toUpperCase()}
          </span>
        </div>
      </section>
    </div>
  );
}
