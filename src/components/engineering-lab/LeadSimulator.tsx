"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Send,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Loader2,
  Globe,
  ShieldAlert,
  Server,
  ArrowRight,
} from "lucide-react";

const SITES = [
  { id: "site-a", name: "Corporate Portal (teksversity.org)", origin: "https://teksversity.org" },
  { id: "site-b", name: "Product Landing (hrms-cloud.io)", origin: "https://hrms-cloud.io" },
  { id: "site-c", name: "Training Microsite (learn.infoz.com)", origin: "https://learn.infoz.com" },
];

type StepStatus = "idle" | "running" | "success" | "error";

interface PipelineState {
  website: StepStatus;
  gateway: StepStatus;
  validation: StepStatus;
  botCheck: StepStatus;
  processing: StepStatus;
  crm: StepStatus;
}

export function LeadSimulator() {
  const [selectedSite, setSelectedSite] = useState(SITES[0].id);
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex.morgan@enterprise.com");
  const [phone, setPhone] = useState("+91 9876543210");
  const [consent, setConsent] = useState(true);

  const [isRunning, setIsRunning] = useState(false);
  const [pipelineState, setPipelineState] = useState<PipelineState>({
    website: "idle",
    gateway: "idle",
    validation: "idle",
    botCheck: "idle",
    processing: "idle",
    crm: "idle",
  });
  const [terminalLog, setTerminalLog] = useState<string[]>([
    "// Centralized Ingestion Gateway initialized on port 8080",
    "// Waiting for lead submission simulation...",
  ]);

  const addLog = (msg: string) => {
    setTerminalLog((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const runSimulation = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setTerminalLog([`// Starting lead submission from ${selectedSite}...`]);

    const siteObj = SITES.find((s) => s.id === selectedSite) || SITES[0];

    // Stage 1: Website Dispatch
    setPipelineState({ website: "running", gateway: "idle", validation: "idle", botCheck: "idle", processing: "idle", crm: "idle" });
    addLog(`CLIENT: Form submitted on origin: ${siteObj.origin}`);
    await new Promise((r) => setTimeout(r, 600));
    setPipelineState((p) => ({ ...p, website: "success", gateway: "running" }));

    // Stage 2: Central API Gateway
    addLog(`GATEWAY: Request received at POST /api/v1/leads/ingest. Origin verified.`);
    await new Promise((r) => setTimeout(r, 600));
    setPipelineState((p) => ({ ...p, gateway: "success", validation: "running" }));

    // Stage 3: Input Validation
    addLog(`VALIDATION: Running Zod schema validation on { name, email, phone, consent }...`);
    await new Promise((r) => setTimeout(r, 600));
    if (!email.includes("@") || !consent) {
      setPipelineState((p) => ({ ...p, validation: "error" }));
      addLog(`ERROR: Validation failed: Invalid email format or missing consent.`);
      setIsRunning(false);
      return;
    }
    setPipelineState((p) => ({ ...p, validation: "success", botCheck: "running" }));

    // Stage 4: Bot Mitigation
    addLog(`BOT_CHECK: Server-to-Google reCAPTCHA verification token check...`);
    await new Promise((r) => setTimeout(r, 700));
    setPipelineState((p) => ({ ...p, botCheck: "success", processing: "running" }));
    addLog(`BOT_CHECK: Human confidence score: 0.98. Token accepted.`);

    // Stage 5: Lead Processing & Deduplication
    addLog(`PROCESSOR: Sanitizing payload, hashing contact for deduplication check...`);
    await new Promise((r) => setTimeout(r, 600));
    setPipelineState((p) => ({ ...p, processing: "success", crm: "running" }));

    // Stage 6: CRM Dispatch
    addLog(`CRM_ROUTER: Dispatching lead to enterprise CRM webhook with retry policy...`);
    await new Promise((r) => setTimeout(r, 800));
    setPipelineState((p) => ({ ...p, crm: "success" }));
    addLog(`SUCCESS: Lead successfully routed. CRM Lead ID: #LD-${Math.floor(100000 + Math.random() * 900000)} created.`);
    setIsRunning(false);
  };

  const handleReset = () => {
    setPipelineState({
      website: "idle",
      gateway: "idle",
      validation: "idle",
      botCheck: "idle",
      processing: "idle",
      crm: "idle",
    });
    setTerminalLog(["// Simulator reset. Ready for next simulation."]);
    setIsRunning(false);
  };

  return (
    <Card variant="surface" showCornerTicks cornerLabel="LAB_02 // LEAD_PIPELINE" className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#C4FF4D] mb-1">
            <Globe className="w-4 h-4" />
            <span>LAB 02 — MULTI-SITE LEAD ROUTING SIMULATOR</span>
          </div>
          <p className="text-xs text-[#929991]">
            Interactive simulation demonstrating centralized form submission, bot mitigation, and CRM dispatch across multiple domains.
          </p>
        </div>

        <button
          onClick={handleReset}
          disabled={isRunning}
          className="p-1.5 rounded-lg liquid-glass border border-white/10 hover:border-[#C4FF4D] hover:text-[#C4FF4D] text-[#929991] transition-all disabled:opacity-50"
          title="Reset pipeline"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Visual Pipeline Flow */}
      <div className="mb-8 p-5 rounded-xl liquid-glass border border-white/10">
        <span className="font-mono text-[10px] uppercase text-[#929991] block mb-3 font-semibold">
          // LIVE EXECUTION PIPELINE
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { key: "website", label: "01. WEBSITE" },
            { key: "gateway", label: "02. GATEWAY" },
            { key: "validation", label: "03. VALIDATE" },
            { key: "botCheck", label: "04. BOT CHECK" },
            { key: "processing", label: "05. PROCESS" },
            { key: "crm", label: "06. CRM ROUTE" },
          ].map(({ key, label }) => {
            const status = pipelineState[key as keyof PipelineState];
            return (
              <div
                key={key}
                className={`p-3 rounded-xl border text-center transition-all liquid-glass backdrop-blur-md ${
                  status === "running"
                    ? "bg-[#C4FF4D]/15 border-[#C4FF4D] text-[#C4FF4D] shadow-[0_0_20px_rgba(196,255,77,0.3)] animate-pulse"
                    : status === "success"
                    ? "border-[#C4FF4D]/60 text-[#C4FF4D] shadow-[0_0_12px_rgba(196,255,77,0.15)]"
                    : status === "error"
                    ? "bg-red-500/15 border-red-500 text-red-400"
                    : "border-white/10 text-[#929991]"
                }`}
              >
                <div className="font-mono text-[10px] font-bold mb-1">{label}</div>
                <div className="text-[10px] font-mono">
                  {status === "running" && "EXECUTING..."}
                  {status === "success" && "PASSED ✓"}
                  {status === "error" && "FAILED ✗"}
                  {status === "idle" && "STANDBY"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <label className="block font-mono text-xs text-[#929991] mb-1">
              Select Client Web Domain Source
            </label>
            <select
              value={selectedSite}
              onChange={(e) => setSelectedSite(e.target.value)}
              disabled={isRunning}
              className="w-full liquid-glass-inset rounded-xl px-3.5 py-2.5 font-mono text-xs text-[#F4F5F1] outline-none"
            >
              {SITES.map((site) => (
                <option key={site.id} value={site.id} className="bg-[#080A09] text-[#F4F5F1]">
                  {site.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-[#929991] mb-1">Lead Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isRunning}
                className="w-full liquid-glass-inset rounded-xl px-3.5 py-2.5 font-mono text-xs text-[#F4F5F1] outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-[#929991] mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isRunning}
                className="w-full liquid-glass-inset rounded-xl px-3.5 py-2.5 font-mono text-xs text-[#F4F5F1] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-[#929991] mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isRunning}
                className="w-full liquid-glass-inset rounded-xl px-3.5 py-2.5 font-mono text-xs text-[#F4F5F1] outline-none"
              />
            </div>
            <div className="flex items-center pt-6">
              <label className="flex items-center gap-2 cursor-pointer select-none font-mono text-xs text-[#929991]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  disabled={isRunning}
                  className="rounded-xs accent-[#C4FF4D]"
                />
                <span>User Consent Verified</span>
              </label>
            </div>
          </div>

          <Button
            onClick={runSimulation}
            disabled={isRunning}
            variant="primary"
            className="w-full mt-2"
            icon={isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          >
            {isRunning ? "Simulating Pipeline..." : "Dispatch Simulated Lead →"}
          </Button>
        </div>

        {/* Live Terminal Output */}
        <div className="lg:col-span-6 liquid-glass-elevated border border-white/10 rounded-xl p-5 flex flex-col justify-between h-[320px]">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.08] text-[11px] font-mono text-[#929991]">
            <span className="text-[#C4FF4D]">SERVER_GATEWAY // LIVE LOGS</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF4D] animate-ping" />
              <span>LOGGING</span>
            </span>
          </div>

          <div className="flex-1 overflow-y-auto py-2 space-y-1.5 font-mono text-xs">
            {terminalLog.map((log, idx) => (
              <div
                key={idx}
                className={
                  log.includes("ERROR")
                    ? "text-red-400"
                    : log.includes("SUCCESS")
                    ? "text-[#C4FF4D] font-bold"
                    : log.includes("//")
                    ? "text-[#929991]/70"
                    : "text-[#F4F5F1]"
                }
              >
                {log}
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/[0.08] text-[10px] font-mono text-[#929991]">
            Simulation isolates client from production CRM.
          </div>
        </div>
      </div>
    </Card>
  );
}
