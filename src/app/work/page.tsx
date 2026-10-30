import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projectsData } from "@/data/projects";
import { ArrowRight, Layers, Database, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Work & Case Studies | Ennam Saikrishna - Backend Developer",
  description: "Architectural case studies of production backend systems built by Ennam Saikrishna, including Payroll SaaS, Lead Ingestion Platforms, ERP, and SSR engines.",
};

export default function WorkPage() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <Container>
        <SectionHeading
          tag="// 02. SYSTEM ARCHITECTURES & WORK"
          title="PROVEN PRODUCTION SYSTEMS."
          description="Detailed technical case studies exploring real-world backend engineering: from multi-tenant SaaS calculation engines to centralized API gateways and relational database design."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              variant="interactive"
              showCornerTicks
              cornerLabel={`SYS_${project.projectNumber}`}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-bold text-[#C4FF4D]">
                    [{project.projectNumber}]
                  </span>
                  <Badge variant="status" status={project.status}>
                    {project.status}
                  </Badge>
                </div>

                <div className="font-mono text-[11px] text-[#929991] uppercase tracking-wider mb-2">
                  {project.category}
                </div>

                <h3 className="text-xl font-display font-bold text-[#F4F5F1] mb-2 group-hover:text-[#C4FF4D] transition-colors">
                  <Link href={`/work/${project.slug}`} className="hover:underline">
                    {project.title}
                  </Link>
                </h3>

                <p className="text-xs font-mono text-[#C4FF4D] mb-3 leading-snug">
                  {project.headline}
                </p>

                <p className="text-xs text-[#929991] leading-relaxed mb-6 line-clamp-3">
                  {project.overview}
                </p>

                {/* Core Responsibilities Highlights */}
                <div className="space-y-2 mb-6 pt-4 border-t border-white/[0.08]">
                  <span className="text-[10px] font-mono text-[#929991] uppercase tracking-wider block">
                    Key Architectural Modules:
                  </span>
                  {project.keyResponsibilities.slice(0, 3).map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#F4F5F1]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C4FF4D] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08] mb-6">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="tech">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <Button
                  href={`/work/${project.slug}`}
                  variant="secondary"
                  size="sm"
                  className="w-full justify-between"
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Inspect Case Study
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
