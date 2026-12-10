"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#6366F1] via-[#22D3EE] to-[#EC4899] shadow-[0_0_12px_rgba(34,211,238,0.8)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
