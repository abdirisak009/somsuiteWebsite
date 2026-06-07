"use client";

import { BrandLogo } from "@/components/BrandLogo";

/** Glowing portal graphic — inspired by premium fintech landing pages */
export function HomeNeonOrb() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
      <div
        className="absolute inset-[8%] rounded-full bg-[#78d655]/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute inset-[18%] animate-[spin_24s_linear_infinite] rounded-full border border-[#a8ef85]/30"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, rgba(120,214,85,0.4), transparent, rgba(138,206,255,0.25), transparent)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-[28%] rounded-full border border-[#78d655]/50 bg-[#25362c]/80 shadow-[0_0_60px_rgba(120,214,85,0.45),inset_0_0_40px_rgba(138,206,255,0.15)]"
        aria-hidden
      />
      <div className="absolute inset-[38%] rounded-full border border-[#a8ef85]/40 bg-gradient-to-br from-[#25362c] to-[#25362c]" />
      <div className="relative z-10 flex flex-col items-center gap-3 p-8 text-center">
        <BrandLogo width={120} height={40} className="h-10 w-auto object-contain" />
        <span className="text-label-caps uppercase tracking-[0.2em] text-primary-stitch">
          Enterprise Platform
        </span>
      </div>
    </div>
  );
}
