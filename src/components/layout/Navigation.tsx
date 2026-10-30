"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileDown, Terminal, Cpu } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { profileData } from "@/data/profile";
import { NavItem } from "@/types";

const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Expertise", href: "/expertise" },
  { name: "Engineering Lab", href: "/lab", badge: "LIVE" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#080A09]/75 backdrop-blur-2xl border-b border-white/[0.08] py-3 shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            : "bg-transparent py-5 border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo with Liquid Glass Pill */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-mono text-sm tracking-wider font-bold text-[#F4F5F1] select-none"
            aria-label="Ennam Saikrishna - Home"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md group-hover:border-[#C4FF4D]/60 group-hover:shadow-[0_0_15px_rgba(196,255,77,0.35)] transition-all">
              <Cpu className="w-4 h-4 text-[#C4FF4D] transition-transform group-hover:rotate-45" />
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#C4FF4D]">EN</span>
              <span className="text-[#929991]">/</span>
              <span className="group-hover:text-[#C4FF4D] transition-colors">SAIKRISHNA</span>
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C4FF4D] shadow-[0_0_8px_#C4FF4D] ml-0.5 animate-pulse" />
          </Link>

          {/* Desktop Navigation - Floating Liquid Pill Menu */}
          <nav
            className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-mono tracking-wider uppercase transition-all duration-200 select-none flex items-center gap-1.5 rounded-full",
                    isActive
                      ? "text-[#C4FF4D] bg-white/[0.1] border border-[#C4FF4D]/40 shadow-[0_0_15px_-2px_rgba(196,255,77,0.3)] font-bold"
                      : "text-[#929991] hover:text-[#F4F5F1] hover:bg-white/[0.05] border border-transparent"
                  )}
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-[#C4FF4D]/20 text-[#C4FF4D] border border-[#C4FF4D]/40 animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions & Socials */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#929991] hover:text-[#F4F5F1] hover:bg-white/[0.08] rounded-full border border-white/5 hover:border-white/20 backdrop-blur-sm transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#929991] hover:text-[#F4F5F1] hover:bg-white/[0.08] rounded-full border border-white/5 hover:border-white/20 backdrop-blur-sm transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <div className="h-4 w-[1px] bg-white/10 mx-1" />

            <a
              href="/files/saikrishna-resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-wider uppercase text-[#080A09] liquid-btn-primary font-bold rounded-full select-none"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#F4F5F1] bg-white/[0.06] border border-white/15 hover:border-[#C4FF4D] rounded-full backdrop-blur-md transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#C4FF4D]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#080A09]/90 backdrop-blur-3xl lg:hidden flex flex-col pt-24 px-6 pb-8 border-b border-white/10 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-white/10 text-xs font-mono text-[#929991]">
            <Terminal className="w-4 h-4 text-[#C4FF4D]" />
            <span>SYSTEM NAVIGATION // LIQUID GLASS DIRECTORY</span>
          </div>

          <nav className="flex flex-col gap-2 flex-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 text-sm font-mono tracking-wider uppercase rounded-xl border transition-all",
                    isActive
                      ? "text-[#C4FF4D] bg-white/[0.08] border-[#C4FF4D]/40 font-bold shadow-[0_0_20px_rgba(196,255,77,0.2)]"
                      : "text-[#929991] hover:text-[#F4F5F1] hover:bg-white/[0.04] border-transparent"
                  )}
                >
                  <span>{item.name}</span>
                  {item.badge ? (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C4FF4D]/20 text-[#C4FF4D] border border-[#C4FF4D]/40">
                      {item.badge}
                    </span>
                  ) : (
                    <span className="text-xs text-[#929991]/40">→</span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
            <a
              href="/files/saikrishna-resume.pdf"
              download
              className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-mono tracking-wider uppercase text-[#080A09] liquid-btn-primary font-bold rounded-xl"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center justify-center gap-6 pt-2 text-[#929991]">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono hover:text-[#C4FF4D] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono hover:text-[#C4FF4D] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
