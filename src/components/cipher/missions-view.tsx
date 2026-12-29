"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Crosshair,
  Pause,
  Play,
  Plus,
  Radar,
} from "lucide-react";

interface MissionItem {
  id: string;
  title: string;
  scope: string;
  status: "active" | "scheduled" | "completed";
  progress: number;
  cadence: string;
}

const INITIAL_MISSIONS: MissionItem[] = [
  {
    id: "MSN-101",
    title: "Emerging Tech Telemetry Sweep",
    scope: "Scheduled intel sweep of emerging tech assets & ASN drift",
    status: "active",
    progress: 68,
    cadence: "Every 6h",
  },
  {
    id: "MSN-102",
    title: "Edge Certificate & Cipher Audit",
    scope: "APAC & EU reverse proxies",
    status: "scheduled",
    progress: 0,
    cadence: "Daily 02:00 UTC",
  },
  {
    id: "MSN-103",
    title: "Perimeter Exposure Baseline",
    scope: "Core external endpoints",
    status: "completed",
    progress: 100,
    cadence: "Completed",
  },
];

export function MissionsView() {
  const [missions, setMissions] = useState<MissionItem[]>(INITIAL_MISSIONS);
  const [filter, setFilter] = useState<"all" | MissionItem["status"]>("all");
  const [newTitle, setNewTitle] = useState("");

  const filtered = useMemo(() => {
    if (filter === "all") return missions;
    return missions.filter((m) => m.status === filter);
  }, [missions, filter]);

  const toggleMission = (id: string) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (m.status === "active") return { ...m, status: "scheduled" };
        if (m.status === "scheduled") {
          return { ...m, status: "active", progress: Math.max(m.progress, 15) };
        }
        return m;
      }),
    );
  };

  const addMission = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    setMissions((prev) => [
      {
        id: `MSN-${Math.floor(200 + Math.random() * 799)}`,
        title,
        scope: "Custom SOC monitoring campaign",
        status: "scheduled",
        progress: 0,
        cadence: "Manual / On-Demand",
      },
      ...prev,
    ]);
    setNewTitle("");
  };

  return (
    <div className="flex flex-col gap-3 text-slate-100">
      <div className="soc-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080e17]/85 p-3.5 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Crosshair className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              Operations Missions
            </h1>
            <p className="text-xs text-slate-400">
              Recurring sweeps, active campaigns & automated collection queues
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", "active", "scheduled", "completed"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] uppercase transition ${
                filter === st
                  ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-[#050911] text-slate-400 hover:text-slate-100"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Create */}
      <form
        onSubmit={addMission}
        className="soc-panel flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#080e17]/80 p-3 backdrop-blur-xl"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New mission title (e.g. Subdomain Certificate Watch)..."
          className="h-9 min-w-[220px] flex-1 rounded-lg border border-white/10 bg-[#050911] px-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/45"
        />
        <button
          type="submit"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-cyan-300/40 bg-cyan-400/15 px-3.5 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
        >
          <Plus className="h-4 w-4" />
          Queue Mission
        </button>
      </form>

      {/* Mission Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((mission) => (
          <section
            key={mission.id}
            className="soc-panel flex flex-col justify-between rounded-xl border border-white/10 bg-[#080e17]/85 p-4 backdrop-blur-xl"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-cyan-300">{mission.id}</span>
                <span className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 uppercase text-slate-200">
                  {mission.status === "active" ? (
                    <Radar className="h-3 w-3 text-emerald-300" />
                  ) : mission.status === "completed" ? (
                    <CheckCircle2 className="h-3 w-3 text-cyan-300" />
                  ) : (
                    <Clock className="h-3 w-3 text-amber-300" />
                  )}
                  {mission.status}
                </span>
              </div>

              <h2 className="mt-2.5 text-sm font-semibold text-white">
                {mission.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {mission.scope}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>{mission.cadence}</span>
                  <span className="tabular-nums text-slate-200">
                    {mission.progress}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{ width: `${mission.progress}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all"
                  />
                </div>
              </div>

              {mission.status !== "completed" && (
                <button
                  type="button"
                  onClick={() => toggleMission(mission.id)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/35 hover:text-white"
                >
                  {mission.status === "active" ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      Pause Sweep
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      Start Sweep
                    </>
                  )}
                </button>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
