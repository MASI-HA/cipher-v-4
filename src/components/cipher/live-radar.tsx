"use client";

import { useMemo } from "react";

interface RadarBlip {
  angle: number;
  radius: number;
  delay: number;
  pulse: number;
}

const RADAR_BLIPS: RadarBlip[] = [
  { angle: 34, radius: 48, delay: 0.2, pulse: 2.1 },
  { angle: 98, radius: 72, delay: 1.1, pulse: 2.8 },
  { angle: 156, radius: 39, delay: 2.0, pulse: 1.9 },
  { angle: 214, radius: 81, delay: 0.7, pulse: 3.1 },
  { angle: 276, radius: 55, delay: 1.8, pulse: 2.4 },
  { angle: 332, radius: 66, delay: 2.9, pulse: 2.6 },
];

export function LiveRadar({ className = "" }: { className?: string }) {
  const blips = useMemo(() => RADAR_BLIPS, []);

  return (
    <div className={`relative aspect-square w-full max-w-[240px] ${className}`}>
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
        <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeOpacity="0.16" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeOpacity="0.14" />
        <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeOpacity="0.12" />
        <line x1="100" y1="15" x2="100" y2="185" stroke="currentColor" strokeOpacity="0.12" />
        <line x1="15" y1="100" x2="185" y2="100" stroke="currentColor" strokeOpacity="0.12" />

        {blips.map((b, i) => {
          const rad = (b.angle * Math.PI) / 180;
          const x = 100 + Math.cos(rad) * b.radius;
          const y = 100 + Math.sin(rad) * b.radius;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="3.5"
                className="fill-emerald-400 animate-pulse"
                style={{
                  animationDelay: `${b.delay}s`,
                  animationDuration: `${b.pulse}s`,
                }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
