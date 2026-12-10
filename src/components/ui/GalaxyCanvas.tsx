"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = [
  "248, 250, 252", // Starlight white
  "196, 181, 253", // Soft astral violet
  "103, 232, 249", // Nebula cyan
  "165, 180, 252", // Indigo star
  "244, 114, 182", // Rare magenta giant
];

export function GalaxyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width * 0.5, y: height * 0.4, targetX: width * 0.5, targetY: height * 0.4, active: false };
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;

    const starCount = Math.min(240, Math.floor((width * height) / 7200));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.85 + 0.15,
      radius: Math.random() * 1.6 + 0.35,
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.025 + 0.008,
      twinklePhase: Math.random() * Math.PI * 2,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));

    const shootingStars: ShootingStar[] = [];

    const spawnShootingStar = () => {
      if (prefersReducedMotion || shootingStars.length >= 2) return;
      const startX = Math.random() * width * 0.9;
      const startY = Math.random() * height * 0.35;
      const speed = 10 + Math.random() * 8;
      const angle = (Math.PI / 180) * (25 + Math.random() * 20);
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 70,
        life: 0,
        maxLife: 45 + Math.random() * 25,
        color: Math.random() > 0.5 ? "34, 211, 238" : "167, 139, 250",
      });
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity = Math.min(18, Math.abs(currentY - lastScrollY) * 0.35);
      lastScrollY = currentY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    let frameId = 0;
    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      scrollVelocity *= 0.92;

      const offsetX = (mouse.x - width * 0.5) * 0.025;
      const offsetY = (mouse.y - height * 0.5) * 0.025;

      // Occasional meteor
      if (tick % 190 === 0 && Math.random() > 0.35) {
        spawnShootingStar();
      }

      // Draw stars + constellation lines near cursor
      const nearbyStars: { sx: number; sy: number; dist: number }[] = [];

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.twinklePhase += s.twinkleSpeed;
          s.y -= (0.08 + scrollVelocity * 0.25) * s.z;
          if (s.y < -10) {
            s.y = height + 10;
            s.x = Math.random() * width;
          }
        }

        const sx = (s.x - offsetX * s.z + width) % width;
        const sy = s.y - offsetY * s.z;

        const twinkle = 0.65 + 0.35 * Math.sin(s.twinklePhase);
        const finalAlpha = Math.min(1, s.alpha * twinkle);

        // Warp streak when scrolling
        if (scrollVelocity > 1.2 && !prefersReducedMotion) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${s.color}, ${finalAlpha * 0.7})`;
          ctx.lineWidth = s.radius * 0.9;
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, sy + scrollVelocity * s.z * 2.4);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${finalAlpha})`;
          ctx.fill();
        }

        // Track stars near cursor for constellation web
        if (mouse.active) {
          const dx = sx - mouse.x;
          const dy = sy - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            nearbyStars.push({ sx, sy, dist });
          }
        }
      }

      // Draw astral constellation lines near cursor
      if (mouse.active && nearbyStars.length > 1) {
        for (let i = 0; i < nearbyStars.length; i++) {
          const a = nearbyStars[i];
          const cursorAlpha = (1 - a.dist / 150) * 0.28;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(34, 211, 238, ${cursorAlpha})`;
          ctx.lineWidth = 0.75;
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();

          for (let j = i + 1; j < nearbyStars.length; j++) {
            const b = nearbyStars[j];
            const pairDist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (pairDist < 105) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - pairDist / 105) * 0.25})`;
              ctx.lineWidth = 0.65;
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }
      }

      // Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const opacity = Math.sin(progress * Math.PI);

        const tailX = st.x - (st.vx / Math.hypot(st.vx, st.vy)) * st.length;
        const tailY = st.y - (st.vy / Math.hypot(st.vx, st.vy)) * st.length;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${st.color}, ${opacity})`);
        grad.addColorStop(1, `rgba(${st.color}, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(st.x, st.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030308]">
      {/* Deep Space Nebula Auroras */}
      <div
        className="absolute -top-[22%] left-[10%] w-[780px] h-[780px] rounded-full opacity-30 blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(139,92,246,0.22) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-[28%] -right-[12%] w-[640px] h-[640px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(34,211,238,0.45) 0%, rgba(99,102,241,0.18) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-[20%] left-[25%] w-[700px] h-[520px] rounded-full opacity-20 blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.42) 0%, rgba(139,92,246,0.18) 50%, transparent 75%)",
        }}
      />

      {/* Interactive Starfield + Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Radial Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 35%, transparent 0%, rgba(3, 3, 8, 0.55) 100%)",
        }}
      />
    </div>
  );
}
