import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projectsData } from "@/data/projects";
import {
  ArrowLeft,
  ArrowRight,
  Database,
  Server,
  Layers,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Workflow,
  Network,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Ennam Saikrishna Case Study`,
    description: project.overview,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Find next project for navigation
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <div className="py-12 sm:py-20 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <Container>
        {/* Back Link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#94A3B8] hover:text-[#22D3EE] transition-colors mb-8 select-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Case Studies</span>
        </Link>

        {/* Case Study Header */}
        <div className="mb-12 pb-8 border-b border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-sm font-bold text-[#22D3EE]">
              SYSTEM // {project.projectNumber}
            </span>
            <span className="text-white/20">•</span>
            <span className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-white/20">•</span>
            <Badge variant="status" status={project.status}>
              {project.status}
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight uppercase max-w-4xl">
            {project.title}
          </h1>

          <p className="mt-4 font-mono text-sm sm:text-base text-[#22D3EE] uppercase tracking-wide max-w-3xl">
            {project.headline}
          </p>

          <p className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-3xl leading-relaxed">
            {project.overview}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="tech">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* System Architecture Flow Diagram */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#22D3EE]">
              <Workflow className="w-4 h-4" />
              <span>SYSTEM ARCHITECTURE & DATA FLOW PIPELINE</span>
            </div>
            <span className="font-mono text-[10px] text-[#94A3B8] uppercase">
              {project.architectureFlow.steps.length} Sequential Stages
            </span>
          </div>

          <Card variant="surface" showCornerTicks className="overflow-x-auto p-8">
            <div className="min-w-[700px] flex items-center justify-between gap-2 relative">
              {project.architectureFlow.steps.map((step, idx) => {
                const isLast = idx === project.architectureFlow.steps.length - 1;

                return (
                  <React.Fragment key={idx}>
                    <div className="flex-1 flex flex-col items-center text-center p-4 rounded-xl liquid-glass border border-white/10 hover:border-[#22D3EE]/50 transition-all group">
                      <span className="w-7 h-7 rounded-full liquid-glass-pill border border-white/15 font-mono text-[11px] text-[#22D3EE] flex items-center justify-center mb-2 group-hover:border-[#22D3EE]">
                        0{idx + 1}
                      </span>
                      <h4 className="text-xs font-mono font-bold text-[#F8FAFC] mb-1">
                        {step.name}
                      </h4>
                      {step.description && (
                        <p className="text-[10px] text-[#94A3B8] leading-tight">
                          {step.description}
                        </p>
                      )}
                    </div>

                    {!isLast && (
                      <div className="flex items-center text-[#22D3EE]/60 shrink-0 px-1">
                        <span className="w-4 h-[1px] bg-[#22D3EE]/40 hidden sm:block" />
                        <span className="font-mono text-xs font-bold">→</span>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Responsibilities & Architectural Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-8">
            <Card variant="surface" showCornerTicks cornerLabel="MODULE_RESPONSIBILITIES">
              <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#22D3EE]">
                <Server className="w-4 h-4" />
                <span>ENGINEERING RESPONSIBILITIES & IMPLEMENTATION</span>
              </div>
              <ul className="space-y-3">
                {project.keyResponsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#F8FAFC] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-8">
            {project.features && (
              <Card variant="surface" cornerLabel="SYSTEM_CAPABILITIES">
                <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#22D3EE]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>KEY SYSTEM CAPABILITIES</span>
                </div>
                <ul className="space-y-3">
                  {project.features.map((feat, i) => (
                    <li key={i} className="text-xs text-[#94A3B8] leading-relaxed flex items-start gap-2">
                      <span className="text-[#22D3EE] font-mono mt-0.5">›</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {project.highlights && (
              <Card variant="elevated" cornerLabel="METRICS_HIGHLIGHTS">
                <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#22D3EE]">
                  <Cpu className="w-4 h-4" />
                  <span>ENGINEERING HIGHLIGHTS</span>
                </div>
                <ul className="space-y-3">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-[#F8FAFC] leading-relaxed flex items-start gap-2">
                      <span className="text-[#22D3EE] font-mono mt-0.5">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        </div>

        {/* Footer Navigation to Next Case Study */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/work"
            className="font-mono text-xs uppercase text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            ← View All Case Studies
          </Link>

          <Button
            href={`/work/${nextProject.slug}`}
            variant="outline"
            size="sm"
            icon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            Next: {nextProject.title}
          </Button>
        </div>
      </Container>
    </div>
  );
}
