"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Magnetic button — element translates toward cursor on hover.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };
    const onLeave = () => {
      el.style.transform = "translate(0, 0)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);
  return ref;
}

/**
 * Tilt card — 3D rotation following cursor.
 */
export function useTilt<T extends HTMLElement>(max = 12) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -2 * max;
      const ry = (px - 0.5) * 2 * max;
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    const onLeave = () => {
      el.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [max]);
  return ref;
}

/**
 * Spotlight follow — sets --spot-x / --spot-y CSS vars on hover.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--spot-x", `${x}%`);
      el.style.setProperty("--spot-y", `${y}%`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  return ref;
}

/**
 * Combined tilt + spotlight on the same element — returns a single ref callback.
 */
export function useTiltSpotlight<T extends HTMLElement>(max = 6) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -2 * max;
      const ry = (px - 0.5) * 2 * max;
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      el.style.setProperty("--spot-x", `${px * 100}%`);
      el.style.setProperty("--spot-y", `${py * 100}%`);
    };
    const onLeave = () => {
      el.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [max]);

  return ref;
}

/**
 * Scroll reveal — adds .in-view class when element enters viewport.
 */
export function useScrollReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/**
 * Global cursor tracker — returns {x, y} normalized.
 */
export function useCursor() {
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return pos;
}

/**
 * Media query hook.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });
  useEffect(() => {
    const m = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    m.addEventListener("change", handler);
    return () => m.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

/**
 * Body scroll lock (for modals / boot sequence).
 */
export function useBodyLock(locked: boolean) {
  useEffect(() => {
    if (locked) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [locked]);
}

/**
 * Animated counter — eased.
 */
export function useAnimatedCounter(to: number, duration = 1200, start = 0) {
  const [value, setValue] = useState(start);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(start + (to - start) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, start]);
  return value;
}

/**
 * Live clock — "HH:MM:SS"
 */
export function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);
  return time;
}

/**
 * Drift metric — for live telemetry.
 */
export function useDriftMetric(
  initial: number,
  min: number,
  max: number,
  interval = 2000,
) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const i = setInterval(() => {
      setValue((v) => {
        const delta = (Math.random() - 0.5) * (max - min) * 0.15;
        return Math.max(min, Math.min(max, v + delta));
      });
    }, interval);
    return () => clearInterval(i);
  }, [min, max, interval]);
  return value;
}

/**
 * Typewriter — types out text char by char.
 */
export function useTypewriter(text: string, cps = 40, startDelay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let i = 0;
    queueMicrotask(() => {
      if (!cancelled) {
        setDisplayed("");
        setDone(false);
      }
    });
    const startTimer = setTimeout(function start() {
      const tick = () => {
        if (cancelled) return;
        if (i >= text.length) {
          setDone(true);
          return;
        }
        setDisplayed(text.slice(0, i + 1));
        i++;
        setTimeout(tick, 1000 / cps + (Math.random() * 30 - 15));
      };
      tick();
    }, startDelay);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, [text, cps, startDelay]);
  return { displayed, done };
}

/**
 * Live event stream — used by EventFeed + Threat Map.
 */
export function useLiveEvents<T>(generator: () => T, interval = 2400, max = 8) {
  const [events, setEvents] = useState<T[]>([]);
  const generatorRef = useRef(generator);
  useEffect(() => {
    generatorRef.current = generator;
  }, [generator]);
  useEffect(() => {
    const tick = () => {
      const ev = generatorRef.current();
      setEvents((prev) => [ev, ...prev].slice(0, max));
    };
    tick();
    const i = setInterval(tick, interval);
    return () => clearInterval(i);
  }, [interval, max]);
  return events;
}

/**
 * Streaming scan — pushes log lines on interval.
 */
export function streamScan(
  toolId: string,
  target: string,
  onLine: (line: string) => void,
  onDone: () => void,
  scripts: Record<string, string[]>,
) {
  const script = (scripts[toolId] || scripts.default).map((l) =>
    l.replace(/\$\{target\}/g, target),
  );
  let i = 0;
  let cancelled = false;
  const next = () => {
    if (cancelled) return;
    if (i >= script.length) {
      onDone();
      return;
    }
    onLine(script[i]);
    i++;
    setTimeout(next, 220 + Math.random() * 240);
  };
  next();
  return () => {
    cancelled = true;
  };
}
