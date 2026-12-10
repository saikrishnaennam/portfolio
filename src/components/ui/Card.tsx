import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "surface" | "elevated" | "interactive";
  showCornerTicks?: boolean;
  cornerLabel?: string;
  children: React.ReactNode;
}

export function Card({
  variant = "surface",
  showCornerTicks = false,
  cornerLabel,
  className,
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    surface: "astra-glass rounded-2xl",
    elevated: "astra-glass-elevated rounded-2xl",
    interactive: "astra-glass-interactive rounded-2xl cursor-pointer group",
  };

  return (
    <div
      className={cn(
        "relative p-6 sm:p-8 overflow-hidden transition-all duration-300",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B5CF6]/40 to-transparent pointer-events-none" />

      {showCornerTicks && (
        <>
          <span className="absolute top-2.5 left-2.5 w-2 h-2 border-t border-l border-[#22D3EE]/50 pointer-events-none" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 border-t border-r border-[#22D3EE]/50 pointer-events-none" />
          <span className="absolute bottom-2.5 left-2.5 w-2 h-2 border-b border-l border-[#8B5CF6]/50 pointer-events-none" />
          <span className="absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r border-[#8B5CF6]/50 pointer-events-none" />
        </>
      )}

      {cornerLabel && (
        <span className="absolute top-3 right-4 font-mono text-[10px] uppercase tracking-widest text-[#94A3B8]/70 pointer-events-none">
          {cornerLabel}
        </span>
      )}

      {children}
    </div>
  );
}
