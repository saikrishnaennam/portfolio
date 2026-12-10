"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ArrowRight,
  Layers,
  Cpu,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  X,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { profileData } from "@/data/profile";

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  category: "Navigation" | "Architecture" | "Action";
  href?: string;
  external?: boolean;
  action?: () => void;
}

export function CosmicCommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenCustom = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-cosmic-command", onOpenCustom);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-cosmic-command", onOpenCustom);
    };
  }, []);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 1800);
  };

  const items: CommandItem[] = useMemo(
    () => [
      { id: "nav-home", label: "Home", subtitle: "Astra Galaxy Overview", category: "Navigation", href: "/" },
      { id: "nav-work", label: "Selected Work", subtitle: "Production systems & architectures", category: "Navigation", href: "/work" },
      { id: "nav-expertise", label: "Expertise", subtitle: "Node.js, TypeScript, MySQL, Redis, Security", category: "Navigation", href: "/expertise" },
      { id: "nav-experience", label: "Experience", subtitle: "Career trajectory & milestones", category: "Navigation", href: "/experience" },
      { id: "nav-about", label: "About", subtitle: "Education & engineering philosophy", category: "Navigation", href: "/about" },
      { id: "nav-contact", label: "Contact", subtitle: "Get in touch directly", category: "Navigation", href: "/contact" },
      ...projectsData.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        subtitle: `${p.category} · ${p.technologies.slice(0, 3).join(", ")}`,
        category: "Architecture" as const,
        href: `/work/${p.slug}`,
      })),
      {
        id: "act-email",
        label: "Copy Email Address",
        subtitle: profileData.socials.email,
        category: "Action",
        action: () => copyText(profileData.socials.email, "Email copied"),
      },
      {
        id: "act-github",
        label: "Open GitHub",
        subtitle: profileData.socials.github,
        category: "Action",
        href: profileData.socials.github,
        external: true,
      },
      {
        id: "act-linkedin",
        label: "Open LinkedIn",
        subtitle: profileData.socials.linkedin,
        category: "Action",
        href: profileData.socials.linkedin,
        external: true,
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  const executeItem = (item: CommandItem) => {
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
      setOpen(false);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      executeItem(filtered[selectedIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-[#030308]/80 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl astra-glass-elevated overflow-hidden shadow-[0_32px_80px_-16px_rgba(0,0,0,0.9),0_0_50px_-12px_rgba(139,92,246,0.45)]"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-[#22D3EE]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search pages, systems, or actions..."
                className="flex-1 bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none font-sans"
              />
              {copiedLabel && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/40">
                  <Check className="w-3 h-3" /> {copiedLabel}
                </span>
              )}
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#94A3B8]">
                  No results for &quot;{query}&quot;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`w-full flex items-center justify-between gap-4 px-4 py-3 rounded-xl text-left transition-all ${
                        isSelected
                          ? "bg-gradient-to-r from-[#6366F1]/25 via-[#8B5CF6]/20 to-[#22D3EE]/15 border border-[#8B5CF6]/50 text-[#F8FAFC]"
                          : "border border-transparent text-[#94A3B8] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex items-center justify-center w-8 h-8 rounded-lg border ${
                            isSelected
                              ? "bg-[#8B5CF6]/20 border-[#8B5CF6]/50 text-[#22D3EE]"
                              : "bg-white/[0.04] border-white/10 text-[#94A3B8]"
                          }`}
                        >
                          {item.category === "Navigation" && <Sparkles className="w-3.5 h-3.5" />}
                          {item.category === "Architecture" && <Layers className="w-3.5 h-3.5" />}
                          {item.category === "Action" && (item.external ? <ExternalLink className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />)}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#F8FAFC] truncate">{item.label}</div>
                          <div className="text-xs text-[#94A3B8] truncate">{item.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[#94A3B8]">
                          {item.category}
                        </span>
                        {isSelected && <ArrowRight className="w-3.5 h-3.5 text-[#22D3EE]" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/10 bg-[#030308]/60 text-[11px] font-mono text-[#94A3B8]">
              <div className="flex items-center gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
              </div>
              <span className="text-[#8B5CF6] flex items-center gap-1.5">
                <Cpu className="w-3 h-3" /> ASTRA COMMAND
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
