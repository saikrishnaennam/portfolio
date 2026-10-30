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
        dotClass: "bg-[#C4FF4D] shadow-[0_0_8px_#C4FF4D]",
        textClass: "text-[#C4FF4D]",
        borderClass: "border-[#C4FF4D]/30 bg-[#C4FF4D]/5",
      },
      ONGOING: {
        dotClass: "bg-amber-400 shadow-[0_0_8px_#fbbf24]",
        textClass: "text-amber-400",
        borderClass: "border-amber-400/30 bg-amber-400/5",
      },
      "IN PROGRESS": {
        dotClass: "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
        textClass: "text-cyan-400",
        borderClass: "border-cyan-400/30 bg-cyan-400/5",
      },
    };

    const cfg = statusConfig[status] || statusConfig.COMPLETED;

    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-xs text-[11px] font-mono tracking-wider uppercase border",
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
    status: "text-xs font-mono px-2 py-0.5 border border-[#252B26] text-[#929991] bg-[#101411]",
    tech: "text-[11px] font-mono tracking-wider px-2 py-0.5 rounded-xs bg-[#101411] text-[#929991] border border-[#252B26] hover:text-[#F4F5F1] hover:border-[#38423a] transition-colors",
    accent: "text-[11px] font-mono tracking-wider px-2.5 py-0.5 rounded-xs bg-[#C4FF4D]/10 text-[#C4FF4D] border border-[#C4FF4D]/30",
    outline: "text-xs font-mono px-2 py-0.5 border border-[#252B26] text-[#F4F5F1] bg-transparent",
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
