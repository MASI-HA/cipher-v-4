import type {
  MissionContract,
  ReportSnapshot,
  RunContract,
  ScanStatus,
  ThreatEventContract,
  ToolDescriptor,
} from "@/types/contracts";

export interface PageResponse<T> {
  items: T[];
  total: number;
  page?: number;
  size?: number;
}

export interface ApiRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  token?: string | null;
  body?: unknown;
  timeoutMs?: number;
}

export type TelemetrySource = "live" | "fallback" | "idle";

export interface ApiResult<T> {
  data: T;
  source: TelemetrySource;
  error?: string;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  actor?: string;
  target?: string;
  status?: string;
  created_at?: string;
}

export interface CreateScanPayload {
  tool: string;
  target: string;
  profile?: "stealth" | "standard" | "deep";
  missionId?: string | null;
  argv?: string[];
}

export interface ScanCreateResponse {
  id?: string;
  scan_id?: string;
  status?: ScanStatus | string;
}

const RAW_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "http://127.0.0.1:8001";
const API_V1_BASE = RAW_BASE.endsWith("/api/v1")
  ? RAW_BASE
  : `${RAW_BASE}/api/v1`;

export function readStoredAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return (
    window.localStorage.getItem("cipher_access_token") ||
    window.sessionStorage.getItem("cipher_access_token")
  );
}

export function buildScanStreamUrl(
  scanId: string,
  token?: string | null,
): string {
  const effectiveToken = token ?? readStoredAuthToken();
  const base = `${API_V1_BASE}/scans/${encodeURIComponent(scanId)}/stream`;
  return effectiveToken
    ? `${base}?token=${encodeURIComponent(effectiveToken)}`
    : base;
}

export async function apiRequest<T>(
  path: string,
  fallbackData: T,
  options: ApiRequestOptions = {},
): Promise<ApiResult<T>> {
  const {
    method = "GET",
    token = readStoredAuthToken(),
    body,
    timeoutMs = 8000,
  } = options;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${API_V1_BASE}${normalizedPath}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        data: fallbackData,
        source: "fallback",
        error: `HTTP ${res.status}`,
      };
    }

    const data = (await res.json()) as T;
    return { data, source: "live" };
  } catch (err) {
    return {
      data: fallbackData,
      source: "fallback",
      error: err instanceof Error ? err.message : "Network error",
    };
  } finally {
    clearTimeout(timer);
  }
}

const UI_TO_BACKEND_TOOL: Record<string, string> = {
  whois: "whois",
  dns: "dig",
  port_scan: "nmap",
  subdomains: "subfinder",
};

export function createScan(payload: CreateScanPayload, token?: string | null) {
  const normalizedPayload: CreateScanPayload = {
    ...payload,
    tool: UI_TO_BACKEND_TOOL[payload.tool] ?? payload.tool,
  };
  return apiRequest<ScanCreateResponse | null>("/scans", null, {
    method: "POST",
    token,
    body: normalizedPayload,
    timeoutMs: 12000,
  });
}

export function fetchScanById(scanId: string, token?: string | null) {
  return apiRequest<RunContract | null>(
    `/scans/${encodeURIComponent(scanId)}`,
    null,
    { token },
  );
}

export function fetchScans(
  token?: string | null,
  fallback: PageResponse<RunContract> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<RunContract>>("/scans", fallback, { token });
}

export function fetchThreatEvents(
  token?: string | null,
  fallback: PageResponse<ThreatEventContract> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<ThreatEventContract>>(
    "/events/threats",
    fallback,
    { token },
  );
}

export function fetchAuditLogs(
  token?: string | null,
  fallback: PageResponse<AuditLogRecord> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<AuditLogRecord>>("/audit", fallback, {
    token,
  });
}

export function fetchTools(
  token?: string | null,
  fallback: ToolDescriptor[] = [],
) {
  return apiRequest<ToolDescriptor[]>("/tools", fallback, { token });
}

export function fetchMissions(
  token?: string | null,
  fallback: PageResponse<MissionContract> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<MissionContract>>("/missions", fallback, {
    token,
  });
}

export function fetchReports(
  token?: string | null,
  fallback: PageResponse<ReportSnapshot> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<ReportSnapshot>>("/reports", fallback, {
    token,
  });
}

export async function fetchHealthReady(): Promise<
  ApiResult<{ status: string }>
> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(`${RAW_BASE}/health/ready`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) {
      return {
        data: { status: "degraded" },
        source: "fallback",
        error: `HTTP ${res.status}`,
      };
    }
    const data = (await res.json()) as { status?: string };
    return { data: { status: data.status ?? "ready" }, source: "live" };
  } catch (err) {
    return {
      data: { status: "offline" },
      source: "fallback",
      error: err instanceof Error ? err.message : "Network error",
    };
  } finally {
    clearTimeout(timer);
  }
}

