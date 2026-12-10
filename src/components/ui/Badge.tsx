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
        dotClass: "bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]",
        textClass: "text-[#22D3EE]",
        borderClass: "border-[#22D3EE]/40 bg-[#22D3EE]/10",
      },
      ONGOING: {
        dotClass: "bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]",
        textClass: "text-[#C4B5FD]",
        borderClass: "border-[#8B5CF6]/40 bg-[#8B5CF6]/15",
      },
      "IN PROGRESS": {
        dotClass: "bg-[#EC4899] shadow-[0_0_10px_#EC4899]",
        textClass: "text-[#F472B6]",
        borderClass: "border-[#EC4899]/40 bg-[#EC4899]/10",
      },
    };

    const cfg = statusConfig[status] || statusConfig.COMPLETED;

    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border backdrop-blur-md",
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
      "text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-[#94A3B8] bg-white/[0.04] backdrop-blur-md",
    tech: "text-[11px] font-mono tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.04] text-[#94A3B8] border border-white/10 hover:text-[#F8FAFC] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 backdrop-blur-md transition-all",
    accent:
      "text-[11px] font-mono tracking-wider px-3 py-1 rounded-full bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/40 shadow-[0_0_14px_rgba(139,92,246,0.25)] backdrop-blur-md",
    outline:
      "text-xs font-mono px-3 py-1 rounded-full border border-white/15 text-[#F8FAFC] bg-transparent backdrop-blur-xs",
  };

  return (
    <span
      className={cn("inline-flex items-center select-none", variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
