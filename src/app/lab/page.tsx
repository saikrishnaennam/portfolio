import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PayrollPlayground } from "@/components/engineering-lab/PayrollPlayground";
import { LeadSimulator } from "@/components/engineering-lab/LeadSimulator";
import { RBACPlayground } from "@/components/engineering-lab/RBACPlayground";
import { APIPlayground } from "@/components/engineering-lab/APIPlayground";
import { Terminal, Shield, Cpu, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Lab | Ennam Saikrishna - Backend Developer",
  description: "Interactive backend engineering lab. Test live simulations of Payroll engines, Lead routing pipelines, RBAC permission models, and REST mock APIs.",
};

export default function LabPage() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <Container>
        {/* Lab Header */}
        <SectionHeading
          tag="// 05. INTERACTIVE ENGINEERING LAB"
          title="THE ENGINEERING LAB."
          description="Explore how backend systems work. Interact with isolated, client-side simulations of real engineering architectures: from salary computation engines to multi-site routing and RBAC decisions."
        />

        {/* Technical Environment Notice */}
        <div className="mb-12 p-4 rounded-2xl liquid-glass border border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs shadow-lg">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg liquid-glass-pill border border-white/15 text-[#C4FF4D]">
              <Activity className="w-3.5 h-3.5" />
            </span>
            <span className="text-[#F4F5F1]">SIMULATION ENVIRONMENT: ISOLATED & CLIENT-SIDE</span>
          </div>
          <div className="flex items-center gap-4 text-[#929991] text-[11px]">
            <span>NODE_ENV // SIMULATION</span>
            <span>•</span>
            <span className="text-[#C4FF4D]">ZERO PRODUCTION EXPOSURE</span>
          </div>
        </div>

        {/* The 4 Demonstrations */}
        <div className="space-y-16">
          <PayrollPlayground />
          <LeadSimulator />
          <RBACPlayground />
          <APIPlayground />
        </div>
      </Container>
    </div>
  );
}
