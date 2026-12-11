"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  CircleDollarSign,
  FileText,
  Globe,
  LayoutDashboard,
  Layers3,
  ListTodo,
  LogOut,
  ScrollText,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { usePageContent } from "@/components/SiteContentProvider";
import footerContent from "@/content/pages/footer";
import headerContent from "@/content/pages/header";
import { clearCmsSession } from "@/lib/cms-api";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string; icon: LucideIcon };

const NAV: { label?: string; items: NavItem[] }[] = [
  { items: [{ href: "/dashboard", label: "Overview", icon: LayoutDashboard }] },
  {
    label: "Website",
    items: [
      { href: "/dashboard/content", label: "Website content", icon: Globe },
      { href: "/dashboard/projects", label: "Projects", icon: Layers3 },
      { href: "/dashboard/categories", label: "Categories", icon: Tags },
    ],
  },
  {
    label: "Clients",
    items: [
      { href: "/dashboard/requests", label: "Requests", icon: ListTodo },
      { href: "/dashboard/customers", label: "Customers", icon: Building2 },
      { href: "/dashboard/services", label: "Services", icon: Briefcase },
      { href: "/dashboard/quotations", label: "Quotations", icon: FileText },
      { href: "/dashboard/digital-contracts", label: "Contracts", icon: ScrollText },
    ],
  },
  {
    label: "Team",
    items: [
      { href: "/dashboard/employees", label: "Employees", icon: Users },
      { href: "/dashboard/salaries", label: "Salaries", icon: CircleDollarSign },
    ],
  },
];

/**
 * The website's own logos, so changing them in Website content changes them here:
 * the footer logo on the dark sidebar, the header logo on white.
 */
export function DashboardLogo({ className, onDark }: { className?: string; onDark?: boolean }) {
  const c = usePageContent("header", headerContent);
  const footer = usePageContent("footer", footerContent);
  return (
    <Link
      href="/dashboard"
      aria-label="Dashboard overview"
      className="inline-flex rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <BrandLogo
        variant={onDark ? "onDark" : "auto"}
        lightSrc={c.logoImage}
        darkSrc={onDark ? footer.brand.logoImage : c.logoDarkImage}
        alt={c.logoAlt}
        className={cn("h-11 w-auto max-w-[190px] object-contain object-left", className)}
        priority
      />
    </Link>
  );
}

/** Footer logo and navigation on the brand's dark green. Used as a column and as the mobile drawer. */
export function DashboardSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname() ?? "";
  const router = useRouter();

  const signOut = () => {
    clearCmsSession();
    router.push("/dashboard/login");
  };

  return (
    <div className="flex h-full flex-col bg-[#25362c] text-white">
      <div className="flex h-[4.5rem] shrink-0 items-center border-b border-white/10 px-5">
        <DashboardLogo onDark />
      </div>

      <nav aria-label="Dashboard" className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {NAV.map((group, i) => (
          <div key={group.label ?? i} className="space-y-0.5">
            {group.label && (
              <p className="px-3 pb-1.5 text-xs font-medium text-white/60">{group.label}</p>
            )}
            {group.items.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-[#78d655]",
                    active ? "bg-[#78d655] text-[#18251d]" : "text-white/80 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={active ? 2.25 : 1.9} />
                  {label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={signOut}
          className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-white/80 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#78d655]"
        >
          <LogOut className="h-[18px] w-[18px]" strokeWidth={1.9} />
          Sign out
        </button>
      </div>
    </div>
  );
}
