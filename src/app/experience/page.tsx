import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { experienceData } from "@/data/experience";
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Experience Timeline | Ennam Saikrishna - Backend Developer",
  description: "Professional backend engineering career timeline, milestones, and technical achievements of Ennam Saikrishna at Infoz IT Solutions Pvt. Ltd.",
};

export default function ExperiencePage() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <Container>
        <SectionHeading
          tag="// 03. CAREER TIMELINE & RESPONSIBILITIES"
          title="PROFESSIONAL ENGINEERING JOURNEY."
          description="Chronological record of commercial backend development, from production internship to full-time architecture of multi-tenant enterprise SaaS systems."
        />

        <div className="relative mt-16 max-w-4xl mx-auto">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-1/2 -ml-[1px] w-[2px] bg-gradient-to-b from-[#22D3EE]/40 via-white/10 to-[#22D3EE]/20" />

          <div className="space-y-12">
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full liquid-glass-pill border-2 border-[#22D3EE] flex items-center justify-center z-10 shadow-[0_0_18px_rgba(139, 92, 246,0.6)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE] animate-ping" />
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                    <Card
                      variant="surface"
                      showCornerTicks
                      cornerLabel={`STAGE_0${idx + 1}`}
                      className="border-glow-hover"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs text-[#22D3EE] flex items-center gap-1.5 font-bold">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        {exp.isCurrent && (
                          <Badge variant="accent">Current Position</Badge>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-display font-bold text-[#F8FAFC] mb-1">
                        {exp.role}
                      </h3>

                      <div className="flex items-center gap-3 font-mono text-xs text-[#94A3B8] mb-4">
                        <span className="text-[#F8FAFC]">{exp.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#22D3EE]" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-2 mb-4 pt-3 border-t border-white/[0.08]">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE] block">
                          Verified Deliverables:
                        </span>
                        {exp.achievements.map((ach, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#F8FAFC]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.08]">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="tech">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Next CTA */}
        <div className="mt-20 text-center">
          <p className="text-sm font-mono text-[#94A3B8] mb-4">
            Interested in the technical breakdown of my capabilities?
          </p>
          <Button href="/expertise" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
            Explore Capabilities Matrix
          </Button>
        </div>
      </Container>
    </div>
  );
}
