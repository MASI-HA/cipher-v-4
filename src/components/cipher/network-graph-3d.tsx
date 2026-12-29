"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { X, Crosshair } from "lucide-react";

interface Graph3DProps {
  className?: string;
}

interface Node3D {
  id: string;
  label: string;
  type: string;
  color: string;
  hexColor: number;
  mesh: THREE.Mesh;
  haloMesh?: THREE.Mesh;
  velocity: THREE.Vector3;
  pulsePhase: number;
  position: THREE.Vector3;
}

interface Edge3D {
  source: Node3D;
  target: Node3D;
  line: THREE.Line;
}

const NODE_DATA = [
  { id: "core", label: "CIPHER CORE", type: "core", color: "#22D3EE" },
  { id: "osint", label: "OSINT", type: "cluster", color: "#A78BFA" },
  { id: "pentest", label: "PENTEST", type: "cluster", color: "#FB7185" },
  { id: "intel", label: "INTEL", type: "cluster", color: "#34D399" },
  { id: "whois", label: "whois", type: "tool", color: "#22D3EE" },
  { id: "dns", label: "dns", type: "tool", color: "#22D3EE" },
  { id: "subdomains", label: "subdomains", type: "tool", color: "#22D3EE" },
  { id: "ssl", label: "ssl_info", type: "tool", color: "#22D3EE" },
  { id: "nmap", label: "nmap", type: "tool", color: "#FB7185" },
  { id: "sqli", label: "sqli", type: "tool", color: "#FB7185" },
  { id: "xss", label: "xss", type: "tool", color: "#FB7185" },
  { id: "shodan", label: "shodan", type: "tool", color: "#34D399" },
  { id: "cve", label: "cve", type: "tool", color: "#34D399" },
  { id: "vt", label: "virustotal", type: "tool", color: "#34D399" },
];

const EDGES = [
  ["core", "osint"],
  ["core", "pentest"],
  ["core", "intel"],
  ["osint", "whois"],
  ["osint", "dns"],
  ["osint", "subdomains"],
  ["osint", "ssl"],
  ["pentest", "nmap"],
  ["pentest", "sqli"],
  ["pentest", "xss"],
  ["intel", "shodan"],
  ["intel", "cve"],
  ["intel", "vt"],
  ["dns", "cve"],
  ["nmap", "shodan"],
  ["subdomains", "vt"],
];

function hexToInt(hex: string): number {
  return parseInt(hex.replace("#", ""), 16);
}

export function NetworkGraph3D({ className = "" }: Graph3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<
    (typeof NODE_DATA)[0] | null
  >(null);
  const [contextLost, setContextLost] = useState(false);
  const selectedRef = useRef<(typeof NODE_DATA)[0] | null>(null);

  useEffect(() => {
    selectedRef.current = selectedNode;
  }, [selectedNode]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02030a, 0.008);

    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 8, 95);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Lighting ──────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambient);
    const pointCyan = new THREE.PointLight(0x22d3ee, 3, 200);
    pointCyan.position.set(0, 0, 0);
    scene.add(pointCyan);
    const pointViolet = new THREE.PointLight(0xa78bfa, 2, 150);
    pointViolet.position.set(30, 20, 20);
    scene.add(pointViolet);
    const pointRose = new THREE.PointLight(0xfb7185, 1.5, 150);
    pointRose.position.set(-30, -20, 20);
    scene.add(pointRose);

    // ── Create nodes ──────────────────────────────────────
    const nodes: Node3D[] = [];
    const nodeMap = new Map<string, Node3D>();
    const coreRings: Array<{ geo: THREE.BufferGeometry; mat: THREE.Material }> =
      [];

    NODE_DATA.forEach((data) => {
      const isCore = data.type === "core";
      const isCluster = data.type === "cluster";
      const size = isCore ? 2.6 : isCluster ? 1.9 : 1.1;
      const hexColor = hexToInt(data.color);

      const geometry = new THREE.SphereGeometry(size, 48, 48);
      const material = new THREE.MeshPhysicalMaterial({
        color: hexColor,
        emissive: hexColor,
        emissiveIntensity: isCore ? 1.0 : isCluster ? 0.7 : 0.4,
        roughness: 0.2,
        metalness: 0.4,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
      });
      const mesh = new THREE.Mesh(geometry, material);

      if (isCore) {
        mesh.position.set(0, 0, 0);
      } else if (isCluster) {
        const clusterIdx = NODE_DATA.filter(
          (n) => n.type === "cluster",
        ).indexOf(data);
        const angle = clusterIdx * ((Math.PI * 2) / 3);
        mesh.position.set(Math.cos(angle) * 26, Math.sin(angle) * 26, 0);
      } else {
        const parentCluster = ["whois", "dns", "subdomains", "ssl"].includes(
          data.id,
        )
          ? "osint"
          : ["nmap", "sqli", "xss"].includes(data.id)
            ? "pentest"
            : "intel";
        const parent = NODE_DATA.find((n) => n.id === parentCluster)!;
        const parentIdx = NODE_DATA.filter((n) => n.type === "cluster").indexOf(
          parent,
        );
        const parentAngle = parentIdx * ((Math.PI * 2) / 3);
        const px = Math.cos(parentAngle) * 26;
        const py = Math.sin(parentAngle) * 26;
        const siblings = NODE_DATA.filter((n) => {
          if (parentCluster === "osint")
            return ["whois", "dns", "subdomains", "ssl"].includes(n.id);
          if (parentCluster === "pentest")
            return ["nmap", "sqli", "xss"].includes(n.id);
          return ["shodan", "cve", "vt"].includes(n.id);
        });
        const sibIdx = siblings.findIndex((s) => s.id === data.id);
        const orbitAngle = (sibIdx / siblings.length) * Math.PI * 2;
        const r = 11;
        mesh.position.set(
          px + Math.cos(orbitAngle) * r,
          py + Math.sin(orbitAngle) * r,
          (Math.random() - 0.5) * 6,
        );
      }

      scene.add(mesh);

      const haloGeo = new THREE.SphereGeometry(size * 1.6, 32, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: isCore ? 0.18 : 0.08,
        side: THREE.BackSide,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      mesh.add(halo);

      if (isCore) {
        const ringGeo = new THREE.TorusGeometry(size * 2.4, 0.08, 8, 64);
        const ringMat = new THREE.MeshBasicMaterial({
          color: hexColor,
          transparent: true,
          opacity: 0.5,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        mesh.add(ring);

        const ring2Geo = new THREE.TorusGeometry(size * 2.4, 0.08, 8, 64);
        const ring2Mat = new THREE.MeshBasicMaterial({
          color: hexColor,
          transparent: true,
          opacity: 0.5,
        });
        const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
        ring2.rotation.x = Math.PI / 3;
        ring2.rotation.y = Math.PI / 4;
        mesh.add(ring2);

        coreRings.push(
          { geo: ringGeo, mat: ringMat },
          { geo: ring2Geo, mat: ring2Mat },
        );
      }

      const node: Node3D = {
        id: data.id,
        label: data.label,
        type: data.type,
        color: data.color,
        hexColor,
        mesh,
        haloMesh: halo,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.015,
        ),
        pulsePhase: Math.random() * Math.PI * 2,
        position: mesh.position.clone(),
      };
      nodes.push(node);
      nodeMap.set(data.id, node);
    });

    // ── Create edges ──────────────────────────────────────
    const edges: Edge3D[] = [];
    EDGES.forEach(([s, t]) => {
      const source = nodeMap.get(s);
      const target = nodeMap.get(t);
      if (!source || !target) return;

      const mid = source.mesh.position
        .clone()
        .add(target.mesh.position)
        .multiplyScalar(0.5);
      mid.y += 4;
      const curve = new THREE.QuadraticBezierCurve3(
        source.mesh.position.clone(),
        mid,
        target.mesh.position.clone(),
      );
      const points = curve.getPoints(20);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.3,
      });
      const line = new THREE.Line(geometry, material);
      scene.add(line);
      edges.push({ source, target, line });
    });

    // ── Flow particles along edges ────────────────────────
    const flowParticles: Array<{
      mesh: THREE.Mesh;
      edge: Edge3D;
      t: number;
      speed: number;
      curve: THREE.QuadraticBezierCurve3;
    }> = [];
    edges.forEach((edge) => {
      const mid = edge.source.mesh.position
        .clone()
        .add(edge.target.mesh.position)
        .multiplyScalar(0.5);
      mid.y += 4;
      const curve = new THREE.QuadraticBezierCurve3(
        edge.source.mesh.position.clone(),
        mid,
        edge.target.mesh.position.clone(),
      );
      const geo = new THREE.SphereGeometry(0.32, 12, 12);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(edge.source.hexColor),
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      flowParticles.push({
        mesh,
        edge,
        t: Math.random(),
        speed: 0.004 + Math.random() * 0.006,
        curve,
      });
    });

    // ── Background star field ─────────────────────────────
    const starGeo = new THREE.BufferGeometry();
    const starCount = 800;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 120 + Math.random() * 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
      const c = Math.random();
      if (c > 0.7) {
        starColors[i * 3] = 0.4;
        starColors[i * 3 + 1] = 0.8;
        starColors[i * 3 + 2] = 1.0;
      } else if (c > 0.4) {
        starColors[i * 3] = 0.7;
        starColors[i * 3 + 1] = 0.5;
        starColors[i * 3 + 2] = 1.0;
      } else {
        starColors[i * 3] = 0.9;
        starColors[i * 3 + 1] = 0.9;
        starColors[i * 3 + 2] = 1.0;
      }
    }
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3),
    );
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.5,
      transparent: true,
      opacity: 0.7,
      vertexColors: true,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ── Mouse drag rotation (with damping) ────────────────
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0;
    let rotX = 0;
    let autoRot = true;
    let targetRotY = 0;
    let targetRotX = 0.15;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;

    const onDown = (e: MouseEvent) => {
      isDragging = true;
      autoRot = false;
      if (resumeTimer) clearTimeout(resumeTimer);
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.style.cursor = "grabbing";
    };
    const onMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetRotY += dx * 0.008;
      targetRotX += dy * 0.008;
      targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
      renderer.domElement.style.cursor = "grab";
      resumeTimer = setTimeout(() => {
        autoRot = true;
      }, 2500);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.position.z = Math.max(
        45,
        Math.min(180, camera.position.z + e.deltaY * 0.05),
      );
    };
    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodes.map((n) => n.mesh));
      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const node = nodes.find((n) => n.mesh === hit);
        if (node) {
          setSelectedNode(NODE_DATA.find((d) => d.id === node.id) ?? null);
        }
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    renderer.domElement.addEventListener("click", onClick);

    // ── WebGL context loss recovery ───────────────────────
    let raf = 0;
    let isContextLost = false;
    const clock = new THREE.Clock();

    const animate = () => {
      if (isContextLost) return;
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (autoRot) targetRotY += 0.0015;
      rotY += (targetRotY - rotY) * 0.08;
      rotX += (targetRotX - rotX) * 0.08;

      scene.rotation.y = rotY;
      scene.rotation.x = rotX;

      nodes.forEach((n) => {
        const pulse = 1 + Math.sin(t * 1.5 + n.pulsePhase) * 0.07;
        n.mesh.scale.setScalar(pulse);

        if (n.type === "core") {
          const mat = n.mesh.material as THREE.MeshPhysicalMaterial;
          mat.emissiveIntensity = 0.8 + Math.sin(t * 2) * 0.25;
        } else if (n.type === "cluster") {
          const mat = n.mesh.material as THREE.MeshPhysicalMaterial;
          mat.emissiveIntensity =
            0.55 + Math.sin(t * 1.5 + n.pulsePhase) * 0.15;
        }

        if (n.haloMesh) {
          const haloMat = n.haloMesh.material as THREE.MeshBasicMaterial;
          const baseOpacity =
            n.type === "core" ? 0.18 : n.type === "cluster" ? 0.1 : 0.06;
          haloMat.opacity = baseOpacity + Math.sin(t * 2 + n.pulsePhase) * 0.04;
        }

        if (selectedRef.current?.id === n.id) {
          const mat = n.mesh.material as THREE.MeshPhysicalMaterial;
          mat.emissiveIntensity = 1.5;
          if (n.haloMesh) {
            (n.haloMesh.material as THREE.MeshBasicMaterial).opacity = 0.4;
          }
        }
      });

      edges.forEach((e) => {
        const mid = e.source.mesh.position
          .clone()
          .add(e.target.mesh.position)
          .multiplyScalar(0.5);
        mid.y += 4;
        const curve = new THREE.QuadraticBezierCurve3(
          e.source.mesh.position,
          mid,
          e.target.mesh.position,
        );
        const points = curve.getPoints(20);
        const positions = e.line.geometry.attributes
          .position as THREE.BufferAttribute;
        for (let i = 0; i < points.length; i++) {
          positions.setXYZ(i, points[i].x, points[i].y, points[i].z);
        }
        positions.needsUpdate = true;
      });

      flowParticles.forEach((p) => {
        p.t += p.speed;
        if (p.t > 1) p.t = 0;
        const mid = p.edge.source.mesh.position
          .clone()
          .add(p.edge.target.mesh.position)
          .multiplyScalar(0.5);
        mid.y += 4;
        p.curve.v0.copy(p.edge.source.mesh.position);
        p.curve.v1.copy(mid);
        p.curve.v2.copy(p.edge.target.mesh.position);
        const pos = p.curve.getPoint(p.t);
        p.mesh.position.copy(pos);
        const mat = p.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.95 * Math.sin(p.t * Math.PI);
      });

      stars.rotation.y += 0.0004;
      stars.rotation.x += 0.0001;

      pointCyan.intensity = 2.5 + Math.sin(t * 1.5) * 0.5;
      pointViolet.position.x = Math.cos(t * 0.3) * 35;
      pointViolet.position.z = Math.sin(t * 0.3) * 35;
      pointRose.position.x = Math.cos(t * 0.4 + Math.PI) * 30;
      pointRose.position.z = Math.sin(t * 0.4 + Math.PI) * 30;

      renderer.render(scene, camera);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      cancelAnimationFrame(raf);
      setContextLost(true);
    };
    const onContextRestored = () => {
      isContextLost = false;
      setContextLost(false);
      animate();
    };

    renderer.domElement.addEventListener(
      "webglcontextlost",
      onContextLost,
      false,
    );
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      onContextRestored,
      false,
    );

    animate();

    const onResize = () => {
      if (!mount.clientWidth) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      isContextLost = true;
      cancelAnimationFrame(raf);
      if (resumeTimer) clearTimeout(resumeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      renderer.domElement.removeEventListener("mousedown", onDown);
      renderer.domElement.removeEventListener("wheel", onWheel);
      renderer.domElement.removeEventListener("click", onClick);
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        onContextLost,
      );
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        onContextRestored,
      );
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();

      coreRings.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      nodes.forEach((n) => {
        n.mesh.geometry.dispose();
        (n.mesh.material as THREE.Material).dispose();
        if (n.haloMesh) {
          n.haloMesh.geometry.dispose();
          (n.haloMesh.material as THREE.Material).dispose();
        }
      });
      edges.forEach((e) => {
        e.line.geometry.dispose();
        (e.line.material as THREE.Material).dispose();
      });
      flowParticles.forEach((p) => {
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
      });
      starGeo.dispose();
      starMat.dispose();
    };
  }, []);

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--cipher-border)] bg-[var(--cipher-bg)] ${className}`}
    >
      <div ref={mountRef} className="h-full w-full" />

      {contextLost && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/75 backdrop-blur-sm">
          <div className="rounded-xl border border-amber-400/35 bg-[#080d14] px-4 py-3 font-mono text-xs text-amber-200">
            WebGL context lost — waiting for GPU recovery...
          </div>
        </div>
      )}

      {/* Overlay info */}
      <div className="pointer-events-none absolute left-4 top-4 z-10">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-muted)]">
          ▸ Network Topology · 3D
        </div>
        <div className="text-sm font-bold text-white">CIPHER Module Graph</div>
        <div className="mt-1 font-mono text-[10px] text-[var(--cipher-muted)]">
          {NODE_DATA.length} nodes · {EDGES.length} edges · force-directed
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 left-4 z-10 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
        drag to rotate · scroll to zoom · click node to inspect
      </div>

      <div className="pointer-events-none absolute right-4 top-4 z-10 flex gap-2">
        {[
          { label: "Core", color: "#22D3EE" },
          { label: "OSINT", color: "#A78BFA" },
          { label: "Pentest", color: "#FB7185" },
          { label: "Intel", color: "#34D399" },
        ].map((c) => (
          <div
            key={c.label}
            className="flex items-center gap-1.5 rounded-full border border-[var(--cipher-border)] bg-black/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--cipher-muted)] backdrop-blur-md"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: c.color, boxShadow: `0 0 4px ${c.color}` }}
            />
            {c.label}
          </div>
        ))}
      </div>

      {/* Selected node info panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute bottom-16 right-4 z-20 w-64 overflow-hidden rounded-xl border bg-[var(--cipher-surface)]/95 backdrop-blur-xl"
            style={{ borderColor: `${selectedNode.color}55` }}
          >
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                background: `linear-gradient(135deg, ${selectedNode.color}25, transparent)`,
                borderBottom: `1px solid ${selectedNode.color}40`,
              }}
            >
              <div className="flex items-center gap-2">
                <Crosshair
                  className="h-4 w-4"
                  style={{ color: selectedNode.color }}
                />
                <span className="font-mono text-xs font-bold text-white">
                  {selectedNode.label}
                </span>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-[var(--cipher-muted)] transition-colors hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2 p-4 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">TYPE</span>
                <span
                  className="uppercase"
                  style={{ color: selectedNode.color }}
                >
                  {selectedNode.type}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">ID</span>
                <span className="text-white">{selectedNode.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--cipher-muted)]">CONNECTIONS</span>
                <span className="text-white">
                  {
                    EDGES.filter(
                      (e) =>
                        e[0] === selectedNode.id || e[1] === selectedNode.id,
                    ).length
                  }
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
