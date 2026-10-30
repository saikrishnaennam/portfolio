"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  isExternal,
  icon,
  iconPosition = "right",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-mono font-medium transition-all duration-300 cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] relative overflow-hidden";

  const variantStyles = {
    primary:
      "liquid-btn-primary rounded-xl font-bold tracking-wider",
    secondary:
      "liquid-btn-secondary rounded-xl font-medium tracking-wider hover:border-[#C4FF4D]/40",
    outline:
      "bg-white/[0.04] text-[#C4FF4D] border border-[#C4FF4D]/40 hover:border-[#C4FF4D] hover:bg-[#C4FF4D]/15 backdrop-blur-md rounded-xl hover:shadow-[0_0_20px_-2px_rgba(196,255,77,0.35)]",
    ghost:
      "bg-transparent text-[#929991] hover:text-[#F4F5F1] hover:bg-white/[0.06] rounded-xl border border-transparent backdrop-blur-sm",
  };

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5 uppercase",
    md: "text-sm px-6 py-3 gap-2 uppercase",
    lg: "text-base px-8 py-3.5 gap-2.5 uppercase font-bold",
  };

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="transition-transform group-hover:-translate-x-0.5">{icon}</span>}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === "right" && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </>
  );

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    "group",
    className
  );

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
