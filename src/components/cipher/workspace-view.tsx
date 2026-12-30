"use client";
import { extractRunOutput } from "@/lib/run-output";
import { normalizeBackendTool } from "@/lib/supported-tools";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  Play,
  RotateCcw,
  Shield,
  Terminal,
  Wrench,
} from "lucide-react";
import { ACTIVE_CIPHER_TOOLS, type CipherTool } from "@/lib/cipher-data";
import { useCipherStore, type CipherView } from "@/lib/cipher-store";

interface WorkspaceStoreSlice {
  selectedTool?: CipherTool | null;
  setView?: (v: CipherView) => void;
  pushLog?: (entry: {
    type: "info" | "success" | "warning" | "error" | "exec";
    msg: string;
  }) => void;
}

interface LogLine {
  id: string;
  ts: string;
  level: "INFO" | "OK" | "WARN" | "ERR";
  text: string;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "";

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return (
    window.localStorage.getItem("cipher_access_token") ||
    window.sessionStorage.getItem("cipher_access_token")
  );
}

export function WorkspaceView() {
  const store = useCipherStore() as unknown as WorkspaceStoreSlice;
  const initialTool = store.selectedTool ?? ACTIVE_CIPHER_TOOLS[0];

  const [toolId, setToolId] = useState<string>(initialTool?.id ?? "");
  const [target, setTarget] = useState<string>("edge-gateway.internal");
  const [profile, setProfile] = useState<"stealth" | "standard" | "deep">(
    "standard",
  );
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeScanId, setActiveScanId] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: "init-1",
      ts: "00:00.01",
      level: "INFO",
      text: "Ops Workspace initialized. Select a target and run module telemetry.",
    },
  ]);

  const sourceRef = useRef<EventSource | null>(null);
  const pollRef = useRef<number | null>(null);

  const activeTool = useMemo(
    () => ACTIVE_CIPHER_TOOLS.find((t) => t.id === toolId) ?? initialTool,
    [toolId, initialTool],
  );

  const appendLog = (level: LogLine["level"], text: string) => {
    const ts = new Date().toTimeString().slice(0, 8);
    setLogs((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ts,
        level,
        text,
      },
    ]);
    store.pushLog?.({
      type:
        level === "OK"
          ? "success"
          : level === "WARN"
            ? "warning"
            : level === "ERR"
              ? "error"
              : "info",
      msg: text,
    });
  };

  const cleanupStream = () => {
    sourceRef.current?.close();
    sourceRef.current = null;
    if (pollRef.current !== null) {
      window.clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  useEffect(() => () => cleanupStream(), []);

  const attachTelemetry = (scanId: string) => {
    cleanupStream();
    setActiveScanId(scanId);

    const token = getAuthToken();
    const streamUrl = `${API_BASE}/api/v1/scans/${encodeURIComponent(scanId)}/stream`;

    const es = new EventSource(streamUrl);
    sourceRef.current = es;

    es.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as {
          event?: string;
          data?: { chunk?: string; error?: string; status?: string };
        };
        if (parsed.data?.chunk) {
          appendLog("INFO", parsed.data.chunk.trimEnd());
        }
        if (
          parsed.event === "scan.completed" ||
          parsed.event === "scan.failed" ||
          parsed.event === "scan.blocked"
        ) {
          const isOk = parsed.event === "scan.completed";
          appendLog(
            isOk ? "OK" : "ERR",
            parsed.data?.error
              ? `Scan finished with error: ${parsed.data.error}`
              : `Scan event: ${parsed.event}`,
          );
          setRunning(false);
          cleanupStream();
        }
      } catch {
        if (event.data) appendLog("INFO", event.data);
      }
    };

    es.onerror = () => {
      es.close();
      sourceRef.current = null;
      if (pollRef.current !== null) return;
      pollRef.current = window.setInterval(async () => {
        try {
          const headers: HeadersInit = {};
          if (token) headers.Authorization = `Bearer ${token}`;
          const res = await fetch(
            `${API_BASE}/api/v1/scans/${encodeURIComponent(scanId)}`,
            { headers },
          );
          if (!res.ok) return;
          const scan = (await res.json()) as {
            status?: string;
            error?: string | null;
            stdout?: string;
          };
          if (
            scan.status === "completed" ||
            scan.status === "failed" ||
            scan.status === "timeout"
          ) {
            appendLog(
              scan.status === "completed" ? "OK" : "ERR",
              scan.error
                ? `Scan ${scan.status}: ${scan.error}`
                : `Scan ${scan.status}.`,
            );
            const runText = extractRunOutput(scan as unknown as Record<string, unknown>);
            if (runText) {
              appendLog("INFO", runText);
            } else if (scan.status === "completed") {
              appendLog("WARN", "Completed with empty output payload.");
            }
            setRunning(false);
            cleanupStream();
          }
        } catch {
          // keep polling until unmount or completion
        }
      }, 2500);
    };
  };

  const runModule = async () => {
    const cleanTarget = target.trim();
    if (!cleanTarget || running) return;

    setRunning(true);
    const moduleName = activeTool?.id || activeTool?.name || "nmap";
    appendLog(
      "INFO",
      `[${moduleName}] profile=${profile} target=${cleanTarget}`,
    );

    try {
      const token = getAuthToken();
      const headers: HeadersInit = { "Content-Type": "application/json" };
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(`${API_BASE}/api/v1/scans`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          tool: normalizeBackendTool(moduleName),
          target: cleanTarget,
          profile,
        }),
      });

      if (!res.ok) {
        const bodyText = await res.text();
        throw new Error(bodyText || `HTTP ${res.status}`);
      }

      const data = (await res.json()) as { id?: string; scan_id?: string };
      const scanId = data.id ?? data.scan_id;
      if (!scanId) {
        throw new Error("Backend did not return a scan id.");
      }

      appendLog("OK", `Queued scan ${scanId}; attaching live telemetry...`);
      attachTelemetry(scanId);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to start scan.";
      appendLog("ERR", message);
      setRunning(false);
      cleanupStream();
    }
  };

  const copyLogs = async () => {
    const payload = logs
      .map((l) => `[${l.ts}] ${l.level} ${l.text}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl cipher-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 cipher-card">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              Ops Workspace
            </h1>
            <p className="text-xs text-slate-400">
              Interactive target execution, parameter tuning & live console
              {activeScanId ? ` Â· scan ${activeScanId.slice(0, 8)}` : ""}
            </p>
          </div>
        </div>

        {store.setView && (
          <button
            type="button"
            onClick={() => store.setView?.("arsenal")}
            className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
          >
            Back to Arsenal
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <section className="soc-panel flex flex-col gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl lg:col-span-4 cipher-card">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Active Module
            </label>
            <select
              value={activeTool?.id ?? ""}
              onChange={(e) => setToolId(e.target.value)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#050911] px-3 text-xs text-slate-100 outline-none focus:border-cyan-400/45"
            >
              {ACTIVE_CIPHER_TOOLS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Target Endpoint / Domain
            </label>
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g. 10.0.0.14 or api.example.com"
              className="h-9 w-full rounded-lg border border-white/10 bg-[#050911] px-3 font-mono text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/45"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Execution Profile
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(["stealth", "standard", "deep"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProfile(p)}
                  className={`rounded-lg border py-1.5 font-mono text-[11px] uppercase transition ${
                    profile === p
                      ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                      : "border-white/10 bg-[#050911] text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-[#050911]/85 p-3 text-xs text-slate-300">
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
              <Shield className="h-3.5 w-3.5" />
              Scope Guard Active
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              {activeTool?.description ??
                "Authorized telemetry & passive/active inspection profile."}
            </p>
          </div>

          <div className="mt-1 flex items-center gap-2">
            <button
              type="button"
              onClick={runModule}
              disabled={running}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-300/40 bg-gradient-to-r from-cyan-500/25 to-emerald-500/20 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/70 disabled:opacity-60 cipher-card cipher-btn"
            >
              <Play className="h-3.5 w-3.5" />
              {running ? "Running..." : "Execute Module"}
            </button>

            <button
              type="button"
              onClick={() => {
                cleanupStream();
                setRunning(false);
                setLogs([]);
              }}
              title="Clear console"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200 cipher-card"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </section>

        <section className="soc-panel flex min-h-[380px] flex-col rounded-xl border border-white/10 bg-[#050911]/95 backdrop-blur-xl lg:col-span-8 cipher-card">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <Terminal className="h-4 w-4 text-cyan-300" />
              <span>Telemetry Stream</span>
              <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] tabular-nums text-slate-400">
                {logs.length} lines
              </span>
            </div>

            <button
              type="button"
              onClick={copyLogs}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-400/35 hover:text-white cipher-btn"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Log
                </>
              )}
            </button>
          </div>

          <div className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-xs">
            {logs.length === 0 ? (
              <div className="py-16 text-center text-slate-500">
                Console cleared. Ready for next execution.
              </div>
            ) : (
              logs.map((line) => (
                <div
                  key={line.id}
                  className="flex items-start gap-2.5 rounded-md border border-white/[0.04] bg-white/[0.015] px-2.5 py-1.5"
                >
                  <span className="shrink-0 tabular-nums text-slate-500">
                    {line.ts}
                  </span>
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      line.level === "OK"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : line.level === "WARN" || line.level === "ERR"
                          ? "bg-rose-500/15 text-rose-300"
                          : "bg-cyan-500/15 text-cyan-300"
                    }`}
                  >
                    {line.level}
                  </span>
                  <span className="break-all text-slate-200">{line.text}</span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}










