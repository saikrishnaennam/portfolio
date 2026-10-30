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
    surface: "liquid-glass rounded-xl",
    elevated: "liquid-glass-elevated rounded-xl",
    interactive: "liquid-glass-interactive rounded-xl cursor-pointer group",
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
      {/* Specular Liquid Glass Top Sheen Reflection */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* Subtle Corner Accents */}
      {showCornerTicks && (
        <>
          <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#C4FF4D]/40 pointer-events-none" />
          <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#C4FF4D]/40 pointer-events-none" />
          <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#C4FF4D]/40 pointer-events-none" />
          <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#C4FF4D]/40 pointer-events-none" />
        </>
      )}

      {/* Corner coordinate label */}
      {cornerLabel && (
        <span className="absolute top-2.5 right-3.5 font-mono text-[9px] uppercase tracking-widest text-[#929991]/60 pointer-events-none">
          {cornerLabel}
        </span>
      )}

      {children}
    </div>
  );
}
