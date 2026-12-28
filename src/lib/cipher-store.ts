"use client";

import { create } from "zustand";

export type CipherView =
  | "boot"
  | "landing"
  | "dashboard"
  | "arsenal"
  | "workspace"
  | "reports"
  | "history"
  | "settings"
  | "threatmap"
  | "network3d";

export type CipherMode = "osint" | "pentest";

export interface LogEntry {
  id: number;
  time: string;
  msg: string;
  type: "info" | "exec" | "success" | "error" | "warning";
  fa?: string;
  ansi?: boolean; // if true, msg contains ANSI color codes
}

interface CipherState {
  view: CipherView;
  mode: CipherMode;
  bootDone: boolean;
  setView: (v: CipherView) => void;
  setMode: (m: CipherMode) => void;
  setBootDone: (b: boolean) => void;
  enterApp: (mode: CipherMode) => void;
  exitToLanding: () => void;

  activeToolId: string | null;
  setActiveTool: (id: string | null) => void;

  logs: LogEntry[];
  pushLog: (msg: string, type?: LogEntry["type"], fa?: string) => void;
  clearLogs: () => void;

  scansCompleted: number;
  threatsDetected: number;
  incrementScans: () => void;
  addThreats: (n: number) => void;

  apiKeys: { shodan: string; virustotal: string; groq: string };
  setApiKey: (k: "shodan" | "virustotal" | "groq", v: string) => void;
}

let logId = 0;

export const useCipherStore = create<CipherState>((set) => ({
  view: "boot",
  mode: "osint",
  bootDone: false,
  setView: (v) => set({ view: v }),
  setMode: (m) => set({ mode: m }),
  setBootDone: (b) => set({ bootDone: b }),
  enterApp: (mode) =>
    set({
      mode,
      view: "dashboard",
      logs: [
        {
          id: ++logId,
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          msg: `CIPHER Engine v3.3 booted — ${mode.toUpperCase()} mode active`,
          type: "success",
        },
        {
          id: ++logId,
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          msg: "Zero-Trust SSRF shields: ENGAGED",
          type: "info",
        },
        {
          id: ++logId,
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          msg: "Awaiting operational commands...",
          type: "info",
        },
      ],
    }),
  exitToLanding: () => set({ view: "landing", activeToolId: null }),

  activeToolId: null,
  setActiveTool: (id) => set({ activeToolId: id }),

  logs: [],
  pushLog: (msg, type = "info", fa) =>
    set((s) => ({
      logs: [
        ...s.logs.slice(-200),
        {
          id: ++logId,
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          msg,
          type,
          fa,
        },
      ],
    })),
  clearLogs: () => set({ logs: [] }),

  scansCompleted: 0,
  threatsDetected: 0,
  incrementScans: () => set((s) => ({ scansCompleted: s.scansCompleted + 1 })),
  addThreats: (n) => set((s) => ({ threatsDetected: s.threatsDetected + n })),

  apiKeys: { shodan: "", virustotal: "", groq: "" },
  setApiKey: (k, v) => set((s) => ({ apiKeys: { ...s.apiKeys, [k]: v } })),
}));
