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
    surface: "bg-[#101411] border border-[#252B26]",
    elevated: "bg-[#171D18] border border-[#252B26] shadow-lg",
    interactive:
      "bg-[#101411] border border-[#252B26] hover:border-[#C4FF4D]/50 hover:shadow-[0_0_20px_-5px_rgba(196,255,77,0.15)] transition-all duration-300",
  };

  return (
    <div
      className={cn(
        "relative rounded-sm p-6 overflow-hidden",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {/* Optional technical corner ticks */}
      {showCornerTicks && (
        <>
          <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#C4FF4D]/40 pointer-events-none" />
          <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#C4FF4D]/40 pointer-events-none" />
          <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#C4FF4D]/40 pointer-events-none" />
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#C4FF4D]/40 pointer-events-none" />
        </>
      )}

      {/* Optional corner coordinate label */}
      {cornerLabel && (
        <span className="absolute top-2 right-3 font-mono text-[9px] uppercase tracking-widest text-[#929991]/50 pointer-events-none">
          {cornerLabel}
        </span>
      )}

      {children}
    </div>
  );
}
