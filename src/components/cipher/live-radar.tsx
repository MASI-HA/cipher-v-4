"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

/**
 * Animated radar visualization — rotating sweep with blips.
 */
export function LiveRadar({ accent = "#06B6D4", size = 220 }: { accent?: string; size?: number }) {
  const blipsRef = useRef(
    Array.from({ length: 6 }).map(() => ({
      angle: Math.random() * 360,
      radius: 25 + Math.random() * 60,
      delay: Math.random() * 4,
      pulse: 1.5 + Math.random() * 2,
    }))
  );

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: `${accent}25` }}
      />

      {/* Concentric rings */}
      <svg viewBox="0 0 200 200" className="absolute inset-0">
        <circle cx="100" cy="100" r="90" fill="none" stroke={`${accent}25`} strokeWidth="1" />
        <circle cx="100" cy="100" r="65" fill="none" stroke={`${accent}1F`} strokeWidth="1" />
        <circle cx="100" cy="100" r="40" fill="none" stroke={`${accent}18`} strokeWidth="1" />
        <circle cx="100" cy="100" r="15" fill="none" stroke={`${accent}12`} strokeWidth="1" />

        {/* Crosshair lines */}
        <line x1="100" y1="10" x2="100" y2="190" stroke={`${accent}18`} strokeWidth="1" />
        <line x1="10" y1="100" x2="190" y2="100" stroke={`${accent}18`} strokeWidth="1" />

        {/* Rotating sweep */}
        <motion.g
          style={{ transformOrigin: "100px 100px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <linearGradient id="radar-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path
            d="M100,100 L190,100 A90,90 0 0,0 145.6,28.5 Z"
            fill="url(#radar-sweep)"
            opacity="0.55"
          />
          <line x1="100" y1="100" x2="190" y2="100" stroke={accent} strokeWidth="1.5" />
        </motion.g>

        {/* Blips */}
        {blipsRef.current.map((b, i) => {
          const rad = (b.angle * Math.PI) / 180;
          const x = 100 + Math.cos(rad) * b.radius;
          const y = 100 + Math.sin(rad) * b.radius;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="2.5"
              fill={accent}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                r: [2, 4, 2],
              }}
              transition={{
                duration: b.pulse,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ filter: `drop-shadow(0 0 4px ${accent})` }}
            />
          );
        })}

        {/* Center */}
        <circle cx="100" cy="100" r="3" fill={accent} />
      </svg>

      {/* Label */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-mono uppercase tracking-widest text-[var(--cipher-muted)]">
        Live Scan · 10.0.0.0/24
      </div>
    </div>
  );
}
