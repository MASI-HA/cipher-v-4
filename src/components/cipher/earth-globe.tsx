"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Realistic 3D Earth Globe with Three.js.
 * - Procedurally generated sphere with wireframe + dot-matrix continents
 * - Atmospheric glow (Fresnel shader)
 * - Orbital rings with satellites
 * - Real-time attack arcs from random points
 * - Auto-rotate + mouse drag controls
 */
export function EarthGlobe({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Lighting ─────────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0x88ccff, 1.2);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);
    const rim = new THREE.PointLight(0xa78bfa, 1.5, 50);
    rim.position.set(-5, 2, -3);
    scene.add(rim);

    // ── Earth core (solid sphere with subtle gradient) ───────
    const earthRadius = 2.5;
    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x0a1628,
      emissive: 0x0a1f3a,
      emissiveIntensity: 0.4,
      shininess: 30,
      transparent: true,
      opacity: 0.85,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earth);

    // ── Wireframe overlay (latitude/longitude lines) ─────────
    const wireGeo = new THREE.SphereGeometry(earthRadius * 1.005, 36, 24);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireframe = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireframe);

    // ── Continent dots (procedural landmass simulation) ──────
    // Generate dots only on "land" using a noise-like pattern
    const dotCount = 1800;
    const dotPositions: number[] = [];
    const dotColors: number[] = [];
    const landColor1 = new THREE.Color(0x22d3ee);
    const landColor2 = new THREE.Color(0x34d399);
    const landColor3 = new THREE.Color(0xa78bfa);

    // Simplified continent simulation using lat/lng bands
    const isLand = (lat: number, lng: number): boolean => {
      // North America
      if (lat > 25 && lat < 70 && lng > -130 && lng < -60) return true;
      // South America
      if (lat > -55 && lat < 12 && lng > -82 && lng < -35) return true;
      // Europe
      if (lat > 36 && lat < 70 && lng > -10 && lng < 40) return true;
      // Africa
      if (lat > -35 && lat < 36 && lng > -18 && lng < 50) return true;
      // Asia
      if (lat > 5 && lat < 75 && lng > 40 && lng < 145) return true;
      // Australia
      if (lat > -45 && lat < -10 && lng > 110 && lng < 155) return true;
      // Antarctica
      if (lat < -65) return true;
      return false;
    };

    for (let i = 0; i < dotCount; i++) {
      // Fibonacci sphere distribution for even coverage
      const phi = Math.acos(1 - 2 * (i + 0.5) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.cos(phi);
      const z = Math.sin(phi) * Math.sin(theta);

      // Convert to lat/lng
      const lat = Math.asin(y) * (180 / Math.PI);
      const lng = Math.atan2(z, x) * (180 / Math.PI);

      if (isLand(lat, lng)) {
        const r = earthRadius * 1.01;
        dotPositions.push(x * r, y * r, z * r);
        // Mix colors based on latitude
        const colorMix = (lat + 90) / 180;
        const c = new THREE.Color().lerpColors(landColor1, landColor2, colorMix);
        if (Math.random() > 0.7) c.lerp(landColor3, 0.3);
        dotColors.push(c.r, c.g, c.b);
      }
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(dotPositions, 3));
    dotGeo.setAttribute("color", new THREE.Float32BufferAttribute(dotColors, 3));
    const dotMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    // ── Atmosphere glow (Fresnel shader) ─────────────────────
    const atmosphereVertexShader = `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const atmosphereFragmentShader = `
      varying vec3 vNormal;
      uniform vec3 glowColor;
      uniform float intensity;
      void main() {
        float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
        gl_FragColor = vec4(glowColor, fresnel * intensity);
      }
    `;
    const atmosphereGeo = new THREE.SphereGeometry(earthRadius * 1.18, 64, 64);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        glowColor: { value: new THREE.Color(0x22d3ee) },
        intensity: { value: 0.8 },
      },
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    scene.add(atmosphere);

    // Inner glow (subtle)
    const innerGlowGeo = new THREE.SphereGeometry(earthRadius * 1.05, 64, 64);
    const innerGlowMat = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        glowColor: { value: new THREE.Color(0xa78bfa) },
        intensity: { value: 0.4 },
      },
      transparent: true,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
    });
    const innerGlow = new THREE.Mesh(innerGlowGeo, innerGlowMat);
    scene.add(innerGlow);

    // ── Orbital rings (decorative) ───────────────────────────
    const ringGroups: THREE.Group[] = [];
    const ringColors = [0x22d3ee, 0xa78bfa, 0xe879f9];
    for (let i = 0; i < 3; i++) {
      const group = new THREE.Group();
      const ringRadius = earthRadius * (1.6 + i * 0.35);
      const ringGeo = new THREE.TorusGeometry(ringRadius, 0.012, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: ringColors[i],
        transparent: true,
        opacity: 0.4,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      group.add(ring);

      // Satellite on the ring
      const satGeo = new THREE.SphereGeometry(0.06, 12, 12);
      const satMat = new THREE.MeshBasicMaterial({ color: ringColors[i] });
      const satellite = new THREE.Mesh(satGeo, satMat);
      satellite.position.set(ringRadius, 0, 0);
      group.add(satellite);

      // Satellite glow
      const satGlowGeo = new THREE.SphereGeometry(0.15, 12, 12);
      const satGlowMat = new THREE.MeshBasicMaterial({
        color: ringColors[i],
        transparent: true,
        opacity: 0.3,
      });
      const satGlow = new THREE.Mesh(satGlowGeo, satGlowMat);
      satellite.add(satGlow);

      // Tilt each ring differently
      group.rotation.x = (Math.PI / 3) * (i + 1) * 0.6;
      group.rotation.y = (Math.PI / 4) * i;
      group.rotation.z = (Math.PI / 6) * i;

      scene.add(group);
      ringGroups.push(group);
    }

    // ── Attack arcs (random great-circle paths on surface) ──
    interface AttackArc {
      curve: THREE.QuadraticBezierCurve3;
      line: THREE.Line;
      head: THREE.Mesh;
      headGlow: THREE.Mesh;
      t: number;
      speed: number;
      color: THREE.Color;
    }
    const arcs: AttackArc[] = [];
    const arcColors = [0x22d3ee, 0xa78bfa, 0xe879f9, 0x34d399, 0xfb7185];

    const createArc = () => {
      const colorIdx = Math.floor(Math.random() * arcColors.length);
      const color = new THREE.Color(arcColors[colorIdx]);

      // Random points on sphere
      const phi1 = Math.acos(2 * Math.random() - 1);
      const theta1 = Math.random() * Math.PI * 2;
      const phi2 = Math.acos(2 * Math.random() - 1);
      const theta2 = Math.random() * Math.PI * 2;

      const r = earthRadius * 1.005;
      const p1 = new THREE.Vector3(
        r * Math.sin(phi1) * Math.cos(theta1),
        r * Math.cos(phi1),
        r * Math.sin(phi1) * Math.sin(theta1)
      );
      const p2 = new THREE.Vector3(
        r * Math.sin(phi2) * Math.cos(theta2),
        r * Math.cos(phi2),
        r * Math.sin(phi2) * Math.sin(theta2)
      );
      // Control point: midpoint lifted above surface
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const midLen = mid.length();
      mid.normalize().multiplyScalar(midLen + 1.2);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const points = curve.getPoints(40);
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.5,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);

      // Head dot
      const headGeo = new THREE.SphereGeometry(0.05, 12, 12);
      const headMat = new THREE.MeshBasicMaterial({ color });
      const head = new THREE.Mesh(headGeo, headMat);
      scene.add(head);

      // Head glow
      const glowGeo = new THREE.SphereGeometry(0.12, 12, 12);
      const glowMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.5,
      });
      const headGlow = new THREE.Mesh(glowGeo, glowMat);
      head.add(headGlow);

      arcs.push({
        curve,
        line,
        head,
        headGlow,
        t: 0,
        speed: 0.006 + Math.random() * 0.008,
        color,
      });
    };

    // Initial arcs
    for (let i = 0; i < 5; i++) createArc();

    // ── Background starfield (3D, parallax) ──────────────────
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1500;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starColorsArr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 30 + Math.random() * 70;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
      starSizes[i] = 0.05 + Math.random() * 0.15;
      const c = Math.random();
      if (c > 0.85) {
        starColorsArr[i * 3] = 0.4; starColorsArr[i * 3 + 1] = 0.8; starColorsArr[i * 3 + 2] = 1.0;
      } else if (c > 0.7) {
        starColorsArr[i * 3] = 0.7; starColorsArr[i * 3 + 1] = 0.5; starColorsArr[i * 3 + 2] = 1.0;
      } else {
        starColorsArr[i * 3] = 1.0; starColorsArr[i * 3 + 1] = 1.0; starColorsArr[i * 3 + 2] = 1.0;
      }
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("size", new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColorsArr, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.12,
      transparent: true,
      opacity: 0.8,
      vertexColors: true,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ── Mouse controls (drag to rotate) ──────────────────────
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0;
    let targetRotX = 0;
    let currentRotY = 0;
    let currentRotX = 0;
    let autoRotate = true;

    const onDown = (e: MouseEvent) => {
      isDragging = true;
      autoRotate = false;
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
      setTimeout(() => { autoRotate = true; }, 2000);
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);

    // ── Animation loop ───────────────────────────────────────
    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (autoRotate) targetRotY += 0.001;
      currentRotY += (targetRotY - currentRotY) * 0.06;
      currentRotX += (targetRotX - currentRotX) * 0.06;

      // Apply rotation to earth group (earth + wireframe + dots + atmosphere)
      earth.rotation.y = currentRotY;
      earth.rotation.x = currentRotX;
      wireframe.rotation.y = currentRotY;
      wireframe.rotation.x = currentRotX;
      dots.rotation.y = currentRotY;
      dots.rotation.x = currentRotX;

      // Atmosphere stays fixed (only subtle pulse)
      const atmoMatRef = atmosphereMat;
      atmoMatRef.uniforms.intensity.value = 0.7 + Math.sin(t * 1.5) * 0.15;

      // Rotate orbital rings
      ringGroups.forEach((g, i) => {
        g.rotation.z += 0.002 * (i + 1) * (i % 2 === 0 ? 1 : -1);
      });

      // Update attack arcs
      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        arc.t += arc.speed;
        if (arc.t >= 1) {
          // Remove completed arc
          scene.remove(arc.line);
          scene.remove(arc.head);
          arc.line.geometry.dispose();
          (arc.line.material as THREE.Material).dispose();
          arc.head.geometry.dispose();
          (arc.head.material as THREE.Material).dispose();
          arcs.splice(i, 1);
          // Create new one
          createArc();
        } else {
          const pos = arc.curve.getPoint(arc.t);
          arc.head.position.copy(pos);
          // Fade line based on progress (trail effect)
          const opacity = 0.6 * Math.sin(arc.t * Math.PI);
          (arc.line.material as THREE.LineBasicMaterial).opacity = opacity;
          // Pulse head glow
          const scale = 1 + Math.sin(t * 8 + i) * 0.3;
          arc.headGlow.scale.setScalar(scale);
        }
      }

      // Starfield slow rotation
      stars.rotation.y += 0.0002;
      stars.rotation.x += 0.00005;

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize handler ───────────────────────────────────────
    const onResize = () => {
      if (!mount.clientWidth) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // ── Cleanup ──────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      renderer.domElement.removeEventListener("mousedown", onDown);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      // Dispose geometries/materials
      earthGeo.dispose();
      earthMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      innerGlowGeo.dispose();
      innerGlowMat.dispose();
      ringGroups.forEach((g) => {
        g.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            (child.material as THREE.Material).dispose();
          }
        });
      });
      arcs.forEach((arc) => {
        arc.line.geometry.dispose();
        (arc.line.material as THREE.Material).dispose();
        arc.head.geometry.dispose();
        (arc.head.material as THREE.Material).dispose();
      });
      starGeo.dispose();
      starMat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-auto absolute inset-0 h-full w-full ${className}`}
      style={{ cursor: "grab" }}
    />
  );
}
