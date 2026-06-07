"use client";

import { Cloud, Shield, Network, Wrench, Database, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

const nodes = [
  { label: "Cloud", icon: Cloud, angle: 0 },
  { label: "Security", icon: Shield, angle: 60 },
  { label: "Network", icon: Network, angle: 120 },
  { label: "Managed", icon: Wrench, angle: 180 },
  { label: "ERP", icon: Database, angle: 240 },
  { label: "Support", icon: Headphones, angle: 300 },
] as const;

const RADIUS = 42;

export function HomeHubDiagram() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[min(100%,380px)]">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-[15%] rounded-full bg-[#78d655]/15 blur-3xl"
        aria-hidden
      />

      {/* Rotating orbit ring */}
      <div
        className="absolute inset-[8%] rounded-full border border-[#78d655]/20"
        aria-hidden
      />
      <div
        className="hub-orbit-ring absolute inset-[8%] rounded-full border border-dashed border-[#78d655]/25"
        aria-hidden
      />

      {/* Inner rings */}
      <div
        className="absolute inset-[20%] rounded-full border border-[#78d655]/10 bg-[#1e2d24]/40 backdrop-blur-sm"
        aria-hidden
      />

      {/* Center hub */}
      <div className="absolute inset-[30%] flex items-center justify-center">
        <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-[#78d655]/35 bg-gradient-to-b from-[#2a3f32] to-[#1a2820] shadow-[0_0_48px_rgba(120,214,85,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-[#78d655]/15 ring-1 ring-[#78d655]/30">
            <Network className="h-6 w-6 text-[#78d655]" strokeWidth={1.75} />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">Somsuite</p>
        </div>
      </div>

      {/* Service nodes */}
      {nodes.map(({ label, icon: Icon, angle }) => {
        const rad = (angle * Math.PI) / 180;
        const x = 50 + RADIUS * Math.sin(rad);
        const y = 50 - RADIUS * Math.cos(rad);

        return (
          <div
            key={label}
            className="absolute z-10 flex flex-col items-center gap-2"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl",
                "border border-[#78d655]/30 bg-[#25362c]/95 text-[#78d655]",
                "shadow-[0_8px_24px_rgba(0,0,0,0.35),0_0_16px_rgba(120,214,85,0.12)]",
                "ring-1 ring-inset ring-white/[0.06] transition-transform duration-300 hover:scale-105 hover:border-[#78d655]/50"
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
            </div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/55">
              {label}
            </span>
          </div>
        );
      })}

      {/* Connector lines (SVG) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-[#78d655]/15"
        viewBox="0 0 100 100"
        aria-hidden
      >
        {nodes.map(({ angle }) => {
          const rad = (angle * Math.PI) / 180;
          const x2 = 50 + RADIUS * 0.85 * Math.sin(rad);
          const y2 = 50 - RADIUS * 0.85 * Math.cos(rad);
          return (
            <line
              key={angle}
              x1="50"
              y1="50"
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="0.3"
              strokeDasharray="2 2"
            />
          );
        })}
      </svg>
    </div>
  );
}
