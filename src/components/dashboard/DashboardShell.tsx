"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu } from "lucide-react";
import { DashboardLogo, DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardAuthGate } from "@/components/dashboard/DashboardAuthGate";
import { DashboardProfileMenu } from "@/components/dashboard/DashboardProfileMenu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname === "/dashboard/login") return <>{children}</>;

  return (
    <DashboardAuthGate>
      <div data-somsuite-dashboard className="flex min-h-screen bg-background text-foreground">
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 lg:block">
          <DashboardSidebar />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-[4.5rem] shrink-0 items-center gap-3 border-b border-border bg-white px-4 sm:px-6 md:px-8">
            <div className="flex items-center gap-2 lg:hidden">
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Open menu">
                    <Menu />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  aria-describedby={undefined}
                  className="w-64 border-0 p-0 [&>button]:top-6 [&>button]:text-white"
                >
                  <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
                  <DashboardSidebar onNavigate={() => setMenuOpen(false)} />
                </SheetContent>
              </Sheet>
              <DashboardLogo className="h-9 max-w-[140px]" />
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <Button asChild variant="outline" size="sm">
                <a href="/" target="_blank" rel="noreferrer">
                  <ExternalLink />
                  <span className="max-sm:sr-only">View website</span>
                </a>
              </Button>
              <DashboardProfileMenu />
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
        </div>
      </div>
    </DashboardAuthGate>
  );
}
