"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, ArrowUpRight, Cpu } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-white/[0.08] bg-[#080A09]/60 backdrop-blur-2xl relative overflow-hidden z-10">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/[0.08]">
          {/* Brand & Statement */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-mono text-base font-bold text-[#F4F5F1] group"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-xl liquid-glass border border-white/10 group-hover:border-[#C4FF4D] transition-all shadow-inner">
                <Cpu className="w-4 h-4 text-[#C4FF4D]" />
              </span>
              <span className="text-[#C4FF4D]">EN</span>
              <span className="text-[#929991]">/</span>
              <span>SAIKRISHNA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF4D] animate-pulse" />
            </Link>

            <p className="text-xl sm:text-2xl font-display font-bold text-[#F4F5F1] max-w-sm tracking-tight">
              {profileData.brandStatement}
            </p>

            <p className="text-sm text-[#929991] max-w-sm leading-relaxed">
              Backend Developer specializing in robust APIs, multi-tenant SaaS architecture, and resilient data processing systems.
            </p>

            <div className="pt-2 font-mono text-[11px] text-[#929991]/70 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C4FF4D]/80" />
              <span>HYDERABAD, INDIA // 17.3850° N, 78.4867° E</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#C4FF4D] flex items-center gap-2">
              <span className="w-1.5 h-0.5 bg-[#C4FF4D]" />
              <span>DIRECTORY</span>
            </h3>
            <ul className="space-y-2.5 font-mono text-xs text-[#929991]">
              <li>
                <Link href="/" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> About Philosophy
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> System Case Studies
                </Link>
              </li>
              <li>
                <Link href="/expertise" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> Capabilities Matrix
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> Engineering Lab
                  <span className="text-[9px] px-1 py-0.2 bg-[#C4FF4D]/15 text-[#C4FF4D] rounded-xs border border-[#C4FF4D]/30">SIM</span>
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> Experience Timeline
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C4FF4D] transition-colors flex items-center gap-1.5 group">
                  <span className="text-[#C4FF4D]/40 group-hover:text-[#C4FF4D] font-sans">›</span> Direct Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Direct Channels */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#C4FF4D] flex items-center gap-2">
              <span className="w-1.5 h-0.5 bg-[#C4FF4D]" />
              <span>CHANNELS</span>
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#C4FF4D]/50 transition-all"
              >
                <div className="flex items-center gap-3 text-[#F4F5F1]">
                  <GithubIcon className="w-4 h-4 text-[#C4FF4D]" />
                  <span>GitHub Repository</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#929991] group-hover:text-[#C4FF4D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#C4FF4D]/50 transition-all"
              >
                <div className="flex items-center gap-3 text-[#F4F5F1]">
                  <LinkedinIcon className="w-4 h-4 text-[#C4FF4D]" />
                  <span>LinkedIn Network</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#929991] group-hover:text-[#C4FF4D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={`mailto:${profileData.socials.email}`}
                className="group flex items-center justify-between p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#C4FF4D]/50 transition-all"
              >
                <div className="flex items-center gap-3 text-[#F4F5F1]">
                  <Mail className="w-4 h-4 text-[#C4FF4D]" />
                  <span className="truncate">{profileData.socials.email}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#929991] group-hover:text-[#C4FF4D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#929991]">
          <div>
            © {currentYear} Ennam Saikrishna. All architectural blueprints & systems preserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#C4FF4D]">STATUS: OPEN FOR NEW OPPORTUNITIES</span>
            <span className="text-white/20">•</span>
            <span>NEXT.JS // TAILWIND // TYPESCRIPT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
