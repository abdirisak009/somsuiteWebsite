"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Database,
  Wallet,
  Handshake,
  Factory,
  CreditCard,
  LayoutDashboard,
  TrendingUp,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePageContent } from "@/components/SiteContentProvider";
import homeContent from "@/content/pages/home";

const navIcons = [LayoutDashboard, CreditCard, Database, Wallet, Handshake, Factory, BarChart3];

export function HomeErpDashboardPreview() {
  const { erpPreview: ep } = usePageContent("home", homeContent);
  const viewCount = ep.views.length;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (viewCount < 2) return;
    let i = 0;
    const tick = () => {
      i = (i + 1) % viewCount;
      setActiveIndex(i);
    };
    const t = setInterval(tick, 3200);
    return () => clearInterval(t);
  }, [viewCount]);

  const activeId = String(activeIndex);
  const view = ep.views[activeIndex] ?? ep.views[0] ?? homeContent.erpPreview.views[0]!;

  return (
    <div className="erp-preview-root relative mx-auto w-full">
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#78d655]/10 blur-2xl"
        aria-hidden
      />

      <div className="erp-preview-float relative overflow-hidden rounded-2xl border border-[#78d655]/20 bg-[#0f1412] shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(120,214,85,0.08)]">
        <div className="flex min-h-[320px] sm:min-h-[360px]">
          {/* Sidebar */}
          <aside className="flex w-[38%] min-w-[120px] max-w-[150px] flex-col border-r border-white/[0.06] bg-[#141a17] p-2.5 sm:p-3">
            <div className="mb-3 flex items-center gap-2 px-1.5 pt-0.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#78d655]/20">
                <Layers className="h-3.5 w-3.5 text-[#78d655]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/90 sm:text-[11px]">
                {ep.brandLabel}
              </span>
            </div>
            <nav className="flex flex-1 flex-col gap-0.5" aria-label="ERP modules">
              {ep.views.map(({ navLabel: label }, i) => {
                const Icon = navIcons[i % navIcons.length]!;
                const active = activeIndex === i;
                return (
                  <div
                    key={`${i}-${label}`}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[9px] font-medium transition-all duration-500 sm:text-[10px]",
                      active
                        ? "bg-[#78d655]/20 text-[#a8ef85] shadow-[inset_0_0_12px_rgba(120,214,85,0.15)]"
                        : "text-white/40"
                    )}
                  >
                    <Icon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                    <span className="truncate">{label}</span>
                  </div>
                );
              })}
            </nav>
          </aside>

          {/* Main */}
          <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/40">
                  {ep.sectionLabel}
                </p>
                <p
                  key={activeId}
                  className="erp-context-fade truncate text-sm font-semibold text-white sm:text-base"
                >
                  {view.context}
                </p>
              </div>
              <span className="erp-live-badge shrink-0 rounded-full border border-[#78d655]/40 bg-[#78d655]/10 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-[#78d655] sm:text-[9px]">
                {ep.liveBadgeLabel}
              </span>
            </div>

            <div
              key={`kpis-${activeId}`}
              className="erp-context-fade mb-3 grid grid-cols-3 gap-1.5 sm:gap-2"
            >
              {view.kpis.map((kpi, i) => (
                <div
                  key={`${i}-${kpi.label}`}
                  className="rounded-lg border border-white/[0.06] bg-[#1a221c] px-2 py-2 sm:px-2.5 sm:py-2.5"
                >
                  <p className="text-[8px] text-white/45 sm:text-[9px]">{kpi.label}</p>
                  <p className="mt-0.5 text-[11px] font-bold tabular-nums text-white sm:text-xs">
                    {kpi.value}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 flex items-center gap-0.5 text-[8px] font-medium sm:text-[9px]",
                      kpi.up ? "text-[#78d655]" : "text-amber-400/90"
                    )}
                  >
                    {kpi.up && <TrendingUp className="h-2.5 w-2.5" />}
                    {kpi.delta}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-1 flex-col rounded-lg border border-white/[0.06] bg-[#1a221c]/80 p-2.5 sm:p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[9px] font-medium text-white/50 sm:text-[10px]">
                  {ep.chartTitle}
                </span>
                <span className="text-[9px] font-semibold text-[#78d655]">{ep.chartDelta}</span>
              </div>
              <div className="mb-3 flex h-[72px] items-end justify-between gap-1 sm:h-[84px]">
                {view.bars.map((h, i) => (
                  <div
                    key={`${activeId}-${i}`}
                    className="erp-bar flex-1 rounded-sm bg-gradient-to-t from-[#65c247] to-[#a8ef85]"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>
              <ul className="space-y-1 border-t border-white/[0.06] pt-2">
                {view.rows.map((row, i) => (
                  <li
                    key={`${i}-${row.name}`}
                    className="flex justify-between text-[9px] sm:text-[10px]"
                  >
                    <span className="text-white/55">{row.name}</span>
                    <span className="font-medium text-white/80">{row.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Module marquee */}
        <div className="border-t border-white/[0.06] bg-[#0a0e0c] py-2">
          <div className="erp-module-marquee flex w-max gap-2 px-3">
            {[...ep.moduleChips, ...ep.moduleChips].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="shrink-0 rounded-md border border-[#78d655]/15 bg-[#78d655]/5 px-2 py-0.5 text-[8px] font-medium text-[#78d655]/90 sm:text-[9px]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
