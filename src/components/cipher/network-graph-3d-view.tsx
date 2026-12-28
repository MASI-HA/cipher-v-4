"use client";

import { motion } from "framer-motion";
import { NetworkGraph3D } from "./network-graph-3d";

export function NetworkGraph3DView() {
  return (
    <div className="flex h-full flex-col gap-4 p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2"
      >
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--cipher-cyan)]">
          ▸ 3D Topology · Three.js
        </div>
        <h1 className="text-2xl font-bold text-white lg:text-3xl">
          Module <span className="gradient-aurora">Network Graph</span>
        </h1>
        <p className="mt-1 text-[12px] text-[var(--cipher-muted)] md:text-sm">
          Interactive 3D visualization of CIPHER module relationships. Drag to rotate, scroll to zoom.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="min-h-[500px] flex-1"
      >
        <NetworkGraph3D />
      </motion.div>
    </div>
  );
}
