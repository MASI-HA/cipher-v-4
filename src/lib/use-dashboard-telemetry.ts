"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchAuditLogs,
  fetchHealthReady,
  fetchScans,
  fetchThreatEvents,
  fetchTools,
  type TelemetrySource,
} from "@/lib/api-client";

export interface DashboardTelemetryState {
  source: TelemetrySource;
  loading: boolean;
  latencyMs: number | null;
  lastSync: string | null;
  error: string | null;
  counts: {
    scans: number;
    threats: number;
    audits: number;
    tools: number;
    backendStatus: string;
  };
  refresh: () => Promise<void>;
}

async function loadTelemetrySnapshot(token?: string | null) {
  const started = performance.now();

  const [health, scans, threats, audits, tools] = await Promise.all([
    fetchHealthReady(),
    fetchScans(token),
    fetchThreatEvents(token),
    fetchAuditLogs(token),
    fetchTools(token),
  ]);

  const elapsed = Math.round(performance.now() - started);
  const anyLive =
    health.source === "live" ||
    scans.source === "live" ||
    threats.source === "live" ||
    audits.source === "live" ||
    tools.source === "live";

  const firstError =
    health.error || scans.error || threats.error || audits.error || tools.error || null;

  return {
    latencyMs: elapsed,
    source: (anyLive ? "live" : "fallback") as TelemetrySource,
    error: anyLive ? null : firstError,
    lastSync: new Date().toLocaleTimeString("en-GB", { hour12: false }),
    counts: {
      scans: scans.data.total ?? scans.data.items.length,
      threats: threats.data.total ?? threats.data.items.length,
      audits: audits.data.total ?? audits.data.items.length,
      tools: tools.data.length,
      backendStatus: health.data.status,
    },
  };
}

export function useDashboardTelemetry(token?: string | null): DashboardTelemetryState {
  const [source, setSource] = useState<TelemetrySource>("idle");
  const [loading, setLoading] = useState<boolean>(true);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [counts, setCounts] = useState({
    scans: 0,
    threats: 0,
    audits: 0,
    tools: 0,
    backendStatus: "standby",
  });

  const refresh = useCallback(async () => {
    setLoading(true);
    const snap = await loadTelemetrySnapshot(token);
    setLatencyMs(snap.latencyMs);
    setSource(snap.source);
    setError(snap.error);
    setLastSync(snap.lastSync);
    setCounts(snap.counts);
    setLoading(false);
  }, [token]);

  useEffect(() => {
    let cancelled = false;

    loadTelemetrySnapshot(token).then((snap) => {
      if (cancelled) return;
      setLatencyMs(snap.latencyMs);
      setSource(snap.source);
      setError(snap.error);
      setLastSync(snap.lastSync);
      setCounts(snap.counts);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [token]);

  return { source, loading, latencyMs, lastSync, error, counts, refresh };
}
