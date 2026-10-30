"use client";

import React from "react";

export function LiquidBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* Liquid Fluid Orb 1: Electric Lime Glow (Top Right) */}
      <div className="absolute -top-[15%] -right-[10%] w-[650px] h-[650px] rounded-full bg-[#C4FF4D]/15 blur-[140px] animate-fluid-orb-1 transform-gpu will-change-transform" />

      {/* Liquid Fluid Orb 2: Cyber Mint / Emerald (Bottom Left) */}
      <div className="absolute top-[45%] -left-[15%] w-[600px] h-[600px] rounded-full bg-[#00F5A0]/10 blur-[150px] animate-fluid-orb-2 transform-gpu will-change-transform" />

      {/* Liquid Fluid Orb 3: Tech Cyan / Deep Teal (Center Floating) */}
      <div className="absolute top-[25%] left-[35%] w-[500px] h-[500px] rounded-full bg-[#00D2FF]/8 blur-[160px] animate-fluid-orb-3 transform-gpu will-change-transform" />

      {/* Liquid Fluid Orb 4: Deep Forest Ambient (Bottom Right) */}
      <div className="absolute -bottom-[10%] right-[15%] w-[700px] h-[700px] rounded-full bg-[#0a3818]/25 blur-[160px] animate-fluid-orb-1 transform-gpu will-change-transform" />

      {/* Subtle Technical Coordinate Grid on Top of Liquid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Specular Ambient Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(8,10,9,0.7)_100%)]" />
    </div>
  );
}
