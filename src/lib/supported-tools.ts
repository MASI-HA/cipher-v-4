export const BACKEND_TOOLS = [
  "dig",
  "httpx",
  "nmap",
  "nuclei",
  "sherlock",
  "sqlmap",
  "subfinder",
  "theHarvester",
  "wafw00f",
  "whois",
] as const;

export type BackendTool = (typeof BACKEND_TOOLS)[number];

const UI_TO_BACKEND_TOOL: Record<string, BackendTool> = {
  dns: "dig",
  whois: "whois",
  subdomains: "subfinder",
  subdomain: "subfinder",
  port_scan: "nmap",
  portscan: "nmap",
  nmap: "nmap",
  httpx: "httpx",
  nuclei: "nuclei",
  sherlock: "sherlock",
  sqlmap: "sqlmap",
  subfinder: "subfinder",
  theharvester: "theHarvester",
  theHarvester: "theHarvester",
  wafw00f: "wafw00f",
};

export function normalizeBackendTool(tool: string): BackendTool {
  const key = tool.trim();
  if (key in UI_TO_BACKEND_TOOL) return UI_TO_BACKEND_TOOL[key];
  const lower = key.toLowerCase();
  if (lower in UI_TO_BACKEND_TOOL) return UI_TO_BACKEND_TOOL[lower];
  return "dig";
}
