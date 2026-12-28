"use client";

import { useEffect, useRef } from "react";

/**
 * Global cursor — a glowing dot that follows the mouse, with a trailing ring.
 * Desktop-only (skipped on touch / coarse pointers).
 */
export function GlobalCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;
    visibleRef.current = true;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let rx = 0;
    let ry = 0;
    let initialized = false;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${tx}px`;
        dotRef.current.style.top = `${ty}px`;
        if (!initialized) {
          initialized = true;
          dotRef.current.style.opacity = "1";
          if (ringRef.current) ringRef.current.style.opacity = "1";
        }
      }
    };

    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ringRef.current && initialized) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--cipher-cyan)] opacity-0 transition-opacity duration-300"
        style={{ boxShadow: "0 0 12px var(--cipher-cyan), 0 0 24px var(--cipher-cyan)" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--cipher-cyan)]/40 opacity-0 transition-opacity duration-300"
      />
    </>
  );
}
