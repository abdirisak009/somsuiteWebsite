"use client";

import Link from "next/link";
import {
  BarChart3,
  Calculator,
  Cpu,
  Database,
  Factory,
  Handshake,
  ShoppingCart,
  UserCog,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type OrbitModule = {
  label: string;
  icon: LucideIcon;
  angle: number;
  delay: string;
  accent: string;
};

/** Keep modules inside the circle so nothing clips at viewport edges */
const ORBIT_RADIUS = 38;

const orbitModules: OrbitModule[] = [
  { label: "Finance", icon: Wallet, angle: 0, delay: "0s", accent: "from-[#78d655] to-[#65c247]" },
  { label: "Inventory", icon: Database, angle: 45, delay: "0.5s", accent: "from-[#a8ef85] to-[#78d655]" },
  { label: "CRM & Sales", icon: Handshake, angle: 90, delay: "1s", accent: "from-[#78d655] to-[#4a9e32]" },
  { label: "Manufacturing", icon: Factory, angle: 135, delay: "1.5s", accent: "from-[#65c247] to-[#3d7a28]" },
  { label: "Accounting", icon: Calculator, angle: 180, delay: "2s", accent: "from-[#a8ef85] to-[#65c247]" },
  { label: "Dashboards", icon: BarChart3, angle: 225, delay: "2.5s", accent: "from-[#78d655] to-[#25362c]" },
  { label: "HRM", icon: UserCog, angle: 270, delay: "3s", accent: "from-[#4a9e32] to-[#78d655]" },
  { label: "Purchasing", icon: ShoppingCart, angle: 315, delay: "3.5s", accent: "from-[#65c247] to-[#a8ef85]" },
];

function ModuleChip({ mod }: { mod: OrbitModule }) {
  const Icon = mod.icon;
  const rad = (mod.angle * Math.PI) / 180;
  const x = 50 + ORBIT_RADIUS * Math.sin(rad);
  const y = 50 - ORBIT_RADIUS * Math.cos(rad);

  return (
    <div
      className="hero-module-float absolute z-20 w-[max(72px,19%)]"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
        animationDelay: mod.delay,
      }}
    >
      <div
        className={cn(
          "group flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-[#25362c]/90 px-2 py-2 shadow-[0_6px_24px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300",
          "hover:scale-105 hover:border-[#78d655]/40 hover:shadow-[0_0_20px_rgba(120,214,85,0.22)]"
        )}
      >
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-md ring-1 ring-white/10",
            mod.accent
          )}
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
        </div>
        <span className="text-center text-[8px] font-bold uppercase tracking-wide text-white/75 sm:text-[9px]">
          {mod.label}
        </span>
      </div>
    </div>
  );
}

export function HomeAsuiteHeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-h-[min(320px,calc(100svh-var(--site-header-h)-11rem))] max-w-[min(100%,400px)] select-none sm:max-h-[min(360px,calc(100svh-var(--site-header-h)-10rem))] lg:max-h-[min(400px,calc(100svh-var(--site-header-h)-8rem))]">
      <div className="pointer-events-none absolute inset-[5%] rounded-full bg-[#78d655]/20 blur-[80px]" aria-hidden />
      <div className="pointer-events-none absolute inset-[15%] rounded-full bg-[#a8ef85]/10 blur-[60px]" aria-hidden />

      <div className="pointer-events-none absolute inset-0 rounded-full opacity-30 hero-erp-grid" aria-hidden />

      <div
        className="pointer-events-none absolute inset-[8%] rounded-full border border-dashed border-[#78d655]/20 hero-orbit-slow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-[18%] rounded-full border border-[#78d655]/15 hero-orbit-reverse"
        aria-hidden
      />

      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" viewBox="0 0 100 100" aria-hidden>
        <defs>
          <linearGradient id="erp-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#78d655" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#a8ef85" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#78d655" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {orbitModules.map((mod) => {
          const rad = (mod.angle * Math.PI) / 180;
          const x2 = 50 + ORBIT_RADIUS * Math.sin(rad);
          const y2 = 50 - ORBIT_RADIUS * Math.cos(rad);
          return (
            <line
              key={mod.label}
              x1="50"
              y1="50"
              x2={x2}
              y2={y2}
              stroke="url(#erp-line-grad)"
              strokeWidth="0.35"
              strokeDasharray="2 2"
              className="hero-line-pulse"
              style={{ animationDelay: mod.delay }}
            />
          );
        })}
      </svg>

      <div
        className="pointer-events-none absolute inset-[24%] rounded-full bg-gradient-to-br from-[#78d655]/10 to-transparent hero-pulse-ring"
        aria-hidden
      />

      <div className="absolute inset-[30%] z-30 flex items-center justify-center">
        <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-[#78d655]/35 bg-[#25362c]/95 p-3 text-center shadow-[0_0_48px_rgba(120,214,85,0.3),inset_0_0_32px_rgba(120,214,85,0.08)] backdrop-blur-xl">
          <div className="mb-1.5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#78d655] to-[#65c247] text-white shadow-[0_0_24px_rgba(120,214,85,0.45)]">
            <Cpu className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <p className="font-nav text-base font-bold tracking-tight text-white sm:text-lg">AsuiteERP</p>
          <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#a8ef85]">
            All-in-one
          </p>
          <Link
            href="/products/flowerp"
            className="mt-2 rounded-full border border-[#78d655]/40 px-2.5 py-0.5 text-[9px] font-semibold text-[#a8ef85] transition hover:bg-[#78d655]/15 hover:text-white"
          >
            Explore →
          </Link>
        </div>
      </div>

      {orbitModules.map((mod) => (
        <ModuleChip key={mod.label} mod={mod} />
      ))}

      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="hero-particle absolute h-1 w-1 rounded-full bg-[#a8ef85]"
          style={{
            left: `${20 + i * 12}%`,
            top: `${15 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.7}s`,
          }}
          aria-hidden
        />
      ))}
    </div>
  );
}
