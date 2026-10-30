import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroArchitectureVisual } from "@/components/hero/HeroArchitectureVisual";
import { TypingText } from "@/components/animations/TypingText";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillsData } from "@/data/skills";
import { experienceData } from "@/data/experience";
import {
  ArrowRight,
  ArrowUpRight,
  Server,
  Database,
  ShieldCheck,
  Workflow,
  Cpu,
  Layers,
  CheckCircle2,
  Calendar,
  FileDown,
  Terminal,
} from "lucide-react";

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 4);

  return (
    <div className="flex flex-col gap-24 sm:gap-32 pb-24 overflow-hidden">
      {/* ========================================================
          SECTION 02 — SIGNATURE HERO EXPERIENCE
      ======================================================== */}
      <section className="relative pt-6 sm:pt-12 pb-16 lg:pb-24 overflow-hidden border-b border-white/[0.08]">
        {/* Background Engineering Grids */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-[#C4FF4D]/5 rounded-full blur-3xl pointer-events-none" />

        <Container>
          {/* Top Technical Coordinate Stamp */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 font-mono text-xs text-[#929991] pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C4FF4D] animate-pulse" />
              <span className="text-[#F4F5F1] font-bold">
                ENNAM SAIKRISHNA / BACKEND ENGINEER / INDIA
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-[11px] text-[#929991]">
              <TypingText
                words={[
                  "NODE.JS // SYSTEM ARCHITECTURE",
                  "API ENGINEERING // MYSQL",
                  "MULTI-TENANT SAAS WORKFLOWS",
                ]}
                typingSpeed={70}
                deletingSpeed={40}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="space-y-2">
                <span className="font-mono text-xs text-[#C4FF4D] tracking-widest uppercase block font-semibold">
                  // PRODUCTION ARCHITECTURES
                </span>
                <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-bold text-[#F4F5F1] tracking-tight leading-[1.05] uppercase">
                  {profileData.heroHeadline.line1}
                  <br />
                  <span className="text-[#C4FF4D]">{profileData.heroHeadline.line2}</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#929991] max-w-xl leading-relaxed">
                {profileData.heroContent}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  href="/work"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  EXPLORE MY WORK
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                >
                  LET&apos;S CONNECT
                </Button>
              </div>

              {/* Technical Labels Bar */}
              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-2">
                {profileData.technicalLabels.map((lbl) => (
                  <Badge key={lbl} variant="tech">
                    {lbl}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Right Column: Signature Abstract Architecture Visual */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <HeroArchitectureVisual />
            </div>
          </div>

          {/* Bottom Scroll Indicator */}
          <div className="mt-16 pt-8 flex items-center justify-between text-xs font-mono text-[#929991] border-t border-white/[0.08]">
            <span className="flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#C4FF4D]" />
              <span>SCROLL TO EXPLORE ARCHITECTURE</span>
            </span>
            <span className="text-[11px] text-[#929991]/70">REV 2.0 // OCT 2026</span>
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 03 — ENGINEERING SNAPSHOT
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {profileData.stats.map((stat, idx) => (
              <Card
                key={idx}
                variant="surface"
                showCornerTicks
                cornerLabel={`STAT_0${idx + 1}`}
                className="p-5 sm:p-6"
              >
                <div className="text-3xl sm:text-4xl font-display font-bold text-[#C4FF4D] mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#F4F5F1] mb-2 font-mono uppercase">
                  {stat.label}
                </div>
                <p className="text-[11px] text-[#929991] leading-relaxed">
                  {stat.detail}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 04 — FEATURED WORK (4 HIGHLIGHTED PROJECTS)
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              tag="// 02. PRODUCTION CASE STUDIES"
              title="FEATURED WORK."
              description="Real-world backend architectures built to solve mission-critical operational challenges."
              className="mb-0"
            />
            <Button
              href="/work"
              variant="outline"
              size="sm"
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              View All 6 Case Studies
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <Card
                key={project.id}
                variant="interactive"
                showCornerTicks
                cornerLabel={`SYS_${project.projectNumber}`}
                className="flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-sm font-bold text-[#C4FF4D]">
                      [{project.projectNumber}]
                    </span>
                    <Badge variant="status" status={project.status}>
                      {project.status}
                    </Badge>
                  </div>

                  <span className="font-mono text-xs text-[#929991] uppercase tracking-wider block mb-1">
                    {project.category}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F4F5F1] mb-2">
                    <Link href={`/work/${project.slug}`} className="hover:text-[#C4FF4D] transition-colors">
                      {project.title}
                    </Link>
                  </h3>

                  <p className="font-mono text-xs text-[#C4FF4D] mb-3">
                    {project.headline}
                  </p>

                  <p className="text-sm text-[#929991] leading-relaxed mb-6">
                    {project.overview}
                  </p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-white/[0.08]">
                    {project.keyResponsibilities.slice(0, 3).map((resp, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#F4F5F1]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C4FF4D] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08] mb-6">
                    {project.technologies.map((t) => (
                      <Badge key={t} variant="tech">
                        {t}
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
                    Inspect System Architecture
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 05 — ENGINEERING CAPABILITIES (4 CARDS)
      ======================================================== */}
      <section className="relative">
        <Container>
          <SectionHeading
            tag="// 03. CORE DISCIPLINES"
            title="ENGINEERING CAPABILITIES."
            description="Four specialized pillars forming my technical approach to reliable systems."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <Card variant="surface" showCornerTicks cornerLabel="CAP_01" className="p-6">
              <Server className="w-8 h-8 text-[#C4FF4D] mb-4" />
              <h3 className="text-base font-bold text-[#F4F5F1] mb-2 font-display">
                Backend Engineering
              </h3>
              <p className="text-xs text-[#929991] leading-relaxed">
                Modular Express.js & Node.js architectures, clean MVC structures, custom middleware validation, and high-concurrency API pipelines.
              </p>
            </Card>

            <Card variant="surface" showCornerTicks cornerLabel="CAP_02" className="p-6">
              <Database className="w-8 h-8 text-[#C4FF4D] mb-4" />
              <h3 className="text-base font-bold text-[#F4F5F1] mb-2 font-display">
                Database Engineering
              </h3>
              <p className="text-xs text-[#929991] leading-relaxed">
                Relational schema normalization, Sequelize ORM abstractions, row-level transactional locking, and indexing for sub-100ms response times.
              </p>
            </Card>

            <Card variant="surface" showCornerTicks cornerLabel="CAP_03" className="p-6">
              <Workflow className="w-8 h-8 text-[#C4FF4D] mb-4" />
              <h3 className="text-base font-bold text-[#F4F5F1] mb-2 font-display">
                Business Workflows
              </h3>
              <p className="text-xs text-[#929991] leading-relaxed">
                Deterministic calculation engines, state-machine transitions, multi-tenant company isolation, and immutable audit logs.
              </p>
            </Card>

            <Card variant="surface" showCornerTicks cornerLabel="CAP_04" className="p-6">
              <ShieldCheck className="w-8 h-8 text-[#C4FF4D] mb-4" />
              <h3 className="text-base font-bold text-[#F4F5F1] mb-2 font-display">
                System Integration
              </h3>
              <p className="text-xs text-[#929991] leading-relaxed">
                Centralized multi-site gateways, server-side bot mitigation via reCAPTCHA, resilient CRM webhooks, and asynchronous job dispatch.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 06 — TECHNOLOGY CONSTELLATION
      ======================================================== */}
      <section className="relative">
        <Container>
          <SectionHeading
            tag="// 04. PRODUCTION TECH STACK"
            title="TECHNOLOGY CONSTELLATION."
            description="Curated tools and technologies with verified commercial application."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {skillsData.slice(0, 5).map((skill) => (
              <Card key={skill.id} variant="surface" className="p-6">
                <span className="font-mono text-xs text-[#C4FF4D] uppercase font-bold block mb-2">
                  {skill.title}
                </span>
                <p className="text-xs text-[#929991] mb-4 leading-relaxed">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.08]">
                  {skill.technologies.map((t) => (
                    <Badge key={t} variant="tech">
                      {t}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 07 — ENGINEERING LAB TEASER
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="liquid-glass-elevated rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            {/* Ambient liquid highlight glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#C4FF4D]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="font-mono text-xs text-[#C4FF4D] tracking-widest uppercase block font-semibold">
                // TECHNICAL INTERACTIVE DEMOS
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F4F5F1] uppercase">
                DON&apos;T JUST READ ABOUT IT.
                <br />
                <span className="text-[#C4FF4D]">INTERACT WITH IT.</span>
              </h2>
              <p className="text-base text-[#929991] leading-relaxed pt-2">
                Experience simulated backend architectures in the Engineering Lab. Test live mathematical salary calculations, run multi-site lead routing with simulated bot checks, experiment with RBAC matrices, and explore mock REST APIs.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 pb-6">
                <div className="liquid-glass rounded-xl p-3.5 text-center font-mono text-xs text-[#F4F5F1] shadow-inner border border-white/10 hover:border-[#C4FF4D]/40 transition-colors">
                  01. Payroll Engine
                </div>
                <div className="liquid-glass rounded-xl p-3.5 text-center font-mono text-xs text-[#F4F5F1] shadow-inner border border-white/10 hover:border-[#C4FF4D]/40 transition-colors">
                  02. Lead Simulator
                </div>
                <div className="liquid-glass rounded-xl p-3.5 text-center font-mono text-xs text-[#F4F5F1] shadow-inner border border-white/10 hover:border-[#C4FF4D]/40 transition-colors">
                  03. RBAC Playground
                </div>
                <div className="liquid-glass rounded-xl p-3.5 text-center font-mono text-xs text-[#F4F5F1] shadow-inner border border-white/10 hover:border-[#C4FF4D]/40 transition-colors">
                  04. Mock REST API
                </div>
              </div>

              <div>
                <Button
                  href="/lab"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  ENTER THE ENGINEERING LAB →
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 08 — PROFESSIONAL JOURNEY PREVIEW
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              tag="// 05. CAREER PROGRESSION"
              title="PROFESSIONAL JOURNEY."
              description="Continuous growth delivering production backend modules at Infoz IT Solutions Pvt. Ltd."
              className="mb-0"
            />
            <Button
              href="/experience"
              variant="outline"
              size="sm"
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Full Experience Timeline
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experienceData.map((exp, idx) => (
              <Card
                key={exp.id}
                variant="surface"
                showCornerTicks
                cornerLabel={`STAGE_0${idx + 1}`}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#C4FF4D] font-bold">
                      {exp.period}
                    </span>
                    {exp.isCurrent && <Badge variant="accent">Current</Badge>}
                  </div>
                  <h3 className="text-base font-bold text-[#F4F5F1] mb-1">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-xs text-[#929991] mb-4">
                    {exp.company}
                  </p>
                  <p className="text-xs text-[#929991] leading-relaxed mb-4 line-clamp-3">
                    {exp.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono text-[#C4FF4D]">
                  {exp.achievements[0]}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 09 — PHILOSOPHY
      ======================================================== */}
      <section className="relative border-y border-white/[0.08] py-20 liquid-glass my-6">
        <Container size="narrow">
          <div className="text-center space-y-6">
            <span className="font-mono text-xs text-[#C4FF4D] uppercase tracking-widest block font-bold">
              // CORE ENGINEERING CREED
            </span>
            <blockquote className="text-2xl sm:text-4xl font-display font-bold text-[#F4F5F1] leading-tight uppercase tracking-tight">
              &ldquo;{profileData.philosophy}&rdquo;
            </blockquote>
            <p className="font-mono text-xs text-[#929991]">
              ENNAM SAIKRISHNA // HYDERABAD, INDIA
            </p>
          </div>
        </Container>
      </section>

      {/* ========================================================
          SECTION 10 — CONTACT CTA
      ======================================================== */}
      <section className="relative">
        <Container size="narrow">
          <Card
            variant="elevated"
            showCornerTicks
            cornerLabel="DISPATCH_CHANNEL"
            className="p-8 sm:p-12 text-center"
          >
            <span className="font-mono text-xs text-[#C4FF4D] uppercase tracking-widest block mb-2 font-bold">
              // LET&apos;S TALK ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#F4F5F1] uppercase mb-4">
              HAVE A CHALLENGING PROBLEM TO SOLVE?
            </h2>
            <p className="text-sm text-[#929991] max-w-lg mx-auto leading-relaxed mb-8">
              Available for high-impact backend engineering roles, scalable systems development, or technical consultation.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                START A CONVERSATION
              </Button>
              <Button
                href="/files/saikrishna-resume.pdf"
                variant="secondary"
                size="lg"
                icon={<FileDown className="w-4 h-4" />}
                isExternal
              >
                DOWNLOAD RESUME
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
