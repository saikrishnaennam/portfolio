"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Command, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { profileData } from "@/data/profile";
import { NavItem } from "@/types";

const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Expertise", href: "/expertise" },
  { name: "Experience", href: "/experience" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const openCommandDeck = () => {
    window.dispatchEvent(new CustomEvent("open-cosmic-command"));
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#030308]/75 backdrop-blur-2xl border-b border-white/[0.06] py-3"
            : "bg-transparent py-5 border-b border-transparent"
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Minimal Brand Mark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-mono text-xs tracking-widest font-semibold text-[#F8FAFC] select-none"
            aria-label="Ennam Sai Krishna - Home"
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 group-hover:border-[#22D3EE]/70 transition-all">
              <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
            </span>
            <span className="tracking-widest">SAIKRISHNA</span>
          </Link>

          {/* Floating Astra Capsule */}
          <nav
            className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-2xl"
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
                    "px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 rounded-full",
                    isActive
                      ? "text-white bg-white/[0.12] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
                      : "text-[#94A3B8] hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={openCommandDeck}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-mono text-[#94A3B8] hover:text-white transition-all cursor-pointer"
              title="Command Deck (Ctrl+K / Cmd+K)"
            >
              <Command className="w-3 h-3 text-[#22D3EE]" />
              <span>K</span>
            </button>
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#94A3B8] hover:text-white rounded-full hover:bg-white/[0.06] transition-all"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#94A3B8] hover:text-white rounded-full hover:bg-white/[0.06] transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={openCommandDeck}
              className="p-2 rounded-full bg-white/[0.05] border border-white/10 text-[#22D3EE]"
              aria-label="Command Deck"
            >
              <Command className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-full bg-white/[0.05] border border-white/10 text-[#F8FAFC]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#030308]/95 backdrop-blur-2xl pt-24 px-6 pb-10 flex flex-col justify-between">
          <div className="space-y-2">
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
                    "block px-4 py-3.5 rounded-2xl text-sm font-medium border transition-all",
                    isActive
                      ? "bg-white/[0.1] border-white/20 text-white"
                      : "bg-white/[0.02] border-white/[0.06] text-[#94A3B8]"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8] font-mono">
            <span>HYDERABAD, IN</span>
            <div className="flex items-center gap-3">
              <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
