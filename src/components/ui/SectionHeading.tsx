import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  tag?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  tag,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
        className
      )}
    >
      {tag && (
        <div
          className={cn(
            "inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 font-mono text-[11px] tracking-widest uppercase text-[#C4B5FD]",
            align === "center" && "justify-center"
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
          <span>{tag}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#F8FAFC] uppercase">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
