"use client";

import React, { useState, useEffect } from "react";
import { Server, Database, Shield, Cpu, Network, Workflow, Zap } from "lucide-react";

interface SystemNode {
  id: string;
  name: string;
  role: string;
  status: "OPTIMAL" | "ACTIVE" | "SYNCHRONIZED";
  icon: React.ReactNode;
  coords: { x: number; y: number };
}

const NODES: SystemNode[] = [
  {
    id: "gateway",
    name: "API GATEWAY",
    role: "Route proxy & rate limiting",
    status: "OPTIMAL",
    icon: <Network className="w-4 h-4 text-[#C4FF4D]" />,
    coords: { x: 50, y: 15 },
  },
  {
    id: "auth",
    name: "AUTH & RBAC",
    role: "JWT & permission matrix",
    status: "SYNCHRONIZED",
    icon: <Shield className="w-4 h-4 text-[#C4FF4D]" />,
    coords: { x: 85, y: 35 },
  },
  {
    id: "engine",
    name: "CALC ENGINE",
    role: "Deterministic financial logic",
    status: "ACTIVE",
    icon: <Cpu className="w-4 h-4 text-[#C4FF4D]" />,
    coords: { x: 80, y: 75 },
  },
  {
    id: "database",
    name: "MYSQL CLUSTER",
    role: "ACID transactions & indexing",
    status: "OPTIMAL",
    icon: <Database className="w-4 h-4 text-[#C4FF4D]" />,
    coords: { x: 50, y: 88 },
  },
  {
    id: "worker",
    name: "WORKER QUEUE",
    role: "Background jobs & PDF engine",
    status: "ACTIVE",
    icon: <Workflow className="w-4 h-4 text-[#C4FF4D]" />,
    coords: { x: 18, y: 72 },
  },
  {
    id: "crm",
    name: "CRM INTEGRATION",
    role: "Multi-site lead dispatch",
    status: "SYNCHRONIZED",
    icon: <Server className="w-4 h-4 text-[#C4FF4D]" />,
    coords: { x: 15, y: 32 },
  },
];

export function HeroArchitectureVisual() {
  const [activeNode, setActiveNode] = useState<SystemNode | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: x * 15, y: y * 15 });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
    setActiveNode(null);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square max-w-[540px] mx-auto select-none flex items-center justify-center p-4"
      aria-label="Interactive backend architecture network visualization"
    >
      {/* Outer ambient radar circles */}
      <div className="absolute inset-0 rounded-full border border-white/[0.08] animate-[spin_60s_linear_infinite]" />
      <div className="absolute inset-12 rounded-full border border-dashed border-white/[0.06] animate-[spin_40s_linear_infinite_reverse]" />
      <div className="absolute inset-28 rounded-full border border-white/[0.04]" />

      {/* SVG Circuit Lines connecting Central Core to Nodes */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4FF4D" stopOpacity="0.5" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.05)" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {NODES.map((node) => (
          <g key={node.id}>
            <line
              x1="50"
              y1="50"
              x2={node.coords.x}
              y2={node.coords.y}
              stroke="url(#lineGrad)"
              strokeWidth="0.75"
              strokeDasharray="2 1"
            />
            {/* Animated signal packet circle moving along line */}
            <circle r="1" fill="#C4FF4D" className="animate-signal-pulse">
              <animateMotion
                path={`M50,50 L${node.coords.x},${node.coords.y} Z`}
                dur={`${3 + (node.coords.x % 3)}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* Central Engineering Core Node */}
      <div
        style={{
          transform: `translate(${mouseOffset.x * 0.5}px, ${mouseOffset.y * 0.5}px)`,
        }}
        className="relative z-20 w-24 h-24 rounded-full liquid-glass-elevated border-2 border-[#C4FF4D]/80 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(196,255,77,0.35),inset_0_1px_3px_rgba(255,255,255,0.4)] transition-transform duration-200"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#C4FF4D] mb-1 animate-ping" />
        <span className="font-mono text-[10px] font-bold text-[#F4F5F1] tracking-wider text-center">
          CORE
        </span>
        <span className="font-mono text-[8px] text-[#C4FF4D]">NODE.JS</span>
      </div>

      {/* Orbiting Architectural Nodes */}
      {NODES.map((node) => {
        const isHovered = activeNode?.id === node.id;

        return (
          <div
            key={node.id}
            onMouseEnter={() => setActiveNode(node)}
            style={{
              left: `${node.coords.x}%`,
              top: `${node.coords.y}%`,
              transform: `translate(-50%, -50%) translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
            }}
            className="absolute z-20 cursor-pointer group"
          >
            <div
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full liquid-glass border transition-all duration-200 ${
                isHovered
                  ? "border-[#C4FF4D] shadow-[0_0_25px_rgba(196,255,77,0.45)] scale-110"
                  : "border-white/10 hover:border-[#C4FF4D]/60"
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center">
                {node.icon}
              </div>
              <div className="hidden sm:block text-left">
                <span className="font-mono text-[10px] font-bold text-[#F4F5F1] block leading-tight">
                  {node.name}
                </span>
                <span className="font-mono text-[8px] text-[#929991] block">
                  {node.status}
                </span>
              </div>
            </div>

            {/* Hover Tooltip Popup */}
            {isHovered && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-3 rounded-xl liquid-glass-elevated border border-[#C4FF4D]/60 shadow-2xl z-30 pointer-events-none text-left animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#C4FF4D] mb-1 font-bold">
                  <span>{node.name}</span>
                  <span>{node.status}</span>
                </div>
                <p className="text-[11px] text-[#F4F5F1] font-mono leading-tight">
                  {node.role}
                </p>
              </div>
            )}
          </div>
        );
      })}

      {/* Status Footer Tag */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#929991]/70 flex items-center gap-1.5 whitespace-nowrap">
        <Zap className="w-3 h-3 text-[#C4FF4D]" />
        <span>REPRESENTATIVE SYSTEM ARCHITECTURE</span>
      </div>
    </div>
  );
}
