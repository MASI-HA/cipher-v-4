"use client";

import React, { useMemo, useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { geoEquirectangular, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Feature } from "geojson";
import worldTopo from "world-atlas/countries-110m.json";

export interface MapCity {
  name: string;
  country?: string;
  flag?: string;
  lat: number;
  lng: number;
}

export interface MapAttack {
  id: number | string;
  from: MapCity;
  to: MapCity;
  color: string;
  severity?: "low" | "med" | "high" | "crit";
  type?: string;
}

export interface RealWorldMapProps {
  cities?: MapCity[];
  attacks?: MapAttack[];
  onAttackClick?: (a: MapAttack) => void;
  onCityClick?: (c: MapCity) => void;
  onCityHover?: (c: MapCity | null) => void;
  selectedAttackId?: number | string | null;
  hoveredCityName?: string | null;

  showGraticule?: boolean;
  showCityLabels?: "hover" | "always" | "never";
  glow?: boolean;
  fitToCities?: boolean;

  countryFill?: string;
  countryStroke?: string;
  countryStrokeWidth?: number;
  countryHoverFill?: string;

  cityColor?: string;
  hotCityColor?: string;
  cityRadius?: number;

  arcWidth?: number;
  arcOpacity?: number;
  arcGlow?: boolean;

  className?: string;
  svgClassName?: string;
  style?: React.CSSProperties;
}

const SEVERITY_GLOW: Record<string, number> = {
  low: 0.4,
  med: 0.65,
  high: 0.85,
  crit: 1,
};

export function RealWorldMap({
  cities = [],
  attacks = [],
  onAttackClick,
  onCityClick,
  onCityHover,
  selectedAttackId,
  hoveredCityName,
  showGraticule = true,
  showCityLabels = "hover",
  glow = true,
  fitToCities = false,
  countryFill = "rgba(34,211,238,0.05)",
  countryStroke = "rgba(34,211,238,0.22)",
  countryStrokeWidth = 0.5,
  countryHoverFill = "rgba(34,211,238,0.12)",
  cityColor = "#22D3EE",
  hotCityColor = "#FB7185",
  cityRadius = 1.6,
  arcWidth = 1.4,
  arcOpacity = 0.85,
  arcGlow = true,
  className = "",
  svgClassName = "",
  style,
}: RealWorldMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<number | null>(null);
  const effectiveHovered = hoveredCityName ?? hovered;

  const citiesKey = useMemo(
    () => cities.map((c) => `${c.name}:${c.lat}:${c.lng}`).join("|"),
    [cities],
  );

  const { countryPaths, graticulePath, width, height, project } =
    useMemo(() => {
      const topo = worldTopo as unknown as Topology;
      const countriesGC = topo.objects.countries as GeometryCollection;
      const fc = feature(topo, countriesGC) as unknown as FeatureCollection;

      let proj;
      if (fitToCities && cities.length >= 2) {
        const points: Feature[] = cities.map((c) => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [c.lng, c.lat] },
          properties: {},
        }));
        proj = geoEquirectangular().fitExtent(
          [
            [40, 40],
            [920, 460],
          ],
          { type: "FeatureCollection", features: points } as FeatureCollection,
        );
      } else {
        proj = geoEquirectangular().fitSize([1000, 500], fc);
      }
      const pathGen = geoPath(proj);

      const paths = fc.features.map((f: Feature, idx: number) => ({
        id: idx,
        d: pathGen(f) ?? "",
        name: (f.properties as { name?: string })?.name ?? "",
      }));

      const graticule = pathGen(geoGraticule10()) ?? "";

      return {
        countryPaths: paths,
        graticulePath: graticule,
        width: 1000,
        height: 500,
        project: (lat: number, lng: number): [number, number] => {
          const xy = proj([lng, lat]);
          return xy ? [xy[0], xy[1]] : [0, 0];
        },
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fitToCities, citiesKey]);

  const handleCityEnter = (c: MapCity) => {
    setHovered(c.name);
    onCityHover?.(c);
  };
  const handleCityLeave = () => {
    setHovered(null);
    onCityHover?.(null);
  };

  const rawId = useId();
  const filterId = `rwm-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div
      className={
        className
          ? `relative h-full w-full ${className}`
          : "relative h-full w-full"
      }
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`absolute inset-0 h-full w-full ${svgClassName}`}
        preserveAspectRatio="xMidYMid meet"
        style={{
          ...(glow
            ? { filter: "drop-shadow(0 0 8px rgba(34,211,238,0.15))" }
            : {}),
          ...style,
        }}
      >
        <defs>
          <radialGradient
            id={`${filterId}-city-glow`}
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop offset="0%" stopColor={cityColor} stopOpacity="0.85" />
            <stop offset="100%" stopColor={cityColor} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${filterId}-hot-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={hotCityColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={hotCityColor} stopOpacity="0" />
          </radialGradient>
          <filter
            id={`${filterId}-arc-glow`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {showGraticule && (
          <path
            d={graticulePath}
            fill="none"
            stroke="rgba(34,211,238,0.07)"
            strokeWidth="0.4"
            vectorEffect="non-scaling-stroke"
          />
        )}

        <g>
          {countryPaths.map((c) => (
            <path
              key={`country-${c.id}`}
              d={c.d}
              fill={hoveredCountry === c.id ? countryHoverFill : countryFill}
              stroke={countryStroke}
              strokeWidth={countryStrokeWidth}
              vectorEffect="non-scaling-stroke"
              onMouseEnter={() => setHoveredCountry(c.id)}
              onMouseLeave={() => setHoveredCountry(null)}
              style={{ transition: "fill 200ms ease" }}
            />
          ))}
        </g>

        <AnimatePresence>
          {attacks.map((a) => {
            const [x1, y1] = project(a.from.lat, a.from.lng);
            const [x2, y2] = project(a.to.lat, a.to.lng);
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.3;
            const pathD = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
            const isSelected =
              selectedAttackId != null && a.id === selectedAttackId;
            const sevGlow = a.severity
              ? (SEVERITY_GLOW[a.severity] ?? 0.85)
              : 0.85;

            return (
              <g
                key={`atk-${a.id}`}
                style={{ cursor: onAttackClick ? "pointer" : "default" }}
                onClick={() => onAttackClick?.(a)}
              >
                {arcGlow && (
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={a.color}
                    strokeWidth={arcWidth + 2.5}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: (isSelected ? 1 : sevGlow) * 0.3,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{ filter: "blur(2.5px)" }}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={a.color}
                  strokeWidth={isSelected ? arcWidth + 0.8 : arcWidth}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: 1,
                    opacity: isSelected ? 1 : sevGlow * arcOpacity,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                  filter={`url(#${filterId}-arc-glow)`}
                  vectorEffect="non-scaling-stroke"
                />
                <motion.circle
                  cx={x2}
                  cy={y2}
                  r="0"
                  fill="none"
                  stroke={a.color}
                  strokeWidth="1.5"
                  initial={{ r: 0, opacity: 1 }}
                  animate={{ r: 14, opacity: 0 }}
                  transition={{ duration: 1, ease: "easeOut", delay: 1 }}
                  vectorEffect="non-scaling-stroke"
                />
                <motion.circle
                  cx={x2}
                  cy={y2}
                  r="0"
                  fill="none"
                  stroke={a.color}
                  strokeWidth="1"
                  initial={{ r: 0, opacity: 0.6 }}
                  animate={{ r: 22, opacity: 0 }}
                  transition={{ duration: 1.3, ease: "easeOut", delay: 1.1 }}
                  vectorEffect="non-scaling-stroke"
                />
                <motion.circle
                  cx={x1}
                  cy={y1}
                  r="3"
                  fill={a.color}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 1.6, 0] }}
                  transition={{ duration: 0.8 }}
                  vectorEffect="non-scaling-stroke"
                />
                <motion.circle
                  r="2.4"
                  fill="#FFFFFF"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  style={{
                    offsetPath: `path("${pathD}")`,
                    filter: `drop-shadow(0 0 4px ${a.color})`,
                  }}
                />
              </g>
            );
          })}
        </AnimatePresence>

        {cities.map((c, i) => {
          const [x, y] = project(c.lat, c.lng);
          const isHot = attacks.some(
            (a) => a.from.name === c.name || a.to.name === c.name,
          );
          const isHovered = effectiveHovered === c.name;
          const showLabel =
            showCityLabels === "always" ||
            (showCityLabels === "hover" && isHovered);

          return (
            <g
              key={`city-${c.name}-${i}`}
              style={{ cursor: onCityClick ? "pointer" : "default" }}
              onMouseEnter={() => handleCityEnter(c)}
              onMouseLeave={handleCityLeave}
              onClick={() => onCityClick?.(c)}
            >
              <circle
                cx={x}
                cy={y}
                r={isHot ? 9 : 6}
                fill={
                  isHot
                    ? `url(#${filterId}-hot-glow)`
                    : `url(#${filterId}-city-glow)`
                }
                opacity={isHot ? 1 : 0.55}
              />
              <circle
                cx={x}
                cy={y}
                r={isHot ? 2.3 : cityRadius}
                fill={isHot ? hotCityColor : cityColor}
              >
                <animate
                  attributeName="r"
                  values={
                    isHot
                      ? `${cityRadius + 0.6};${cityRadius + 1.8};${cityRadius + 0.6}`
                      : `${cityRadius};${cityRadius + 0.7};${cityRadius}`
                  }
                  dur="2s"
                  repeatCount="indefinite"
                  begin={`${i * 0.12}s`}
                />
              </circle>
              {showLabel && (
                <g>
                  <rect
                    x={x + 7}
                    y={y - 13}
                    width={(c.name.length + (c.flag ? 2 : 0)) * 5.5 + 12}
                    height={17}
                    rx={3}
                    fill="rgba(7,9,26,0.95)"
                    stroke="rgba(34,211,238,0.5)"
                    strokeWidth="0.5"
                  />
                  <text
                    x={x + 13}
                    y={y - 1}
                    fill={isHot ? hotCityColor : cityColor}
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {c.flag ? `${c.flag} ` : ""}
                    {c.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
