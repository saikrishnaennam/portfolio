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
            "flex items-center gap-2 mb-3 font-mono text-xs tracking-widest uppercase text-[#C4FF4D]",
            align === "center" && "justify-center"
          )}
        >
          <span className="w-2 h-0.5 bg-[#C4FF4D]" />
          <span>{tag}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#F4F5F1] uppercase">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#929991] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
