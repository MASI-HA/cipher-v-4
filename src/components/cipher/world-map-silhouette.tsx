"use client";

import { useMemo, useEffect, useState, useRef } from "react";
import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection } from "geojson";
import worldTopo from "world-atlas/countries-110m.json";
import { motion } from "framer-motion";

interface AttackArc {
  from: [number, number]; // lat, lng
  to: [number, number];
  color: string;
  delay: number;
}

const CITY_COORDS: Record<string, [number, number]> = {
  Tehran: [35.69, 51.39],
  Moscow: [55.75, 37.62],
  Beijing: [39.9, 116.4],
  Shanghai: [31.23, 121.47],
  Tokyo: [35.69, 139.69],
  Seoul: [37.57, 126.98],
  NewYork: [40.71, -74.0],
  SanFrancisco: [37.77, -122.41],
  London: [51.51, -0.13],
  Berlin: [52.52, 13.4],
  Paris: [48.85, 2.35],
  Amsterdam: [52.37, 4.9],
  Singapore: [1.35, 103.82],
  Mumbai: [19.08, 72.88],
  Sydney: [-33.87, 151.21],
  SaoPaulo: [-23.55, -46.63],
  Dubai: [25.2, 55.27],
  Istanbul: [41.01, 28.98],
  Cairo: [30.04, 31.23],
  Lagos: [6.52, 3.38],
  MexicoCity: [19.43, -99.13],
  Toronto: [43.65, -79.38],
};

const ATTACK_COLORS = ["#22D3EE", "#FB7185", "#A78BFA", "#FBBF24", "#E879F9", "#34D399"];

function pickRandomArcs(count: number, seed = 1): AttackArc[] {
  const cities = Object.keys(CITY_COORDS);
  const arcs: AttackArc[] = [];
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < count; i++) {
    const a = cities[Math.floor(rand() * cities.length)];
    let b = cities[Math.floor(rand() * cities.length)];
    while (b === a) b = cities[Math.floor(rand() * cities.length)];
    arcs.push({
      from: CITY_COORDS[a],
      to: CITY_COORDS[b],
      color: ATTACK_COLORS[Math.floor(rand() * ATTACK_COLORS.length)],
      delay: i * 0.4,
    });
  }
  return arcs;
}

/**
 * Lightweight world map silhouette with the user's location highlighted.
 * Optional attack arcs for the threat-intel section. CPU-cheap (SVG only).
 */
export function WorldMapSilhouette({
  className,
  glow = true,
  showArcs = false,
  arcCount = 5,
  arcSeed = 7,
}: {
  className?: string;
  glow?: boolean;
  showArcs?: boolean;
  arcCount?: number;
  arcSeed?: number;
}) {
  const [userCoords, setUserCoords] = useState<{ x: number; y: number } | null>(null);

  // Compute projection once so we can use it for both user marker and arcs
  const projection = useMemo(() => {
    const topo = worldTopo as unknown as Topology;
    const countriesGC = topo.objects.countries as GeometryCollection;
    const fc = feature(topo, countriesGC) as unknown as FeatureCollection;
    return geoEquirectangular().fitSize([1000, 500], fc);
  }, []);

  const { pathD, width, height } = useMemo(() => {
    const path = geoPath(projection);
    const topo = worldTopo as unknown as Topology;
    const countriesGC = topo.objects.countries as GeometryCollection;
    const fc = feature(topo, countriesGC) as unknown as FeatureCollection;
    const d = path(fc) || "";
    return { pathD: d, width: 1000, height: 500 };
  }, [projection]);

  // Pre-compute attack arc paths (curved)
  const arcs = useMemo(() => {
    if (!showArcs) return [];
    const rawArcs = pickRandomArcs(arcCount, arcSeed);
    return rawArcs.map((arc) => {
      const fromXY = projection(arc.from);
      const toXY = projection(arc.to);
      if (!fromXY || !toXY) return null;
      // control point — arc upward
      const mx = (fromXY[0] + toXY[0]) / 2;
      const my = (fromXY[1] + toXY[1]) / 2;
      const dx = toXY[0] - fromXY[0];
      const dy = toXY[1] - fromXY[1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      const cx = mx;
      const cy = my - dist * 0.35;
      return {
        ...arc,
        fromXY: fromXY as [number, number],
        toXY: toXY as [number, number],
        pathD: `M ${fromXY[0]} ${fromXY[1]} Q ${cx} ${cy} ${toXY[0]} ${toXY[1]}`,
      };
    }).filter(Boolean) as (AttackArc & {
      fromXY: [number, number];
      toXY: [number, number];
      pathD: string;
    })[];
  }, [showArcs, arcCount, arcSeed, projection]);

  // Approximate user location from timezone → city → lat/lng
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const city = tz.split("/").pop()?.replace(/_/g, " ") || "";
      const lookup: Record<string, [number, number]> = {
        Tehran: [35.69, 51.39],
        London: [51.51, -0.13],
        "New York": [40.71, -74.0],
        "Los Angeles": [34.05, -118.24],
        "San Francisco": [37.77, -122.41],
        Chicago: [41.88, -87.63],
        Toronto: [43.65, -79.38],
        Berlin: [52.52, 13.4],
        Paris: [48.85, 2.35],
        Amsterdam: [52.37, 4.9],
        Moscow: [55.75, 37.62],
        Dubai: [25.2, 55.27],
        Singapore: [1.35, 103.82],
        Tokyo: [35.69, 139.69],
        Seoul: [37.57, 126.98],
        Shanghai: [31.23, 121.47],
        Beijing: [39.9, 116.4],
        Hongkong: [22.32, 114.17],
        Sydney: [-33.87, 151.21],
        Melbourne: [-37.81, 144.96],
        Mumbai: [19.08, 72.88],
        Delhi: [28.61, 77.21],
        Istanbul: [41.01, 28.98],
        Cairo: [30.04, 31.23],
        "Sao Paulo": [-23.55, -46.63],
        "Mexico City": [19.43, -99.13],
        Bangkok: [13.75, 100.5],
        Jakarta: [-6.21, 106.85],
        Manila: [14.6, 120.98],
        Karachi: [24.86, 67.01],
        Riyadh: [24.71, 46.68],
        Rome: [41.9, 12.5],
        Madrid: [40.42, -3.7],
        Stockholm: [59.33, 18.07],
        Oslo: [59.91, 10.75],
        Helsinki: [60.17, 24.94],
        Warsaw: [52.23, 21.01],
        Prague: [50.08, 14.44],
        Vienna: [48.21, 16.37],
        Zurich: [47.37, 8.54],
        Athens: [37.98, 23.73],
        Lisbon: [38.72, -9.13],
        Dublin: [53.35, -6.26],
        Reykjavik: [64.13, -21.82],
        Nairobi: [-1.29, 36.82],
        Lagos: [6.52, 3.38],
        Casablanca: [33.57, -7.59],
        Johannesburg: [-26.2, 28.05],
      };
      const coords = lookup[city];
      if (coords) {
        const xy = projection(coords);
        if (xy) setUserCoords({ x: xy[0], y: xy[1] });
      }
    } catch {}
  }, [projection]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      style={glow ? { filter: "drop-shadow(0 0 12px rgba(34,211,238,0.25))" } : undefined}
    >
      {/* Base continent shape */}
      <path
        d={pathD}
        fill="rgba(34,211,238,0.06)"
        stroke="rgba(34,211,238,0.25)"
        strokeWidth={0.8}
        vectorEffect="non-scaling-stroke"
      />

      {/* Faint graticule dots */}
      <g opacity="0.15">
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            x2={width}
            y1={(i * height) / 10}
            y2={(i * height) / 10}
            stroke="rgba(34,211,238,0.5)"
            strokeWidth={0.3}
          />
        ))}
        {Array.from({ length: 21 }).map((_, i) => (
          <line
            key={`v${i}`}
            y1={0}
            y2={height}
            x1={(i * width) / 20}
            x2={(i * width) / 20}
            stroke="rgba(34,211,238,0.5)"
            strokeWidth={0.3}
          />
        ))}
      </g>

      {/* Attack arcs (optional — for threat-intel section) */}
      {arcs.map((arc, i) => (
        <g key={`arc-${i}`}>
          {/* Static arc trail */}
          <path
            d={arc.pathD}
            fill="none"
            stroke={arc.color}
            strokeWidth={1.4}
            strokeOpacity={0.25}
            vectorEffect="non-scaling-stroke"
          />
          {/* Animated dash flowing along the arc */}
          <motion.path
            d={arc.pathD}
            fill="none"
            stroke={arc.color}
            strokeWidth={1.8}
            strokeOpacity={0.9}
            strokeDasharray="6 14"
            vectorEffect="non-scaling-stroke"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: [-20, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: arc.delay }}
            style={{ filter: `drop-shadow(0 0 4px ${arc.color})` }}
          />
          {/* Source marker */}
          <circle
            cx={arc.fromXY[0]}
            cy={arc.fromXY[1]}
            r={3}
            fill={arc.color}
            fillOpacity={0.8}
            stroke={arc.color}
            strokeWidth={0.5}
          />
          {/* Target marker — pulses */}
          <motion.circle
            cx={arc.toXY[0]}
            cy={arc.toXY[1]}
            r={3.5}
            fill="none"
            stroke={arc.color}
            strokeWidth={1.2}
            animate={{ r: [3.5, 10], opacity: [0.9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: arc.delay }}
          />
          <circle
            cx={arc.toXY[0]}
            cy={arc.toXY[1]}
            r={2.5}
            fill={arc.color}
            fillOpacity={0.7}
          />
        </g>
      ))}

      {/* User location marker */}
      {userCoords && (
        <g>
          <motion.circle
            cx={userCoords.x}
            cy={userCoords.y}
            r={6}
            fill="rgba(232,121,249,0.4)"
            stroke="rgba(232,121,249,0.8)"
            strokeWidth={1.2}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 12 }}
          />
          <motion.circle
            cx={userCoords.x}
            cy={userCoords.y}
            r={6}
            fill="none"
            stroke="rgba(232,121,249,0.6)"
            strokeWidth={1}
            animate={{ r: [6, 22], opacity: [0.8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.circle
            cx={userCoords.x}
            cy={userCoords.y}
            r={6}
            fill="none"
            stroke="rgba(232,121,249,0.4)"
            strokeWidth={1}
            animate={{ r: [6, 22], opacity: [0.6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 1.1 }}
          />
        </g>
      )}
    </svg>
  );
}
