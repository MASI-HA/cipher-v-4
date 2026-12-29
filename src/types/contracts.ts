export type ToolName =
  | "nmap"
  | "nuclei"
  | "sqlmap"
  | "subfinder"
  | "httpx"
  | "whois"
  | "dig"
  | "theHarvester"
  | "sherlock"
  | "wafw00f";

export type ToolCategory = "recon" | "web" | "network" | "osint";

export interface ToolDescriptor {
  name: ToolName;
  displayName: string;
  category: ToolCategory;
  supportsUrlTarget: boolean;
  defaultArgs: string[];
  description: string;
}

export type ScanStatus =
  | "queued"
  | "validating"
  | "running"
  | "completed"
  | "failed"
  | "cancelled"
  | "timeout";

export type EventSeverity = "info" | "low" | "medium" | "high" | "critical";

export interface RunContract {
  id: string;
  userId: string;
  missionId?: string | null;
  tool: ToolName;
  target: string;
  resolvedIps: string[];
  argv: string[];
  status: ScanStatus;
  exitCode?: number | null;
  startedAt?: string | null;
  finishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  error?: string | null;
}

export interface ThreatEventContract {
  id: string;
  scanId: string;
  missionId?: string | null;
  kind: string;
  severity: EventSeverity;
  title: string;
  description: string;
  sourceIp?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  createdAt: string;
}

export type ReportFormat = "json" | "markdown" | "pdf";

export interface ReportSnapshot {
  id: string;
  missionId?: string | null;
  scanIds: string[];
  title: string;
  format: ReportFormat;
  summary: string;
  generatedAt: string;
}

export type MissionStatus = "draft" | "active" | "completed" | "archived";

export interface MissionContract {
  id: string;
  title: string;
  objective: string;
  targets: string[];
  status: MissionStatus;
  runIds: string[];
  reportIds: string[];
  createdAt: string;
  updatedAt: string;
}
