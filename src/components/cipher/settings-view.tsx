"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Key,
  Save,
  Check,
  Shield,
  Cpu,
  Globe,
  Lock,
  Zap,
  Activity,
  Bell,
  Palette,
  Database,
} from "lucide-react";
import { useCipherStore } from "@/lib/cipher-store";
import { cn } from "@/lib/utils";

export function SettingsView() {
  const { apiKeys, setApiKey } = useCipherStore();
  const [saved, setSaved] = useState(false);
  const [safeMode, setSafeMode] = useState(true);
  const [liveTools, setLiveTools] = useState(false);
  const [telemetry, setTelemetry] = useState(true);
  const [notif, setNotif] = useState(true);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[#06B6D4]">
          ▸ Platform Settings
        </div>
        <h1 className="text-2xl font-bold text-white">Configuration</h1>
        <p className="mt-1 text-sm text-[var(--cipher-muted)]">
          Manage API keys, security policies, and operational preferences.
        </p>
      </motion.div>

      <div className="space-y-6">
        {/* API Keys */}
        <Section
          icon={Key}
          title="API Integrations"
          desc="External services that enhance CIPHER's intelligence capabilities."
        >
          <ApiKeyField
            label="Shodan API Key"
            placeholder="SH-xxxxx..."
            value={apiKeys.shodan}
            onChange={(v) => setApiKey("shodan", v)}
            docsUrl="https://account.shodan.io"
            desc="Required for Shodan Search module — Internet-connected device queries."
          />
          <ApiKeyField
            label="VirusTotal API Key"
            placeholder="VT-xxxxx..."
            value={apiKeys.virustotal}
            onChange={(v) => setApiKey("virustotal", v)}
            docsUrl="https://www.virustotal.com/gui/my-apikey"
            desc="Required for VirusTotal module — multi-engine malware scanning."
          />
          <ApiKeyField
            label="Groq AI API Key"
            placeholder="gsk_xxxxx..."
            value={apiKeys.groq}
            onChange={(v) => setApiKey("groq", v)}
            docsUrl="https://console.groq.com"
            desc="Optional — enables AI-powered analysis of scan output."
          />
        </Section>

        {/* Security */}
        <Section
          icon={Shield}
          title="Security Policies"
          desc="Operational safeguards. Modify with caution."
        >
          <ToggleRow
            icon={Lock}
            label="Safe Mode"
            desc="Blocks dangerous tools (hydra, hashcat, msfconsole) from executing."
            value={safeMode}
            onChange={setSafeMode}
          />
          <ToggleRow
            icon={Zap}
            label="Allow Live CLI Tools"
            desc="Permits direct execution of installed CLI binaries (nmap, sqlmap, etc.)."
            value={liveTools}
            onChange={setLiveTools}
            warning
          />
          <ToggleRow
            icon={Activity}
            label="Telemetry"
            desc="Send anonymized usage metrics to improve the platform."
            value={telemetry}
            onChange={setTelemetry}
          />
        </Section>

        {/* Preferences */}
        <Section
          icon={Palette}
          title="Interface Preferences"
          desc="Customize the CIPHER experience."
        >
          <ToggleRow
            icon={Bell}
            label="Notifications"
            desc="Show toast notifications for scan completion and threat detection."
            value={notif}
            onChange={setNotif}
          />
          <div className="rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/40 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Palette className="h-4 w-4 text-[#06B6D4]" />
              <span className="text-sm font-medium text-white">Accent Theme</span>
            </div>
            <div className="flex gap-3">
              {[
                { name: "Cyan", color: "#06B6D4" },
                { name: "Emerald", color: "#10B981" },
                { name: "Violet", color: "#A78BFA" },
                { name: "Rose", color: "#F43F5E" },
                { name: "Amber", color: "#F59E0B" },
              ].map((t) => (
                <button
                  key={t.name}
                  className="group flex flex-col items-center gap-1.5"
                  title={t.name}
                >
                  <div
                    className="h-8 w-8 rounded-full border-2 transition-all group-hover:scale-110"
                    style={{
                      background: t.color,
                      borderColor: t.name === "Cyan" ? "white" : "transparent",
                      boxShadow: t.name === "Cyan" ? `0 0 12px ${t.color}` : "none",
                    }}
                  />
                  <span className="text-[9px] uppercase tracking-wider text-[var(--cipher-muted)]">
                    {t.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* System Info */}
        <Section
          icon={Cpu}
          title="System Information"
          desc="Runtime environment details."
        >
          <div className="grid grid-cols-2 gap-3">
            <InfoRow icon={Globe} label="Engine Version" value="v3.2.0 APEX" />
            <InfoRow icon={Database} label="Modules Loaded" value="26 modules" />
            <InfoRow icon={Activity} label="Uptime" value="14d 6h 32m" />
            <InfoRow icon={Shield} label="Security Status" value="SECURE" valueColor="#10B981" />
          </div>
        </Section>

        {/* Save bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-4 flex items-center justify-between rounded-xl border border-[var(--cipher-border)] bg-[var(--cipher-surface)]/90 p-4 backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 text-sm text-[var(--cipher-muted)]">
            <Shield className="h-4 w-4 text-emerald-400" />
            Changes are stored locally for this session.
          </div>
          <button
            onClick={save}
            className={cn(
              "flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all",
              saved ? "bg-emerald-500 text-white" : "bg-[#06B6D4] text-black hover:brightness-110"
            )}
            style={!saved ? { boxShadow: "0 0 18px -6px #06B6D4" } : undefined}
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? "Saved!" : "Save Settings"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  desc,
  children,
}: {
  icon: typeof Shield;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-aurora overflow-hidden rounded-xl"
    >
      <div className="border-b border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/40 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 text-[#06B6D4]" />
          <h2 className="text-sm font-bold text-white">{title}</h2>
        </div>
        <p className="mt-1 text-[11px] text-[var(--cipher-muted)]">{desc}</p>
      </div>
      <div className="space-y-3 p-5">{children}</div>
    </motion.div>
  );
}

function ApiKeyField({
  label,
  placeholder,
  value,
  onChange,
  docsUrl,
  desc,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  docsUrl: string;
  desc: string;
}) {
  return (
    <div className="rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/40 p-4">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-medium text-white">{label}</label>
        <a
          href={docsUrl}
          target="_blank"
          rel="noreferrer"
          className="text-[11px] font-mono text-[#06B6D4] hover:underline"
        >
          Get key →
        </a>
      </div>
      <input
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[var(--cipher-border)] bg-black/40 px-3 py-2 font-mono text-sm text-white placeholder-[var(--cipher-muted)] focus:outline-none focus:border-[#06B6D4]"
        dir="ltr"
      />
      <p className="mt-2 text-[11px] text-[var(--cipher-muted)]">{desc}</p>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  desc,
  value,
  onChange,
  warning = false,
}: {
  icon: typeof Shield;
  label: string;
  desc: string;
  value: boolean;
  onChange: (v: boolean) => void;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/40 p-4">
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-4 w-4", warning ? "text-amber-400" : "text-[#06B6D4]")} />
        <div>
          <div className="text-sm font-medium text-white">{label}</div>
          <div className="mt-0.5 text-[11px] text-[var(--cipher-muted)]">{desc}</div>
        </div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-colors",
          value
            ? warning
              ? "border-amber-500/40 bg-amber-500/30"
              : "border-[#06B6D4]/40 bg-[#06B6D4]/30"
            : "border-[var(--cipher-border)] bg-white/5"
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full",
            value
              ? warning
                ? "left-[22px] bg-amber-400"
                : "left-[22px] bg-[#06B6D4]"
              : "left-0.5 bg-[var(--cipher-muted)]"
          )}
          style={{ boxShadow: value ? "0 0 8px currentColor" : undefined }}
        />
      </button>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  valueColor,
}: {
  icon: typeof Shield;
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-[var(--cipher-border)] bg-[var(--cipher-elevated)]/40 p-3">
      <Icon className="h-4 w-4 text-[var(--cipher-muted)]" />
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[var(--cipher-muted)]">
          {label}
        </div>
        <div className="text-sm font-mono font-medium" style={{ color: valueColor ?? "white" }}>
          {value}
        </div>
      </div>
    </div>
  );
}
