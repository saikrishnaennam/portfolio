import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { skillsData } from "@/data/skills";
import {
  Server,
  Database,
  Workflow,
  ShieldCheck,
  Network,
  Wrench,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Expertise & Capabilities | Ennam Saikrishna - Backend Developer",
  description: "Comprehensive capabilities matrix of Ennam Saikrishna covering Node.js backend engineering, MySQL database architecture, RBAC, workflows, and integrations.",
};

const iconMap: Record<string, React.ReactNode> = {
  "backend-engineering": <Server className="w-5 h-5 text-[#22D3EE]" />,
  "database-engineering": <Database className="w-5 h-5 text-[#22D3EE]" />,
  "workflow-engineering": <Workflow className="w-5 h-5 text-[#22D3EE]" />,
  "security-authorization": <ShieldCheck className="w-5 h-5 text-[#22D3EE]" />,
  "infrastructure-integration": <Network className="w-5 h-5 text-[#22D3EE]" />,
  "tools-practices": <Wrench className="w-5 h-5 text-[#22D3EE]" />,
};

export default function ExpertisePage() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <Container>
        <SectionHeading
          tag="// 04. CAPABILITIES MATRIX"
          title="UNDERSTANDING THE SYSTEM BEHIND THE SYSTEM."
          description="Detailed breakdown of backend capabilities, engineering principles, and real-world project applications. No artificial percentage bars or vanity rankings — strictly grounded in production implementation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {skillsData.map((skill) => (
            <Card
              key={skill.id}
              variant="interactive"
              showCornerTicks
              cornerLabel={`CAP_${skill.id.slice(0, 4).toUpperCase()}`}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl liquid-glass border border-white/10 flex items-center justify-center shadow-inner">
                    {iconMap[skill.id] || <Server className="w-5 h-5 text-[#22D3EE]" />}
                  </div>
                  <h3 className="text-base font-display font-bold text-[#F8FAFC] leading-snug">
                    {skill.title}
                  </h3>
                </div>

                <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                  {skill.description}
                </p>

                {/* Engineering Concepts */}
                <div className="space-y-2 mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE] block">
                    Core Concepts Applied:
                  </span>
                  <ul className="space-y-1.5">
                    {skill.concepts.map((concept, i) => (
                      <li key={i} className="text-xs text-[#F8FAFC] flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Technologies */}
                <div className="pt-4 border-t border-white/[0.08] mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] block mb-2">
                    Technologies & Frameworks:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.technologies.map((tech) => (
                      <Badge key={tech} variant="tech">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Project References */}
                {skill.projectReferences.length > 0 && skill.projectReferences[0].slug && (
                  <div className="pt-3 border-t border-white/[0.08]">
                    <span className="font-mono text-[10px] text-[#94A3B8] block mb-1">
                      Applied in:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {skill.projectReferences.map((ref, idx) => (
                        <Link
                          key={idx}
                          href={`/work/${ref.slug}`}
                          className="font-mono text-[11px] text-[#22D3EE] hover:underline"
                        >
                          › {ref.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Systems CTA */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl astra-glass-elevated border border-white/15 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#22D3EE]/40 to-transparent" />
          <div className="relative z-10 space-y-4">
            <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-widest block font-bold">
              // PRODUCTION SYSTEMS
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC]">
              SEE THESE CAPABILITIES IN PRODUCTION.
            </h3>
            <p className="text-sm text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
              Explore the full architecture breakdowns across Emplai HRMS Payroll, GST/TDS Accounting, Lemai CRM Gateway, and Enterprise ERP.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button href="/work" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
                Explore Systems
              </Button>
              <Button href="/contact" variant="outline">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
