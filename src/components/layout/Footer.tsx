"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-white/[0.06] bg-[#030308]/60 backdrop-blur-xl relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/[0.05] border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
          </span>
          <span className="text-xs font-mono text-[#94A3B8]">
            © {currentYear} ENNAM SAI KRISHNA · HYDERABAD, IN
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#94A3B8]">
          <Link href="/work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link href="/expertise" className="hover:text-white transition-colors">
            Expertise
          </Link>
          <Link href="/experience" className="hover:text-white transition-colors">
            Experience
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.04] border border-white/10 text-[#94A3B8] hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profileData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.04] border border-white/10 text-[#94A3B8] hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-[#F8FAFC] hover:border-[#22D3EE]/50 transition-colors"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-3 h-3 text-[#22D3EE]" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
