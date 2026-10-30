import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { profileData } from "@/data/profile";
import { GraduationCap, Compass, Code2, Heart, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Ennam Saikrishna - Backend Developer",
  description: "The thinking behind the code. Professional background, engineering philosophy, and problem-solving mindset of Ennam Saikrishna.",
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <Container>
        {/* Page Header */}
        <SectionHeading
          tag="// 01. PHILOSOPHY & IDENTITY"
          title="THE THINKING BEHIND THE CODE."
          description={profileData.heroContent}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          {/* Main Story Column */}
          <div className="lg:col-span-8 space-y-8">
            <Card variant="surface" showCornerTicks cornerLabel="PHILOSOPHY_01">
              <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#C4FF4D]">
                <Code2 className="w-4 h-4" />
                <span>ENGINEERING PERSPECTIVE</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F4F5F1] mb-4">
                Systems Over Syntax. Logic Over Trends.
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-[#929991] leading-relaxed">
                <p>
                  As a backend developer, I believe the true strength of software lies beneath the surface.
                  A sleek user interface is only as reliable as the APIs feeding it and the database
                  safeguarding its state.
                </p>
                <p>
                  My engineering journey is defined by solving tangible operational bottlenecks:
                  designing multi-tenant payroll calculation engines where financial calculations must execute
                  with zero discrepancies, unifying multi-site lead ingestion pipelines with strict bot mitigations,
                  and building high-concurrency educational platforms.
                </p>
                <p className="border-l-2 border-[#C4FF4D] pl-4 text-[#F4F5F1] font-mono text-sm py-2 italic liquid-glass-inset rounded-r-lg">
                  &ldquo;{profileData.philosophy}&rdquo;
                </p>
              </div>
            </Card>

            <Card variant="surface" showCornerTicks cornerLabel="APPROACH_02">
              <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#C4FF4D]">
                <Compass className="w-4 h-4" />
                <span>HOW I APPROACH ENGINEERING PROBLEMS</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                <div className="liquid-glass rounded-xl p-5 border border-white/10 hover:border-[#C4FF4D]/40 transition-all">
                  <span className="font-mono text-xs text-[#C4FF4D] block mb-1">01 // DOMAIN MODELING</span>
                  <h4 className="text-sm font-bold text-[#F4F5F1] mb-2">Relational Integrity First</h4>
                  <p className="text-xs text-[#929991] leading-relaxed">
                    Prioritizing normalized schemas, strict foreign key constraints, and deterministic transactional boundaries in MySQL before writing API routes.
                  </p>
                </div>
                <div className="liquid-glass rounded-xl p-5 border border-white/10 hover:border-[#C4FF4D]/40 transition-all">
                  <span className="font-mono text-xs text-[#C4FF4D] block mb-1">02 // DEFENSIVE CONTRACTS</span>
                  <h4 className="text-sm font-bold text-[#F4F5F1] mb-2">Strict Input Validation</h4>
                  <p className="text-xs text-[#929991] leading-relaxed">
                    Treating every client request as potentially untrusted with thorough schema validation, bot verification, and centralized error sanitization.
                  </p>
                </div>
                <div className="liquid-glass rounded-xl p-5 border border-white/10 hover:border-[#C4FF4D]/40 transition-all">
                  <span className="font-mono text-xs text-[#C4FF4D] block mb-1">03 // ISOLATED LOGIC</span>
                  <h4 className="text-sm font-bold text-[#F4F5F1] mb-2">Pure Calculation Engines</h4>
                  <p className="text-xs text-[#929991] leading-relaxed">
                    Decoupling business computation rules (like salary engines or placement grading) from HTTP controllers for testability and portability.
                  </p>
                </div>
                <div className="liquid-glass rounded-xl p-5 border border-white/10 hover:border-[#C4FF4D]/40 transition-all">
                  <span className="font-mono text-xs text-[#C4FF4D] block mb-1">04 // AUDITABLE STATE</span>
                  <h4 className="text-sm font-bold text-[#F4F5F1] mb-2">State Machines & Audit Logs</h4>
                  <p className="text-xs text-[#929991] leading-relaxed">
                    Explicit state transitions for enterprise assets and payroll batches with permanent timestamped audit logs for total accountability.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar Column: Education, Stats & Personal */}
          <div className="lg:col-span-4 space-y-8">
            {/* Education Card */}
            <Card variant="surface" showCornerTicks cornerLabel="ACADEMIC_REC">
              <div className="flex items-center gap-2 mb-3 font-mono text-xs text-[#C4FF4D]">
                <GraduationCap className="w-4 h-4" />
                <span>EDUCATION</span>
              </div>
              <h4 className="text-base font-bold text-[#F4F5F1]">
                {profileData.education.degree}
              </h4>
              <p className="text-xs text-[#C4FF4D] font-mono mt-1">
                {profileData.education.institution}
              </p>
              <div className="flex items-center gap-3 my-3">
                <Badge variant="accent">{profileData.education.score}</Badge>
                <span className="font-mono text-xs text-[#929991]">{profileData.education.period}</span>
              </div>
              <ul className="space-y-2 mt-4 text-xs text-[#929991]">
                {profileData.education.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#C4FF4D] mt-0.5">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Personal Interests */}
            <Card variant="surface" cornerLabel="HUMAN_LAYER">
              <div className="flex items-center gap-2 mb-3 font-mono text-xs text-[#C4FF4D]">
                <Heart className="w-4 h-4" />
                <span>INTERESTS & PURSUITS</span>
              </div>
              <p className="text-xs text-[#929991] mb-4">
                When not designing database schemas or testing API endpoints:
              </p>
              <div className="flex flex-wrap gap-2">
                {profileData.interests.map((interest) => (
                  <Badge key={interest} variant="tech">
                    {interest}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Quick CTAs */}
            <div className="liquid-glass-elevated rounded-2xl p-6 border border-white/10 space-y-4">
              <span className="font-mono text-xs text-[#C4FF4D] block uppercase">Next Steps</span>
              <h4 className="text-base font-bold text-[#F4F5F1]">
                Inspect production architecture case studies
              </h4>
              <Button href="/work" variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                Explore My Work
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
