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
            ? "bg-[#080A09]/90 backdrop-blur-md border-b border-[#252B26] py-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
            : "bg-transparent py-5 border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-mono text-sm tracking-wider font-bold text-[#F4F5F1] select-none"
            aria-label="Ennam Saikrishna - Home"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-xs bg-[#171D18] border border-[#252B26] group-hover:border-[#C4FF4D] group-hover:shadow-[0_0_12px_rgba(196,255,77,0.3)] transition-all">
              <Cpu className="w-4 h-4 text-[#C4FF4D] transition-transform group-hover:rotate-45" />
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#C4FF4D]">EN</span>
              <span className="text-[#929991]">/</span>
              <span className="group-hover:text-[#C4FF4D] transition-colors">SAIKRISHNA</span>
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C4FF4D] shadow-[0_0_6px_#C4FF4D] ml-0.5 animate-pulse" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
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
                    "relative px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase transition-all duration-200 select-none flex items-center gap-1.5 rounded-xs",
                    isActive
                      ? "text-[#C4FF4D] bg-[#171D18] border border-[#C4FF4D]/30 shadow-[0_0_12px_-3px_rgba(196,255,77,0.2)] font-semibold"
                      : "text-[#929991] hover:text-[#F4F5F1] hover:bg-[#101411] border border-transparent"
                  )}
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[9px] font-mono px-1 py-0.2 rounded-xs bg-[#C4FF4D]/15 text-[#C4FF4D] border border-[#C4FF4D]/30 animate-pulse">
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
              className="p-2 text-[#929991] hover:text-[#F4F5F1] hover:bg-[#171D18] rounded-xs border border-transparent hover:border-[#252B26] transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#929991] hover:text-[#F4F5F1] hover:bg-[#171D18] rounded-xs border border-transparent hover:border-[#252B26] transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <div className="h-4 w-[1px] bg-[#252B26] mx-1" />

            <a
              href="/files/saikrishna-resume.pdf"
              download
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase text-[#080A09] bg-[#C4FF4D] hover:bg-[#b0f531] font-bold rounded-xs shadow-[0_0_15px_-2px_rgba(196,255,77,0.4)] transition-all select-none"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#F4F5F1] bg-[#171D18] border border-[#252B26] hover:border-[#C4FF4D] rounded-xs transition-colors"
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
          className="fixed inset-0 z-40 bg-[#080A09]/95 backdrop-blur-xl lg:hidden flex flex-col pt-24 px-6 pb-8 border-b border-[#252B26] animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[#252B26] text-xs font-mono text-[#929991]">
            <Terminal className="w-4 h-4 text-[#C4FF4D]" />
            <span>SYSTEM NAVIGATION // DIRECTORY</span>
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
                    "flex items-center justify-between px-4 py-3 text-sm font-mono tracking-wider uppercase rounded-xs border transition-all",
                    isActive
                      ? "text-[#C4FF4D] bg-[#171D18] border-[#C4FF4D]/40 font-bold"
                      : "text-[#929991] hover:text-[#F4F5F1] hover:bg-[#101411] border-transparent"
                  )}
                >
                  <span>{item.name}</span>
                  {item.badge ? (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-[#C4FF4D]/20 text-[#C4FF4D] border border-[#C4FF4D]/40">
                      {item.badge}
                    </span>
                  ) : (
                    <span className="text-xs text-[#252B26]">→</span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[#252B26] flex flex-col gap-4">
            <a
              href="/files/saikrishna-resume.pdf"
              download
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-mono tracking-wider uppercase text-[#080A09] bg-[#C4FF4D] font-bold rounded-xs shadow-[0_0_20px_rgba(196,255,77,0.3)]"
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
              <span className="text-[#252B26]">•</span>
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
