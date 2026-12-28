"use client";

import { useEffect, useState } from "react";

/**
 * Real browser-side device fingerprinting.
 * Everything here comes from public Web APIs — no invasive fingerprinting,
 * just the user's own device reporting itself so the boot screen feels alive.
 */

export interface DeviceSpec {
  key: string;
  label: string;
  value: string;
  icon: string; // lucide icon name
  category: "SYSTEM" | "HARDWARE" | "DISPLAY" | "GRAPHICS" | "NETWORK" | "BROWSER" | "SESSION";
  status: "ok" | "info" | "warn";
  detail?: string;
}

export interface BatteryInfo {
  level: number | null; // 0..1
  charging: boolean | null;
}

export interface DeviceSpecsResult {
  specs: DeviceSpec[];
  battery: BatteryInfo;
  fingerprint: string; // short hash id
  ready: boolean;
}

/* ─── helpers ─── */

function detectOS(ua: string, platform: string): string {
  const p = (platform || "").toLowerCase();
  if (/windows nt 10/.test(ua)) return "Windows 10/11";
  if (/windows nt 6\.3/.test(ua)) return "Windows 8.1";
  if (/windows nt 6\.2/.test(ua)) return "Windows 8";
  if (/windows nt 6\.1/.test(ua)) return "Windows 7";
  if (/windows/.test(ua)) return "Windows";
  if (/iphone|ipad|ipod/.test(ua)) {
    const m = ua.match(/os (\d+)[_\.](\d+)/i);
    return m ? `iOS ${m[1]}.${m[2]}` : "iOS";
  }
  if (/mac os x|macintosh/.test(ua)) {
    const m = ua.match(/mac os x (\d+)[_\.](\d+)/i);
    return m ? `macOS ${m[1]}.${m[2]}` : "macOS";
  }
  if (/android (\d+)/.test(ua)) {
    const m = ua.match(/android (\d+)/i);
    return m ? `Android ${m[1]}` : "Android";
  }
  if (/linux/.test(p) || /linux/.test(ua)) return "Linux";
  if (/cros/.test(p)) return "ChromeOS";
  return p || "Unknown";
}

function detectBrowser(ua: string): { name: string; version: string } {
  if (/edg\/([\d.]+)/i.test(ua)) return { name: "Edge", version: RegExp.$1 };
  if (/opr\/([\d.]+)/i.test(ua) || /opera/.test(ua)) return { name: "Opera", version: RegExp.$1 || "" };
  if (/firefox\/([\d.]+)/i.test(ua)) return { name: "Firefox", version: RegExp.$1 };
  if (/chrome\/([\d.]+)/i.test(ua)) return { name: "Chrome", version: RegExp.$1 };
  if (/safari\/([\d.]+)/i.test(ua) && /version\/([\d.]+)/i.test(ua)) return { name: "Safari", version: RegExp.$1 };
  return { name: "Browser", version: "" };
}

function detectDeviceType(ua: string): string {
  if (/iphone|android.*mobile|windows phone/.test(ua.toLowerCase())) return "Mobile";
  if (/ipad|tablet|android(?!.*mobile)/.test(ua.toLowerCase())) return "Tablet";
  return "Desktop";
}

interface NavigatorConnectionLike {
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
}

interface BatteryManagerLike {
  level?: number;
  charging?: boolean;
}

interface NavigatorExtended extends Navigator {
  userAgentData?: { platform?: string };
  deviceMemory?: number;
  connection?: NavigatorConnectionLike;
  mozConnection?: NavigatorConnectionLike;
  webkitConnection?: NavigatorConnectionLike;
  getBattery?: () => Promise<BatteryManagerLike>;
}

function detectCPU(ua: string): string {
  const p = (navigator as NavigatorExtended).userAgentData?.platform || "";
  if (/win/.test(p.toLowerCase()) || /windows/.test(ua.toLowerCase())) return "x86_64";
  if (/mac/.test(p.toLowerCase())) return "Apple Silicon / x86_64";
  if (/linux/.test(ua.toLowerCase())) return "x86_64 / ARM";
  if (/android|iphone/.test(ua.toLowerCase())) return "ARM";
  return "x86_64";
}

function getGPU(): { vendor: string; renderer: string } {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return { vendor: "Unavailable", renderer: "Software" };
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const vendor = gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || "Unknown";
      const renderer = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "Unknown";
      return { vendor, renderer };
    }
    return {
      vendor: gl.getParameter(gl.VENDOR) || "Unknown",
      renderer: gl.getParameter(gl.RENDERER) || "Unknown",
    };
  } catch {
    return { vendor: "Unavailable", renderer: "Software" };
  }
}

function shortenGPU(renderer: string): string {
  // Trim ugly ANGLE strings down to a clean name
  return renderer
    .replace(/^ANGLE\s*\(/, "")
    .replace(/\)$/, "")
    .split(/,/)[0]
    .trim()
    .slice(0, 64);
}

function formatBytes(bytes: number): string {
  if (bytes >= 1e12) return (bytes / 1e12).toFixed(2) + " TB";
  if (bytes >= 1e9) return (bytes / 1e9).toFixed(2) + " GB";
  if (bytes >= 1e6) return (bytes / 1e6).toFixed(1) + " MB";
  if (bytes >= 1e3) return (bytes / 1e3).toFixed(0) + " KB";
  return bytes + " B";
}

function shortHash(s: string, len = 12): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  const hex = (h >>> 0).toString(16).padStart(8, "0");
  // mix in length so different lengths differ
  return (hex + (s.length.toString(16))).slice(0, len).toUpperCase();
}

/* ─── main hook ─── */

export function useDeviceSpecs(): DeviceSpecsResult {
  const [result, setResult] = useState<DeviceSpecsResult>({
    specs: [],
    battery: { level: null, charging: null },
    fingerprint: "",
    ready: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function gather() {
      const nav = navigator as NavigatorExtended;
      const ua = nav.userAgent || "";
      const platform = nav.platform || "";
      const browser = detectBrowser(ua);
      const os = detectOS(ua, platform);
      const deviceType = detectDeviceType(ua);
      const cpuArch = detectCPU(ua);

      // CPU cores
      const cores = nav.hardwareConcurrency || 0;

      // Approximate RAM (Chrome only — deviceMemory is in GB, capped at 8)
      const ramApprox = nav.deviceMemory ? `${nav.deviceMemory} GB (approx)` : "Restricted";

      // Display
      const sw = window.screen.width;
      const sh = window.screen.height;
      const availW = window.screen.availWidth;
      const availH = window.screen.availHeight;
      const dpr = window.devicePixelRatio || 1;
      const colorDepth = window.screen.colorDepth || 24;
      const orientation =
        (window.screen.orientation && window.screen.orientation.type) ||
        (sw > sh ? "landscape" : "portrait");

      // GPU
      const gpu = getGPU();

      // Network
      const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
      const netType = conn?.effectiveType || "unknown";
      const downlink = typeof conn?.downlink === "number" ? `${conn.downlink} Mbps` : "n/a";
      const rtt = typeof conn?.rtt === "number" ? `${conn.rtt} ms` : "n/a";
      const online = nav.onLine;

      // Touch
      const touchPoints = nav.maxTouchPoints || 0;
      const touchSupport = touchPoints > 0 ? `${touchPoints} points` : "none";

      // Storage
      let storageQuota = "n/a";
      let storageUsed = "n/a";
      try {
        if (nav.storage?.estimate) {
          const est = await nav.storage.estimate();
          if (est.quota) storageQuota = formatBytes(est.quota);
          if (est.usage) storageUsed = formatBytes(est.usage);
        }
      } catch {}

      // Timezone / locale
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
      const lang = nav.language || "en";
      const langs = (nav.languages || []).slice(0, 3).join(", ") || lang;

      // Cookies
      const cookies = nav.cookieEnabled ? "enabled" : "disabled";

      // Online status
      const onlineStatus = online ? "online" : "offline";

      // Build fingerprint seed
      const seed = [ua, platform, cores, ramApprox, sw, sh, dpr, gpu.renderer, tz, lang].join("|");
      const fingerprint = "CIPHER-" + shortHash(seed, 12);

      const specs: DeviceSpec[] = [
        // SYSTEM
        {
          key: "os",
          label: "Operating System",
          value: os,
          icon: "Monitor",
          category: "SYSTEM",
          status: "ok",
          detail: `${deviceType} device`,
        },
        {
          key: "device",
          label: "Device Type",
          value: deviceType,
          icon: "Smartphone",
          category: "SYSTEM",
          status: "info",
          detail: platform || "platform unspecified",
        },
        {
          key: "arch",
          label: "Architecture",
          value: cpuArch,
          icon: "Cpu",
          category: "SYSTEM",
          status: "ok",
        },
        {
          key: "fp",
          label: "Session Fingerprint",
          value: fingerprint,
          icon: "Fingerprint",
          category: "SYSTEM",
          status: "info",
          detail: "client-derived · no server storage",
        },
        // HARDWARE
        {
          key: "cores",
          label: "CPU Cores",
          value: cores ? `${cores} logical cores` : "Restricted",
          icon: "Cpu",
          category: "HARDWARE",
          status: cores ? "ok" : "warn",
          detail: "navigator.hardwareConcurrency",
        },
        {
          key: "ram",
          label: "Memory (approx)",
          value: ramApprox,
          icon: "MemoryStick",
          category: "HARDWARE",
          status: ramApprox === "Restricted" ? "warn" : "ok",
          detail: "navigator.deviceMemory (Chrome only)",
        },
        {
          key: "storage",
          label: "Storage Quota",
          value: storageQuota,
          icon: "HardDrive",
          category: "HARDWARE",
          status: storageQuota === "n/a" ? "warn" : "ok",
          detail: storageUsed === "n/a" ? undefined : `${storageUsed} in use`,
        },
        {
          key: "touch",
          label: "Touch Input",
          value: touchSupport,
          icon: "Hand",
          category: "HARDWARE",
          status: touchPoints > 0 ? "info" : "ok",
        },
        // DISPLAY
        {
          key: "screen",
          label: "Screen Resolution",
          value: `${sw} × ${sh}`,
          icon: "Monitor",
          category: "DISPLAY",
          status: "ok",
          detail: `${availW} × ${availH} available`,
        },
        {
          key: "dpr",
          label: "Pixel Ratio",
          value: `${dpr}×`,
          icon: "Grid3x3",
          category: "DISPLAY",
          status: "ok",
          detail: `effective ${Math.round(sw * dpr)} × ${Math.round(sh * dpr)}`,
        },
        {
          key: "color",
          label: "Color Depth",
          value: `${colorDepth}-bit`,
          icon: "Palette",
          category: "DISPLAY",
          status: "ok",
          detail: orientation,
        },
        // GRAPHICS
        {
          key: "gpu",
          label: "GPU Renderer",
          value: shortenGPU(gpu.renderer),
          icon: "Gpu",
          category: "GRAPHICS",
          status: gpu.renderer === "Software" ? "warn" : "ok",
          detail: gpu.vendor,
        },
        {
          key: "webgl",
          label: "WebGL",
          value: gpu.renderer === "Software" ? "Software" : "Hardware accel",
          icon: "Box",
          category: "GRAPHICS",
          status: gpu.renderer === "Software" ? "warn" : "ok",
        },
        // NETWORK
        {
          key: "net",
          label: "Connection",
          value: online ? `Online · ${netType.toUpperCase()}` : "Offline",
          icon: "Wifi",
          category: "NETWORK",
          status: online ? "ok" : "warn",
          detail: online ? `${downlink} · ${rtt}` : "no network",
        },
        {
          key: "ip-info",
          label: "IP Visibility",
          value: "Client-side only",
          icon: "Globe",
          category: "NETWORK",
          status: "info",
          detail: "no remote lookup performed",
        },
        // BROWSER
        {
          key: "browser",
          label: "Browser",
          value: `${browser.name} ${browser.version.split(".")[0] || ""}`.trim(),
          icon: "Compass",
          category: "BROWSER",
          status: "ok",
          detail: browser.version,
        },
        {
          key: "lang",
          label: "Language",
          value: lang,
          icon: "Languages",
          category: "BROWSER",
          status: "ok",
          detail: langs,
        },
        {
          key: "tz",
          label: "Timezone",
          value: tz,
          icon: "Clock",
          category: "BROWSER",
          status: "ok",
          detail: new Date().toString().split(" ").slice(-2).join(" "),
        },
        {
          key: "cookies",
          label: "Cookies",
          value: cookies,
          icon: "Cookie",
          category: "BROWSER",
          status: cookies === "enabled" ? "ok" : "warn",
        },
        // SESSION
        {
          key: "session",
          label: "Session ID",
          value: fingerprint.slice(-8),
          icon: "Hash",
          category: "SESSION",
          status: "info",
        },
      ];

      // Battery (async, fills in after first paint)
      let battery: BatteryInfo = { level: null, charging: null };
      try {
        if (nav.getBattery) {
          const b = await nav.getBattery();
          battery = { level: b.level ?? null, charging: b.charging ?? null };
        }
      } catch {}

      if (cancelled) return;
      setResult({ specs, battery, fingerprint, ready: true });
    }

    // tiny delay so we don't block first paint
    const t = setTimeout(gather, 50);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);

  return result;
}
