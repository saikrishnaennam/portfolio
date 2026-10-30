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
    "inline-flex items-center justify-center font-mono font-medium transition-all duration-200 cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variantStyles = {
    primary:
      "bg-[#C4FF4D] text-[#080A09] hover:bg-[#b0f531] shadow-[0_0_20px_-4px_rgba(196,255,77,0.4)] hover:shadow-[0_0_25px_0px_rgba(196,255,77,0.6)] border border-[#C4FF4D] font-bold",
    secondary:
      "bg-[#171D18] text-[#F4F5F1] hover:bg-[#202721] border border-[#252B26] hover:border-[#38423a]",
    outline:
      "bg-transparent text-[#C4FF4D] border border-[#C4FF4D]/60 hover:border-[#C4FF4D] hover:bg-[#C4FF4D]/10 hover:shadow-[0_0_15px_-3px_rgba(196,255,77,0.25)]",
    ghost:
      "bg-transparent text-[#929991] hover:text-[#F4F5F1] hover:bg-[#171D18] border border-transparent",
  };

  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5 rounded-sm tracking-wider uppercase",
    md: "text-sm px-5 py-2.5 gap-2 rounded-sm tracking-wider uppercase",
    lg: "text-base px-7 py-3.5 gap-2.5 rounded-sm tracking-wide uppercase",
  };

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="transition-transform group-hover:-translate-x-0.5">{icon}</span>}
      <span>{children}</span>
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
