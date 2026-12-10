"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Sparkles, Command, GraduationCap, FileDown, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { projectsData } from "@/data/projects";
import { experienceData } from "@/data/experience";
import { profileData } from "@/data/profile";

const TECH_STACK = [
  "Node.js",
  "TypeScript",
  "Express.js",
  "MySQL",
  "Sequelize",
  "Redis",
  "Next.js",
  "MongoDB",
  "Ajv",
  "reCAPTCHA",
  "RBAC",
  "Claude AI",
];

const FEATURED_SUMMARIES: Record<string, string> = {
  "payroll-system": "Multi-tenant payroll engine with approval state machines & immutable audit trails.",
  "accounting-tool": "GST & TDS compliance foundation governing vendor, customer, and ledger integrity.",
  "lead-platform": "Unified reCAPTCHA-hardened gateway consolidating 5–8 websites into Lemai CRM.",
  "erp-platform": "Self-Learning media streaming, TUC Cards, Live Sessions & Placement engine.",
};

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 4);

  const openCommandDeck = () => {
    window.dispatchEvent(new CustomEvent("open-cosmic-command"));
  };

  return (
    <div className="flex flex-col gap-28 sm:gap-36 pb-28 overflow-hidden">
      {/* ========================================================
          ACT I — MINIMAL FUTURISTIC ASTRA HERO
      ======================================================== */}
      <section className="relative min-h-[84vh] flex items-center justify-center pt-10 pb-12">
        {/* Subtle Central Singularity Aura */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[160px] opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.65) 0%, rgba(34,211,238,0.25) 50%, transparent 75%)",
          }}
        />

        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto text-center flex flex-col items-center"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl mb-8">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE] animate-pulse" />
              <span className="font-mono text-[11px] tracking-widest uppercase text-[#F8FAFC]/90">
                Immediate Joiner · Hyderabad, IN
              </span>
            </div>

            {/* Monumental Display Headline */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold tracking-tight leading-[0.98] text-[#F8FAFC]">
              Ennam Sai Krishna
              <span className="block mt-2 astra-gradient-text">Backend Architect.</span>
            </h1>

            {/* Ultra-Clean 1-Line Subtitle */}
            <p className="mt-7 text-base sm:text-xl text-[#94A3B8] max-w-2xl font-light tracking-wide">
              Designing multi-tenant SaaS engines, GST/TDS financial cores, and high-throughput APIs.
            </p>

            {/* Clean Action Pill Row */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="/work"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Explore Work
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Get in Touch
              </Button>
              <button
                type="button"
                onClick={openCommandDeck}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 text-xs font-mono text-[#94A3B8] hover:text-white transition-all cursor-pointer"
              >
                <Command className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>⌘K</span>
              </button>
            </div>

            {/* Minimal Floating Glass Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16 w-full max-w-2xl rounded-2xl astra-glass border border-white/10 px-6 py-5 grid grid-cols-3 divide-x divide-white/10"
            >
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC]">1+ Yr</div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#94A3B8] mt-1">
                  Production
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#22D3EE]">5+</div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#94A3B8] mt-1">
                  Live Systems
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#C4B5FD]">8.96</div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#94A3B8] mt-1">
                  B.Tech CGPA
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ========================================================
          ACT II — KINETIC TECH CONSTELLATION
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="overflow-hidden rounded-full astra-glass py-3.5 border border-white/[0.08] relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#030308] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#030308] to-transparent z-10 pointer-events-none" />
            <div className="animate-marquee items-center gap-10">
              {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                <div key={`${tech}-${i}`} className="flex items-center gap-10 shrink-0">
                  <span className="font-mono text-xs tracking-widest uppercase text-[#94A3B8] hover:text-[#22D3EE] transition-colors">
                    {tech}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#8B5CF6]/70" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================
          ACT III — SELECTED SYSTEMS (MINIMAL FUTURISTIC BENTO)
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#22D3EE]">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight mt-2">
                Systems Built for Scale.
              </h2>
            </div>
            <Link
              href="/work"
              className="hidden sm:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors"
            >
              <span>All {projectsData.length} Systems</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#22D3EE]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <Link href={`/work/${project.slug}`} className="block h-full group">
                  <SpotlightCard
                    enableTilt
                    className="p-7 sm:p-8 h-full flex flex-col justify-between"
                    spotlightColor={
                      idx % 2 === 0 ? "rgba(139, 92, 246, 0.22)" : "rgba(34, 211, 238, 0.2)"
                    }
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mb-5">
                        <span className="text-[#22D3EE]">{project.projectNumber}</span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">
                        {FEATURED_SUMMARIES[project.slug] || project.headline}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/[0.08] text-[#94A3B8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <Button href="/work" variant="outline" size="md" className="w-full" icon={<ArrowRight className="w-4 h-4" />}>
              View All Systems
            </Button>
          </div>
        </Container>
      </section>

      {/* ========================================================
          ACT IV — MINIMAL EXPERIENCE STRIP
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#C4B5FD]">
                Trajectory
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight mt-2">
                Experience.
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors"
            >
              <span>Full Timeline</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#22D3EE]" />
            </Link>
          </div>

          <div className="space-y-4">
            {experienceData.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link href="/experience" className="block group">
                  <SpotlightCard className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg sm:text-xl font-display font-bold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                          {exp.role}
                        </h3>
                      </div>
                      <p className="text-sm text-[#94A3B8]">{exp.company}</p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-xs text-[#22D3EE]">{exp.period}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white transition-colors" />
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================================================
          ACT V — EDUCATION
      ======================================================== */}
      <section className="relative">
        <Container>
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#22D3EE]">
                Academic Foundation
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight mt-2">
                Education.
              </h2>
            </div>
            <Link
              href="/about"
              className="hidden sm:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#94A3B8] hover:text-white transition-colors"
            >
              <span>Full Background</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#22D3EE]" />
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
          >
            <SpotlightCard className="p-7 sm:p-10 border border-white/10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-white/[0.08]">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6366F1]/25 to-[#22D3EE]/20 border border-[#8B5CF6]/40 shrink-0">
                    <GraduationCap className="w-6 h-6 text-[#22D3EE]" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-[#C4B5FD]">
                      {profileData.education.period} · Chennai, Tamil Nadu
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F8FAFC] mt-1">
                      {profileData.education.degree}
                    </h3>
                    <p className="text-sm text-[#94A3B8] mt-1">
                      {profileData.education.institution}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-start lg:self-center shrink-0">
                  <div className="px-5 py-3 rounded-2xl bg-white/[0.04] border border-[#22D3EE]/30 text-left lg:text-right">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8]">
                      Academic Score
                    </div>
                    <div className="text-2xl font-display font-bold text-[#22D3EE] mt-0.5">
                      8.96 <span className="text-xs font-mono text-[#94A3B8] font-normal">CGPA (84.6%)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    label: "Core Systems",
                    value: "DBMS, OS, Computer Networks & OOP Architecture",
                  },
                  {
                    label: "ML Capstone",
                    value: "Student Performance Prediction (Python & Scikit-Learn)",
                  },
                  {
                    label: "Leadership",
                    value: "Hackathon Organizer & Tech Summit Participant",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3"
                  >
                    <Award className="w-4 h-4 text-[#C4B5FD] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#22D3EE]">
                        {item.label}
                      </div>
                      <div className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </Container>
      </section>

      {/* ========================================================
          ACT VI — COSMIC HORIZON CTA
      ======================================================== */}
      <section className="relative">
        <Container>
          <SpotlightCard
            className="p-10 sm:p-16 text-center border border-[#8B5CF6]/30"
            spotlightColor="rgba(139, 92, 246, 0.25)"
          >
            <div className="max-w-xl mx-auto space-y-6">
              <Sparkles className="w-6 h-6 text-[#22D3EE] mx-auto" />
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
                Let&apos;s build <span className="astra-gradient-text">what&apos;s next.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                Immediate joiner · Open to Backend &amp; Full-Stack roles across India.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Start a Conversation
                </Button>
                <Button
                  href="https://drive.google.com/uc?export=download&id=1lEdjncQeJmO6_DplmFad3Ciow24-r04P"
                  isExternal
                  variant="outline"
                  size="lg"
                  icon={<FileDown className="w-4 h-4" />}
                >
                  Download Resume
                </Button>
              </div>
            </div>
          </SpotlightCard>
        </Container>
      </section>
    </div>
  );
}
