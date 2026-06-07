"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardAuthGate } from "@/components/dashboard/DashboardAuthGate";
import { DashboardProfileMenu } from "@/components/dashboard/DashboardProfileMenu";

function dashboardPageTitle(pathname: string): string {
  if (pathname === "/dashboard" || pathname === "/dashboard/") return "Dashboard";
  const m = pathname.match(/\/dashboard\/([^/]+)/);
  if (!m) return "Dashboard";
  const slug = m[1];
  if (slug === "login") return "Sign in";
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLogin = pathname === "/dashboard/login";

  if (isLogin) {
    return <>{children}</>;
  }

  const pageTitle = dashboardPageTitle(pathname ?? "");

  return (
    <DashboardAuthGate>
      <div
        data-somsuite-dashboard
        className="dark flex min-h-screen bg-[#1a241e] text-white"
      >
        <DashboardSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header
            className={cn(
              "flex h-14 shrink-0 items-center justify-between gap-4 border-b px-4 sm:px-6",
              "border-[#78d655]/12 bg-[#1f2c25]/95 backdrop-blur-md"
            )}
          >
            <div className="min-w-0">
              {pageTitle !== "Dashboard" && (
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#78d655]">
                  Dashboard
                </p>
              )}
              <h1 className="truncate text-lg font-semibold tracking-tight text-white">
                {pageTitle}
              </h1>
            </div>
            <DashboardProfileMenu />
          </header>
          <main className="flex-1 overflow-auto bg-[#1a241e] p-6 text-white md:p-8">
            {children}
          </main>
        </div>
      </div>
    </DashboardAuthGate>
  );
}
