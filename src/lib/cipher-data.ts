/**
 * CIPHER â€” Mock intelligence data for the cyber-command SPA.
 * All values are illustrative; nothing touches a real backend.
 */

export type ToolCategory =
  | "Domain Name"
  | "IP & MAC Address"
  | "Email Address"
  | "Username"
  | "Web Recon"
  | "Active Scanning"
  | "Exploitation"
  | "Password Attacks"
  | "Cyber Threat Intel"
  | "Encoding / Decoding"
  | "Archives"
  | "VIP / Elite Ops";

export type ToolMode = "osint" | "pentest";

export interface CipherTool {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  description_fa: string;
  mode: ToolMode;
  risk: "Low" | "Medium" | "High" | "Critical";
  execution: "real" | "simulation" | "api-key" | "cli";
  requiresKey?: boolean;
  icon: string; // lucide icon name
  command: string;
  estDuration: number; // seconds
  tags: string[];
}

export const CIPHER_TOOLS: CipherTool[] = [
  // â”€â”€ VIP / Elite â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "auto_recon",
    name: "Auto Recon Engine",
    category: "VIP / Elite Ops",
    description: "Chained reconnaissance: WHOIS â†’ DNS â†’ Subdomain â†’ Port scan in a single pass.",
    description_fa: "Ù…ÙˆØªÙˆØ± Ø´Ù†Ø§Ø³Ø§ÛŒÛŒ Ø²Ù†Ø¬ÛŒØ±Ù‡â€ŒØ§ÛŒ",
    mode: "osint",
    risk: "Low",
    execution: "simulation",
    icon: "Radar",
    command: "auto-recon",
    estDuration: 24,
    tags: ["vip", "osint", "automated"],
  },
  {
    id: "exploit_console",
    name: "Exploit Console",
    category: "VIP / Elite Ops",
    description: "Interactive Metasploit-style session emulator (educational).",
    description_fa: "Ø´Ø¨ÛŒÙ‡â€ŒØ³Ø§Ø² Ú©Ù†Ø³ÙˆÙ„ Ø§Ú©Ø³Ù¾Ù„ÙˆÛŒØª",
    mode: "pentest",
    risk: "Critical",
    execution: "simulation",
    icon: "TerminalSquare",
    command: "msf-sim",
    estDuration: 30,
    tags: ["vip", "pentest", "simulation"],
  },
  {
    id: "playbook_engine",
    name: "Playbook Engine",
    category: "VIP / Elite Ops",
    description: "Define and execute multi-step attack playbooks with branching logic.",
    description_fa: "Ù…ÙˆØªÙˆØ± Ù¾Ù„ÛŒâ€ŒØ¨ÙˆÚ© ØªÙ‡Ø§Ø¬Ù…ÛŒ",
    mode: "pentest",
    risk: "High",
    execution: "simulation",
    icon: "Workflow",
    command: "playbook",
    estDuration: 45,
    tags: ["vip", "pentest"],
  },
  {
    id: "vuln_scanner",
    name: "Vulnerability Matrix",
    category: "VIP / Elite Ops",
    description: "Heuristic vulnerability scanner with severity scoring and remediation.",
    description_fa: "Ù…Ø§ØªØ±ÛŒØ³ Ø¢Ø³ÛŒØ¨â€ŒÙ¾Ø°ÛŒØ±ÛŒ",
    mode: "pentest",
    risk: "High",
    execution: "simulation",
    icon: "Bug",
    command: "vuln-matrix",
    estDuration: 60,
    tags: ["vip", "pentest"],
  },
  {
    id: "cipher_encoder",
    name: "Cipher Encoder",
    category: "Encoding / Decoding",
    description: "Base64, Hex, URL, ROT13, Binary â€” bidirectional with auto-detect.",
    description_fa: "Ø±Ù…Ø²Ù†Ú¯Ø§Ø± Ú†Ù†Ø¯Ø§Ù„Ú¯ÙˆØ±ÛŒØªÙ…ÛŒ",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Binary",
    command: "cipher",
    estDuration: 1,
    tags: ["vip", "util"],
  },
  {
    id: "password_audit",
    name: "Password Auditor",
    category: "Password Attacks",
    description: "Strength scoring, entropy analysis, crack-time estimation.",
    description_fa: "Ù…Ù…ÛŒØ²ÛŒ Ù‚Ø¯Ø±Øª Ú¯Ø°Ø±ÙˆØ§Ú˜Ù‡",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Lock",
    command: "pw-audit",
    estDuration: 1,
    tags: ["vip", "util"],
  },

  // â”€â”€ Domain â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "whois",
    name: "WHOIS Lookup",
    category: "Domain Name",
    description: "Registrar, registration dates, name servers, contact info.",
    description_fa: "Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø«Ø¨Øª Ø¯Ø§Ù…Ù†Ù‡",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Globe",
    command: "whois",
    estDuration: 4,
    tags: ["osint", "domain"],
  },
  {
    id: "dns",
    name: "DNS Enumeration",
    category: "Domain Name",
    description: "A, AAAA, MX, TXT, NS, CNAME, SOA records with TTL.",
    description_fa: "Ø§Ø³ØªØ®Ø±Ø§Ø¬ Ø±Ú©ÙˆØ±Ø¯Ù‡Ø§ÛŒ DNS",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Server",
    command: "dns",
    estDuration: 3,
    tags: ["osint", "dns"],
  },
  {
    id: "ssl_info",
    name: "SSL/TLS Inspector",
    category: "Domain Name",
    description: "Certificate chain, validity, issuer, SANs, TLS version.",
    description_fa: "Ø¨Ø±Ø±Ø³ÛŒ Ú¯ÙˆØ§Ù‡ÛŒ SSL",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "ShieldCheck",
    command: "ssl",
    estDuration: 3,
    tags: ["osint", "ssl"],
  },
  {
    id: "wayback",
    name: "Wayback Machine",
    category: "Archives",
    description: "Historical snapshots of a URL from archive.org.",
    description_fa: "Ù†Ø³Ø®Ù‡â€ŒÙ‡Ø§ÛŒ Ø¢Ø±Ø´ÛŒÙˆÛŒ",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Archive",
    command: "wayback",
    estDuration: 5,
    tags: ["osint", "archive"],
  },

  // â”€â”€ IP â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ip_info",
    name: "IP Intelligence",
    category: "IP & MAC Address",
    description: "Geolocation, ASN, ISP, organization for IPv4/IPv6.",
    description_fa: "Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù‡ÙˆØ´Ù…Ù†Ø¯ IP",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Router",
    command: "ipinfo",
    estDuration: 2,
    tags: ["osint", "ip"],
  },
  // â”€â”€ Web Recon â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "http_headers",
    name: "HTTP Headers",
    category: "Web Recon",
    description: "Response headers + security-header audit (CSP, HSTS, etc.).",
    description_fa: "ØªØ­Ù„ÛŒÙ„ Ù‡Ø¯Ø±Ù‡Ø§ÛŒ HTTP",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "FileCode",
    command: "headers",
    estDuration: 3,
    tags: ["osint", "web"],
  },
  {
    id: "tech_fingerprint",
    name: "Tech Fingerprint",
    category: "Web Recon",
    description: "Detect CMS, frameworks, analytics, JS libraries.",
    description_fa: "ØªØ´Ø®ÛŒØµ Ù¾Ø´ØªÙ‡ ÙÙ†Ø§ÙˆØ±ÛŒ",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Fingerprint",
    command: "fingerprint",
    estDuration: 4,
    tags: ["osint", "web"],
  },
  {
    id: "url_threat",
    name: "URL Threat Analyzer",
    category: "Cyber Threat Intel",
    description: "Heuristic phishing/redirect risk scoring for a URL.",
    description_fa: "ØªØ­Ù„ÛŒÙ„ ØªÙ‡Ø¯ÛŒØ¯ URL",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Link",
    command: "urlthreat",
    estDuration: 2,
    tags: ["osint", "threat"],
  },
  {
    id: "cve_search",
    name: "CVE Search",
    category: "Cyber Threat Intel",
    description: "Search public CVE database by keyword or product.",
    description_fa: "Ø¬Ø³ØªØ¬ÙˆÛŒ CVE",
    mode: "osint",
    risk: "Low",
    execution: "real",
    icon: "Bug",
    command: "cve",
    estDuration: 5,
    tags: ["osint", "cve"],
  },

  // â”€â”€ Pentest â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "wafw00f",
    name: "WAF Detector",
    category: "Web Recon",
    description: "Identify Web Application Firewalls protecting a target.",
    description_fa: "ØªØ´Ø®ÛŒØµ ÙØ§ÛŒØ±ÙˆØ§Ù„ ÙˆØ¨",
    mode: "pentest",
    risk: "Medium",
    execution: "cli",
    icon: "ShieldAlert",
    command: "wafw00f",
    estDuration: 8,
    tags: ["pentest", "recon"],
  },
  {
    id: "dir_brute",
    name: "Directory Brute",
    category: "Active Scanning",
    description: "Path discovery using a built-in wordlist (24 common paths).",
    description_fa: "Ú©Ø´Ù Ù…Ø³ÛŒØ±Ù‡Ø§ÛŒ Ù…Ø®ÙÛŒ",
    mode: "pentest",
    risk: "Medium",
    execution: "simulation",
    icon: "FolderSearch",
    command: "dirb",
    estDuration: 12,
    tags: ["pentest", "recon"],
  },
  {
    id: "sqli_probe",
    name: "SQLi Probe",
    category: "Exploitation",
    description: "Error-based & boolean-based SQL injection detector (safe mode).",
    description_fa: "Ú©Ø§ÙˆØ´Ú¯Ø± ØªØ²Ø±ÛŒÙ‚ SQL",
    mode: "pentest",
    risk: "High",
    execution: "simulation",
    icon: "Database",
    command: "sqli",
    estDuration: 20,
    tags: ["pentest", "exploit"],
  },
  {
    id: "xss_probe",
    name: "XSS Probe",
    category: "Exploitation",
    description: "Reflected & DOM-based XSS detection with payload sandboxing.",
    description_fa: "Ú©Ø§ÙˆØ´Ú¯Ø± XSS",
    mode: "pentest",
    risk: "High",
    execution: "simulation",
    icon: "Code",
    command: "xss",
    estDuration: 18,
    tags: ["pentest", "exploit"],
  },
  {
    id: "hash_crack",
    name: "Hash Cracker",
    category: "Password Attacks",
    description: "Dictionary attack on MD5/SHA1/SHA256 with 60-word built-in list.",
    description_fa: "Ø´Ú©Ø³ØªÙ† Ù‡Ø´",
    mode: "pentest",
    risk: "Medium",
    execution: "real",
    icon: "Key",
    command: "hashcat",
    estDuration: 6,
    tags: ["pentest", "password"],
  },

  // â”€â”€ API-key required â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "shodan",
    name: "Shodan Search",
    category: "Cyber Threat Intel",
    description: "Search engine for internet-connected devices (requires API key).",
    description_fa: "Ù…ÙˆØªÙˆØ± Ø¬Ø³ØªØ¬ÙˆÛŒ Ø¯Ø³ØªÚ¯Ø§Ù‡â€ŒÙ‡Ø§",
    mode: "osint",
    risk: "Low",
    execution: "api-key",
    requiresKey: true,
    icon: "Globe",
    command: "shodan",
    estDuration: 4,
    tags: ["osint", "api"],
  },
  {
    id: "virustotal",
    name: "VirusTotal",
    category: "Cyber Threat Intel",
    description: "Multi-engine malware & reputation check (requires API key).",
    description_fa: "Ø¨Ø±Ø±Ø³ÛŒ Ú†Ù†Ø¯Ù…ÙˆØªÙˆØ±Ù‡ Ø¨Ø¯Ø§ÙØ²Ø§Ø±",
    mode: "osint",
    risk: "Low",
    execution: "api-key",
    requiresKey: true,
    icon: "BugOff",
    command: "vt",
    estDuration: 3,
    tags: ["osint", "api"],
  },
];

export const CIPHER_CATEGORIES: ToolCategory[] = [
  "VIP / Elite Ops",
  "Domain Name",
  "IP & MAC Address",
  "Email Address",
  "Username",
  "Web Recon",
  "Active Scanning",
  "Exploitation",
  "Password Attacks",
  "Cyber Threat Intel",
  "Encoding / Decoding",
  "Archives",
];

// â”€â”€ Live event feed templates â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const EVENT_TEMPLATES: Array<{
  type: "domain" | "breach" | "dns" | "leak" | "port" | "cve";
  label: string;
  detail: string;
  severity: "info" | "warning" | "critical" | "success";
}> = [
  { type: "domain", label: "Subdomain Found", detail: "api.target-corp.com", severity: "info" },
  { type: "domain", label: "Subdomain Found", detail: "mail.target-corp.com", severity: "info" },
  { type: "domain", label: "Subdomain Found", detail: "admin.target-corp.com", severity: "warning" },
  { type: "breach", label: "Data Breach", detail: "user@target-corp.com in 3 leaks", severity: "critical" },
  { type: "dns", label: "DNS Record", detail: "A â†’ 203.0.113.42", severity: "info" },
  { type: "dns", label: "DNS Record", detail: "MX â†’ 10 mail.target-corp.com", severity: "info" },
  { type: "leak", label: "Credential Leak", detail: "admin:5f4dcc3b5aa765d61d8327deb882cf99", severity: "critical" },
  { type: "port", label: "Open Port", detail: "443/tcp â€” HTTPS (Cloudflare)", severity: "success" },
  { type: "port", label: "Open Port", detail: "22/tcp â€” SSH (OpenSSH 8.9p1)", severity: "warning" },
  { type: "cve", label: "CVE Match", detail: "CVE-2024-3094 â€” XZ Utils backdoor", severity: "critical" },
  { type: "cve", label: "CVE Match", detail: "CVE-2023-44487 â€” HTTP/2 Rapid Reset", severity: "warning" },
  { type: "leak", label: "S3 Bucket", detail: "target-corp-backups â€” public read", severity: "critical" },
];

// â”€â”€ Terminal log lines for streaming simulation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const TERMINAL_SCRIPTS: Record<string, string[]> = {
  auto_recon: [
    "[*] Initializing Auto-Recon engine v3.2",
    "[*] Target locked: ${target}",
    "[+] WHOIS query dispatched â†’ registrar: GoDaddy.com, LLC",
    "[+] DNS resolution: A=203.0.113.42, MX=mail.${target}",
    "[+] Subdomain enumeration via crt.sh â†’ 14 hosts discovered",
    "[!] Exposed dev environment: dev.${target}:8080",
    "[+] Port scan complete: 22/tcp, 80/tcp, 443/tcp, 8080/tcp",
    "[+] TLS cert valid â€” issuer: Let's Encrypt, expires in 89 days",
    "[*] Generating attack-surface report...",
    "[+] Recon finished in 24.3s â€” 4 high-value findings",
  ],
  port_scan: [
    "[*] Starting Nmap-like scan against ${target}",
    "[*] Probing 22 common TCP ports in parallel (30 workers)",
    "[+] 22/tcp   open  ssh        OpenSSH 8.9p1 Ubuntu",
    "[+] 80/tcp   open  http       nginx 1.24.0",
    "[+] 443/tcp  open  https      nginx 1.24.0",
    "[+] 8080/tcp open  http-proxy",
    "[!] 3306/tcp filtered mysql",
    "[+] Scan complete in 14.8s â€” 4 open, 1 filtered",
  ],
  vuln_scanner: [
    "[*] Spider: crawling ${target} (depth=3, max=200 pages)",
    "[+] Crawled 47 unique endpoints in 2.1s",
    "[*] Testing for SQL Injection (12 payloads per param)",
    "[!] CRITICAL: id param vulnerable to error-based SQLi",
    "[*] Testing for XSS (28 payloads per param)",
    "[!] HIGH: q param vulnerable to reflected XSS",
    "[*] Analyzing security headers...",
    "[!] MEDIUM: HSTS, CSP, X-Frame-Options missing",
    "[*] Generating remediation report...",
    "[+] Scan complete: 4 vulnerabilities (1 critical, 1 high, 2 medium)",
  ],
  default: [
    "[*] Initializing module...",
    "[*] Target acquired: ${target}",
    "[*] Establishing secure channel...",
    "[+] Channel encrypted (AES-256-GCM)",
    "[*] Executing payload...",
    "[+] Operation completed successfully",
    "[*] Tearing down session...",
    "[+] Session terminated cleanly",
  ],
};

// â”€â”€ Mock scan history â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export interface ScanHistoryEntry {
  id: string;
  tool: string;
  target: string;
  status: "completed" | "failed" | "running";
  risk: "Low" | "Medium" | "High" | "Critical";
  duration: number;
  timestamp: string;
  findings: number;
}

export const SCAN_HISTORY: ScanHistoryEntry[] = [
  { id: "SCN-7842", tool: "Auto Recon Engine", target: "acme-corp.io", status: "completed", risk: "High", duration: 24.3, timestamp: "2026-11-09 09:42:11", findings: 8 },
  { id: "SCN-7841", tool: "Vulnerability Matrix", target: "shop.example.com", status: "completed", risk: "Critical", duration: 58.7, timestamp: "2026-11-09 09:31:54", findings: 4 },
  { id: "SCN-7838", tool: "SQLi Probe", target: "testphp.vulnweb.com", status: "failed", risk: "High", duration: 4.2, timestamp: "2026-11-09 08:41:13", findings: 0 },
  { id: "SCN-7837", tool: "WHOIS Lookup", target: "example.org", status: "completed", risk: "Low", duration: 1.8, timestamp: "2026-11-09 08:30:00", findings: 1 },
  { id: "SCN-7836", tool: "Hash Cracker", target: "5f4dcc3b5aa765d61d8327deb882cf99", status: "completed", risk: "Medium", duration: 0.4, timestamp: "2026-11-08 22:14:47", findings: 1 },
  { id: "SCN-7835", tool: "Wayback Machine", target: "archive.example.com", status: "completed", risk: "Low", duration: 4.7, timestamp: "2026-11-08 21:58:30", findings: 23 },
];

// â”€â”€ Entity graph for workspace â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const ENTITY_GRAPH = {
  nodes: [
    { id: "root", label: "target-corp.com", type: "domain", color: "#06B6D4", info: "Primary target domain â€” registered 2014-03-12 via GoDaddy" },
    { id: "ip", label: "203.0.113.42", type: "ip", color: "#10B981", info: "Resolved A record â€” ISP: Cloudflare, ASN: 13335" },
    { id: "sub1", label: "api.target-corp.com", type: "subdomain", color: "#A78BFA", info: "REST API endpoint â€” versioned /v1, /v2" },
    { id: "sub2", label: "admin.target-corp.com", type: "subdomain", color: "#F43F5E", info: "Admin panel â€” exposed, no auth gating" },
    { id: "sub3", label: "mail.target-corp.com", type: "subdomain", color: "#A78BFA", info: "Mail server â€” Postfix 3.7" },
    { id: "sub4", label: "dev.target-corp.com", type: "subdomain", color: "#F59E0B", info: "Dev environment â€” debug mode enabled" },
    { id: "email", label: "admin@target-corp.com", type: "email", color: "#06B6D4", info: "Found in 3 data breaches" },
    { id: "cve", label: "CVE-2024-3094", type: "cve", color: "#F43F5E", info: "XZ Utils backdoor â€” critical severity" },
  ],
  links: [
    { source: "root", target: "ip" },
    { source: "root", target: "sub1" },
    { source: "root", target: "sub2" },
    { source: "root", target: "sub3" },
    { source: "root", target: "sub4" },
    { source: "root", target: "email" },
    { source: "ip", target: "cve" },
  ],
};

// â”€â”€ Threat intel feed â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const THREAT_INTEL = [
  { type: "Open Port", severity: "Medium" as const, detail: "Port 22/tcp â€” SSH exposed to internet" },
  { type: "Data Breach", severity: "Critical" as const, detail: "admin@target-corp.com found in 3 leaks (Collection #1, LinkedIn, Dropbox)" },
  { type: "Exposed Admin", severity: "Critical" as const, detail: "admin.target-corp.com â€” no rate limiting, weak password policy" },
  { type: "Dev Environment", severity: "High" as const, detail: "dev.target-corp.com â€” debug mode, stack traces exposed" },
  { type: "Missing Headers", severity: "Medium" as const, detail: "CSP, HSTS, X-Frame-Options all absent" },
  { type: "Outdated Software", severity: "High" as const, detail: "nginx 1.18.0 â€” 4 known CVEs" },
];

// â”€â”€ Timeline â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const TIMELINE = [
  { date: "2026-11-09", event: "Live scan initiated", source: "CIPHER Engine" },
  { date: "2026-11-02", event: "SSL certificate renewed", source: "CT Logs" },
  { date: "2026-08-15", event: "Subdomain dev. added", source: "crt.sh" },
  { date: "2026-03-12", event: "Domain registration renewed", source: "WHOIS" },
  { date: "2014-03-12", event: "Domain originally registered", source: "WHOIS" },
];

// â”€â”€ Geo markers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const GEO_MARKERS = [
  { city: "San Francisco", country: "USA", ip: "203.0.113.42", lat: 37.77, lng: -122.41, label: "Primary" },
  { city: "Frankfurt", country: "Germany", ip: "198.51.100.7", lat: 50.11, lng: 8.68, label: "Mirror" },
  { city: "Singapore", country: "SG", ip: "203.0.113.99", lat: 1.35, lng: 103.81, label: "CDN edge" },
];

const ALLOWED_TOOL_IDS = new Set<string>(["whois", "dns", "port_scan", "subdomains"]);
export const ACTIVE_CIPHER_TOOLS = CIPHER_TOOLS.filter((t) => ALLOWED_TOOL_IDS.has(t.id));

