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

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "sales", label: "Sales & POS", icon: CreditCard },
  { id: "inventory", label: "Inventory", icon: Database },
  { id: "finance", label: "Finance", icon: Wallet },
  { id: "crm", label: "CRM & Sales", icon: Handshake },
  { id: "mfg", label: "Manufacturing", icon: Factory },
  { id: "reports", label: "Reports", icon: BarChart3 },
] as const;

const moduleChips = [
  "Purchasing",
  "Web Portal",
  "CRM & Sales",
  "Manufacturing",
  "Distribution",
  "Finance",
  "Dashboards",
  "Projects",
  "Accounting",
  "POS",
  "Billing",
  "Inventory",
  "CRM",
  "HRM",
];

const views: Record<
  string,
  {
    context: string;
    kpis: { label: string; value: string; delta: string; up: boolean }[];
    bars: number[];
    rows: { sku: string; qty: string }[];
  }
> = {
  dashboard: {
    context: "Operations overview",
    kpis: [
      { label: "Today's sales", value: "$24,680", delta: "+12.4%", up: true },
      { label: "Stock on hand", value: "18,420", delta: "98% accuracy", up: true },
      { label: "Open orders", value: "142", delta: "8 due today", up: false },
    ],
    bars: [42, 58, 48, 72, 65, 88, 76, 92, 84, 95, 78, 100],
    rows: [
      { sku: "#100 Trays", qty: "712 case" },
      { sku: "BBQ Sauce", qty: "3,508 case" },
      { sku: "1 Oz Cups", qty: "3,006 case" },
    ],
  },
  sales: {
    context: "Sales & POS",
    kpis: [
      { label: "POS revenue", value: "$8,240", delta: "+6.2%", up: true },
      { label: "Transactions", value: "386", delta: "vs yesterday", up: true },
      { label: "Returns", value: "12", delta: "-3", up: true },
    ],
    bars: [35, 52, 61, 55, 70, 68, 82, 74, 90, 86, 94, 98],
    rows: [
      { sku: "Lane 1 · Card", qty: "$4.1k" },
      { sku: "Lane 2 · Cash", qty: "$2.8k" },
      { sku: "Online orders", qty: "94" },
    ],
  },
  inventory: {
    context: "Inventory control",
    kpis: [
      { label: "SKUs active", value: "2,840", delta: "+24 new", up: true },
      { label: "Low stock", value: "18", delta: "reorder now", up: false },
      { label: "Transfers", value: "56", delta: "in transit", up: true },
    ],
    bars: [50, 45, 62, 58, 71, 69, 75, 80, 77, 85, 82, 88],
    rows: [
      { sku: "Warehouse A", qty: "12.4k units" },
      { sku: "Warehouse B", qty: "5.9k units" },
      { sku: "Lot #8842", qty: "exp 14d" },
    ],
  },
  finance: {
    context: "Finance & GL",
    kpis: [
      { label: "Cash position", value: "$1.2M", delta: "+4.1%", up: true },
      { label: "AP due", value: "$84k", delta: "7 vendors", up: false },
      { label: "AR collected", value: "$210k", delta: "this week", up: true },
    ],
    bars: [38, 44, 52, 60, 58, 66, 72, 70, 78, 85, 90, 96],
    rows: [
      { sku: "GL · Revenue", qty: "posted" },
      { sku: "Budget Q2", qty: "on track" },
      { sku: "Tax prep", qty: "scheduled" },
    ],
  },
  crm: {
    context: "CRM pipeline",
    kpis: [
      { label: "Open deals", value: "47", delta: "$1.8M", up: true },
      { label: "Win rate", value: "34%", delta: "+2 pts", up: true },
      { label: "Follow-ups", value: "23", delta: "due today", up: false },
    ],
    bars: [30, 40, 55, 50, 68, 72, 65, 88, 82, 91, 87, 93],
    rows: [
      { sku: "Acme Corp", qty: "proposal" },
      { sku: "Northline", qty: "negotiation" },
      { sku: "Summit LLC", qty: "qualified" },
    ],
  },
  mfg: {
    context: "Manufacturing",
    kpis: [
      { label: "Work orders", value: "28", delta: "6 active", up: true },
      { label: "Yield", value: "96.2%", delta: "+0.4%", up: true },
      { label: "Downtime", value: "1.2h", delta: "today", up: true },
    ],
    bars: [45, 48, 52, 58, 62, 70, 74, 76, 80, 86, 88, 92],
    rows: [
      { sku: "WO-1042", qty: "in progress" },
      { sku: "BOM · Assembly", qty: "verified" },
      { sku: "QC batch", qty: "passed" },
    ],
  },
  reports: {
    context: "Analytics & BI",
    kpis: [
      { label: "Dashboards", value: "12", delta: "live", up: true },
      { label: "Exports", value: "84", delta: "this month", up: true },
      { label: "Alerts", value: "3", delta: "configured", up: false },
    ],
    bars: [55, 60, 58, 75, 78, 82, 88, 85, 92, 96, 94, 100],
    rows: [
      { sku: "Sales velocity", qty: "12 wk" },
      { sku: "Margin report", qty: "ready" },
      { sku: "Exec summary", qty: "scheduled" },
    ],
  },
};

export function HomeErpDashboardPreview() {
  const [activeId, setActiveId] = useState<string>("dashboard");

  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    let i = 0;
    const tick = () => {
      i = (i + 1) % ids.length;
      setActiveId(ids[i]!);
    };
    const t = setInterval(tick, 3200);
    return () => clearInterval(t);
  }, []);

  const view = views[activeId] ?? views.dashboard;

  return (
    <div className="erp-preview-root relative mx-auto w-full max-w-[520px]">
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
                AsuiteERP
              </span>
            </div>
            <nav className="flex flex-1 flex-col gap-0.5" aria-label="ERP modules">
              {navItems.map(({ id, label, icon: Icon }) => {
                const active = activeId === id;
                return (
                  <div
                    key={id}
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
                  Operations
                </p>
                <p
                  key={activeId}
                  className="erp-context-fade truncate text-sm font-semibold text-white sm:text-base"
                >
                  {view.context}
                </p>
              </div>
              <span className="erp-live-badge shrink-0 rounded-full border border-[#78d655]/40 bg-[#78d655]/10 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-[#78d655] sm:text-[9px]">
                Live sync
              </span>
            </div>

            <div
              key={`kpis-${activeId}`}
              className="erp-context-fade mb-3 grid grid-cols-3 gap-1.5 sm:gap-2"
            >
              {view.kpis.map((kpi) => (
                <div
                  key={kpi.label}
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
                  Sales velocity (12 wk)
                </span>
                <span className="text-[9px] font-semibold text-[#78d655]">+18.2% YoY</span>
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
                {view.rows.map((row) => (
                  <li
                    key={row.sku}
                    className="flex justify-between text-[9px] sm:text-[10px]"
                  >
                    <span className="text-white/55">{row.sku}</span>
                    <span className="font-medium text-white/80">{row.qty}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Module marquee */}
        <div className="border-t border-white/[0.06] bg-[#0a0e0c] py-2">
          <div className="erp-module-marquee flex w-max gap-2 px-3">
            {[...moduleChips, ...moduleChips].map((name, i) => (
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
