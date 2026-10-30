import React from "react";
import { cn } from "@/lib/utils";
import { ProjectStatus } from "@/types";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "status" | "tech" | "accent" | "outline";
  status?: ProjectStatus;
  children: React.ReactNode;
}

export function Badge({
  variant = "tech",
  status,
  className,
  children,
  ...props
}: BadgeProps) {
  if (variant === "status" && status) {
    const statusConfig = {
      COMPLETED: {
        dotClass: "bg-[#C4FF4D] shadow-[0_0_10px_#C4FF4D]",
        textClass: "text-[#C4FF4D]",
        borderClass: "border-[#C4FF4D]/40 bg-[#C4FF4D]/10",
      },
      ONGOING: {
        dotClass: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
        textClass: "text-amber-400",
        borderClass: "border-amber-400/40 bg-amber-400/10",
      },
      "IN PROGRESS": {
        dotClass: "bg-cyan-400 shadow-[0_0_10px_#22d3ee]",
        textClass: "text-cyan-400",
        borderClass: "border-cyan-400/40 bg-cyan-400/10",
      },
    };

    const cfg = statusConfig[status] || statusConfig.COMPLETED;

    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border backdrop-blur-md shadow-sm",
          cfg.borderClass,
          cfg.textClass,
          className
        )}
        {...props}
      >
        <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", cfg.dotClass)} />
        {status}
      </span>
    );
  }

  const variantStyles = {
    status:
      "text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-[#929991] bg-white/[0.04] backdrop-blur-md",
    tech: "text-[11px] font-mono tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.04] text-[#929991] border border-white/10 hover:text-[#F4F5F1] hover:border-[#C4FF4D]/50 hover:bg-[#C4FF4D]/5 backdrop-blur-md transition-all shadow-xs",
    accent:
      "text-[11px] font-mono tracking-wider px-3 py-1 rounded-full bg-[#C4FF4D]/15 text-[#C4FF4D] border border-[#C4FF4D]/40 shadow-[0_0_12px_rgba(196,255,77,0.2)] backdrop-blur-md",
    outline:
      "text-xs font-mono px-3 py-1 rounded-full border border-white/15 text-[#F4F5F1] bg-transparent backdrop-blur-xs",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
