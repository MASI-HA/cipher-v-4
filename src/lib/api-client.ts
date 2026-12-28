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

export interface PageResponse<T> {
  items: T[];
  total: number;
  page?: number;
  size?: number;
}

export interface ScanRecord {
  id: string;
  target: string;
  tool?: string;
  status: string;
  created_at?: string;
  summary?: Record<string, unknown>;
}

export interface ThreatEventRecord {
  id: string;
  scan_id?: string;
  severity: string;
  title: string;
  target?: string;
  tool?: string;
  created_at?: string;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  actor?: string;
  target?: string;
  status?: string;
  created_at?: string;
}

export interface ToolInfoRecord {
  name: string;
  category?: string;
  enabled?: boolean;
  description?: string;
}

const RAW_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "http://127.0.0.1:8000";
const API_V1_BASE = RAW_BASE.endsWith("/api/v1") ? RAW_BASE : `${RAW_BASE}/api/v1`;

export async function apiRequest<T>(
  path: string,
  fallbackData: T,
  options: ApiRequestOptions = {},
): Promise<ApiResult<T>> {
  const { method = "GET", token, body, timeoutMs = 6000 } = options;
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
      return { data: fallbackData, source: "fallback", error: `HTTP ${res.status}` };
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

export function fetchScans(token?: string | null, fallback: PageResponse<ScanRecord> = { items: [], total: 0 }) {
  return apiRequest<PageResponse<ScanRecord>>("/scans", fallback, { token });
}

export function fetchThreatEvents(
  token?: string | null,
  fallback: PageResponse<ThreatEventRecord> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<ThreatEventRecord>>("/events/threats", fallback, { token });
}

export function fetchAuditLogs(
  token?: string | null,
  fallback: PageResponse<AuditLogRecord> = { items: [], total: 0 },
) {
  return apiRequest<PageResponse<AuditLogRecord>>("/audit", fallback, { token });
}

export function fetchTools(token?: string | null, fallback: ToolInfoRecord[] = []) {
  return apiRequest<ToolInfoRecord[]>("/tools", fallback, { token });
}

export async function fetchHealthReady(): Promise<ApiResult<{ status: string }>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(`${RAW_BASE}/health/ready`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) {
      return { data: { status: "degraded" }, source: "fallback", error: `HTTP ${res.status}` };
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
