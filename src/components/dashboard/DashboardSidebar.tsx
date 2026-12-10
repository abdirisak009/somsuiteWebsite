"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Globe,
  ArrowLeft,
  Briefcase,
  Building2,
  CircleDollarSign,
  FileText,
  LayoutDashboard,
  Layers3,
  ListTodo,
  LogOut,
  ScrollText,
  Sparkles,
  Tags,
  Users,
} from "lucide-react";
import { clearCmsSession, getCmsUser } from "@/lib/cms-api";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/content", label: "Website content", icon: Globe },
  { href: "/dashboard/categories", label: "Categories", icon: Tags },
  { href: "/dashboard/projects", label: "Projects", icon: Layers3 },
  { href: "/dashboard/services", label: "Services", icon: Briefcase },
  { href: "/dashboard/requests", label: "Requests", icon: ListTodo },
  { href: "/dashboard/customers", label: "Customers", icon: Building2 },
  { href: "/dashboard/employees", label: "Employees", icon: Users },
  { href: "/dashboard/digital-contracts", label: "Contracts", icon: ScrollText },
  { href: "/dashboard/salaries", label: "Salaries", icon: CircleDollarSign },
  { href: "/dashboard/quotations", label: "Quotations", icon: FileText },
] as const;

function sessionInitials(u: { name: string; email: string }): string {
  const parts = u.name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  if (u.name.length >= 2) return u.name.slice(0, 2).toUpperCase();
  if (u.email.length >= 2) return u.email.slice(0, 2).toUpperCase();
  return "U";
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const cmsUser = getCmsUser();

  const handleLogout = () => {
    clearCmsSession();
    router.push("/dashboard/login");
  };

  return (
    <aside className="relative flex w-[280px] shrink-0 flex-col overflow-hidden border-r border-[#78d655]/12 bg-[#1f2c25] text-white">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -left-24 top-[12%] h-72 w-72 rounded-full bg-[#78d655]/[0.10] blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#78d655]/50 to-transparent"
        aria-hidden
      />

      <div className="relative flex min-h-0 flex-1 flex-col">
        {/* Brand (no logo image — text wordmark) */}
        <div className="shrink-0 px-5 pb-4 pt-6">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="group flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#78d655] to-[#65c247] text-[#1f2c25] shadow-[0_6px_20px_-6px_rgba(120,214,85,0.6)]">
                <Sparkles className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-bold tracking-tight text-white">
                  Somsuite
                </span>
                <span className="block truncate text-[11px] font-medium text-white/45">
                  Technology Solutions
                </span>
              </span>
            </Link>
            <span className="shrink-0 rounded-lg border border-[#78d655]/40 bg-[#78d655]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a8ef85]">
              CMS
            </span>
          </div>
        </div>

        <div className="mx-5 mb-3 h-px bg-gradient-to-r from-transparent via-[#78d655]/20 to-transparent" />

        <p className="shrink-0 px-6 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
          Navigation
        </p>

        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 pb-2">
          {nav.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href ||
              (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl py-2.5 pl-3.5 pr-3",
                  "text-[13px] font-medium tracking-wide transition-all duration-300 ease-out",
                  "outline-none focus-visible:ring-2 focus-visible:ring-[#78d655]/45",
                  active
                    ? "bg-[#78d655]/12 text-[#a8ef85] shadow-[inset_0_0_0_1px_rgba(120,214,85,0.22)]"
                    : "text-white/65 hover:translate-x-0.5 hover:bg-white/[0.05] hover:text-white"
                )}
              >
                {active && (
                  <span
                    className="absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-[#78d655] shadow-[0_0_14px_rgba(120,214,85,0.9)]"
                    aria-hidden
                  />
                )}
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-300",
                    active
                      ? "border-[#78d655]/35 bg-[#78d655]/14 text-[#a8ef85]"
                      : "border-white/[0.06] bg-white/[0.03] text-white/55 group-hover:border-[#78d655]/22 group-hover:bg-[#78d655]/10 group-hover:text-[#a8ef85]"
                  )}
                >
                  <Icon
                    className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.75}
                  />
                </span>
                <span className="min-w-0 flex-1 truncate">{label}</span>
                {active && (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#78d655] shadow-[0_0_8px_#78d655]"
                    aria-hidden
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="shrink-0 space-y-3 border-t border-[#78d655]/12 bg-black/15 p-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#78d655] to-[#65c247] text-xs font-bold text-[#1f2c25] shadow-[0_4px_16px_-4px_rgba(120,214,85,0.5)]">
              {cmsUser ? sessionInitials(cmsUser) : "ST"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {cmsUser?.name ?? "Somsuite CMS"}
              </p>
              <p className="truncate text-[10px] text-white/45">
                {cmsUser ? cmsUser.email : "Content workspace"}
              </p>
            </div>
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#78d655] shadow-[0_0_10px_#78d655]"
              title="Session"
              aria-hidden
            />
          </div>

          {cmsUser && (
            <Button
              variant="outline"
              size="sm"
              className="h-10 w-full justify-start gap-2 rounded-xl border-white/[0.1] bg-white/[0.03] text-white/75 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 opacity-80" strokeWidth={1.75} />
              Sign out
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            className="h-10 w-full justify-start gap-2 rounded-xl border-white/[0.1] bg-white/[0.03] text-white/75 transition-all duration-300 hover:border-[#78d655]/35 hover:bg-[#78d655]/10 hover:text-[#a8ef85]"
            asChild
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4 opacity-80" strokeWidth={1.75} />
              Back to site
            </Link>
          </Button>

          <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 [&_button]:text-white/70 [&_button:hover]:bg-white/10 [&_button:hover]:text-[#a8ef85]">
            <span className="text-[10px] font-medium uppercase tracking-wider text-white/40">
              Theme
            </span>
            <div className="scale-90">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
