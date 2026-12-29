"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchAuditLogs,
  fetchHealthReady,
  fetchScans,
  fetchThreatEvents,
  fetchTools,
  readStoredAuthToken,
  type TelemetrySource,
} from "@/lib/api-client";

export interface DashboardTelemetryState {
  source: TelemetrySource;
  loading: boolean;
  latencyMs: number | null;
  lastSync: string | null;
  error: string | null;
  degraded: boolean;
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
  const effectiveToken = token ?? readStoredAuthToken();

  const [health, scans, threats, audits, tools] = await Promise.all([
    fetchHealthReady(),
    fetchScans(effectiveToken),
    fetchThreatEvents(effectiveToken),
    fetchAuditLogs(effectiveToken),
    fetchTools(effectiveToken),
  ]);

  const elapsed = Math.round(performance.now() - started);
  const results = [health, scans, threats, audits, tools];
  const liveCount = results.filter((r) => r.source === "live").length;
  const source: TelemetrySource =
    liveCount === results.length
      ? "live"
      : liveCount > 0
        ? "fallback"
        : "fallback";

  const errors = results
    .map((r) => r.error)
    .filter((e): e is string => Boolean(e));

  return {
    latencyMs: elapsed,
    source,
    degraded: liveCount < results.length,
    error: errors.length ? errors.join(" | ") : null,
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

export function useDashboardTelemetry(
  token?: string | null,
): DashboardTelemetryState {
  const [source, setSource] = useState<TelemetrySource>("idle");
  const [loading, setLoading] = useState<boolean>(true);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [degraded, setDegraded] = useState<boolean>(false);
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
    setDegraded(snap.degraded);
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
      setDegraded(snap.degraded);
      setError(snap.error);
      setLastSync(snap.lastSync);
      setCounts(snap.counts);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [token]);

  return {
    source,
    loading,
    latencyMs,
    lastSync,
    error,
    degraded,
    counts,
    refresh,
  };
}
