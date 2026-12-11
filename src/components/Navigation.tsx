"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/BrandLogo";
import { usePageContent } from "@/components/SiteContentProvider";
import headerContent, { type HeaderContent } from "@/content/pages/header";
import {
  Menu,
  X,
  Sparkles,
  Home,
  Building2,
  LayoutGrid,
  Boxes,
  Factory,
  FolderKanban,
  Newspaper,
  Mail,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
  Phone,
  Clock,
  type LucideIcon,
} from "lucide-react";

const navFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-nav",
});

type NavChild = {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

type NavLink = {
  type: "link";
  label: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
};

type NavDropdown = {
  type: "dropdown";
  label: string;
  icon: LucideIcon;
  overviewHref?: string;
  overviewLabel?: string;
  activePrefixes: string[];
  children: NavChild[];
};

type NavEntry = NavLink | NavDropdown;

const primaryLinkIcons: LucideIcon[] = [Home, Building2, LayoutGrid, Boxes];
const companyMenuIcon: LucideIcon = Building2;
const companyItemIcons: LucideIcon[] = [Factory, FolderKanban, Newspaper];
const trailingLinkIcons: LucideIcon[] = [Mail];

function buildNavEntries(c: HeaderContent): NavEntry[] {
  const toLink = (icons: LucideIcon[]) => (link: { label: string; href: string }, i: number): NavLink => ({
    type: "link",
    label: link.label,
    href: link.href,
    icon: icons[i % icons.length],
    exact: link.href === "/",
  });
  const children: NavChild[] = c.companyMenu.items.map((item, i) => ({
    label: item.label,
    href: item.href,
    description: item.description,
    icon: companyItemIcons[i % companyItemIcons.length],
  }));
  return [
    ...c.primaryLinks.map(toLink(primaryLinkIcons)),
    {
      type: "dropdown",
      label: c.companyMenu.label,
      icon: companyMenuIcon,
      activePrefixes: children.map((child) => child.href),
      children,
    },
    ...c.trailingLinks.map(toLink(trailingLinkIcons)),
  ];
}

function isLinkActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isDropdownActive(pathname: string, prefixes: string[]) {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const headerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);

  /** When the header last started unfolding at the top of the page. */
  const unfoldedAt = useRef(0);

  // A folded top bar must not take keyboard focus.
  useEffect(() => {
    topBarRef.current?.toggleAttribute("inert", scrolled);
    if (!scrolled) unfoldedAt.current = Date.now();
  }, [scrolled]);
  const pathname = usePathname();
  const c = usePageContent("header", headerContent);
  const navEntries = buildNavEntries(c);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      // How far down the page the visitor is, drawn under the floating header.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--read", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    // The page is pushed down by the full header (top bar included). While
    // scrolled the header shrinks into a floating bar; keep the offset so the
    // page does not jump, and measure again once it has settled back.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const measure = () => {
      // Only the full header counts: not while folded or still unfolding.
      if (window.scrollY > 16 || Date.now() - unfoldedAt.current < 520) return;
      document.documentElement.style.setProperty("--site-header-h", `${el.offsetHeight}px`);
    };
    const syncHeaderHeight = () => {
      clearTimeout(timer);
      timer = setTimeout(measure, 560);
    };

    measure();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(el);
    window.addEventListener("resize", syncHeaderHeight);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, []);

  const toggleMobileSection = (key: string) =>
    setMobileExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const itemClass = (active: boolean) =>
    cn(
      "font-nav group relative inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-all duration-200",
      active
        ? "text-[#a8ef85] light:text-[#4e9e2f]"
        : "text-white/65 hover:bg-white/[0.05] hover:text-white light:text-foreground-muted light:hover:bg-black/[0.04] light:hover:text-foreground"
    );

  const itemIconClass = (active: boolean) =>
    cn(
      "h-4 w-4 shrink-0 transition-colors duration-200",
      active ? "text-[#78d655]" : "text-white/45 group-hover:text-[#78d655] light:text-foreground-muted"
    );

  return (
    <nav className={cn("fixed top-0 z-[200] w-full font-nav", navFont.variable)}>
      <div ref={headerRef} className="flex flex-col overflow-visible">
        {c.topBar?.show !== false && c.topBar ? (
          // Folds away on scroll.
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none",
              scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
            )}
            ref={topBarRef}
          >
            <div className="min-h-0 overflow-hidden">
              <TopBar bar={c.topBar} />
            </div>
          </div>
        ) : null}
        {/* On scroll the header lifts off the edges into a floating rounded bar. */}
        <div
          className={cn(
            "transition-[padding] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none",
            scrolled && "px-3 pt-3 sm:px-5"
          )}
        >
        <header
          className={cn(
            "relative z-[1] mx-auto overflow-visible transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none",
            scrolled
              ? "max-w-6xl rounded-2xl border border-[#78d655]/25 bg-[#25362c]/90 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.6)] backdrop-blur-2xl light:border-[#1f2e25]/10 light:bg-white/85 light:shadow-[0_18px_48px_-18px_rgba(31,46,37,0.3)]"
              : "max-w-[100vw] rounded-none border-b border-[#78d655]/15 bg-[#25362c]/90 backdrop-blur-xl light:border-border light:bg-background"
          )}
        >
          <span
            ref={progressRef}
            className={cn(
              "pointer-events-none absolute inset-x-5 bottom-0 h-[2px] origin-left scale-x-[var(--read,0)] rounded-full bg-[#78d655] transition-opacity duration-500",
              scrolled ? "opacity-100" : "opacity-0"
            )}
            aria-hidden
          />
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-visible px-4 sm:px-6 lg:gap-6 lg:px-8">
            <div
              className={cn(
                "flex w-full items-center justify-between gap-3 overflow-visible transition-[height] duration-500 lg:gap-6",
                scrolled ? "h-14 lg:h-[3.75rem]" : "h-16 lg:h-[4.5rem]"
              )}
            >
              {/* Logo */}
              <Link
                href={c.logoLinkHref || "/"}
                aria-label={c.logoLinkLabel}
                className="group flex shrink-0 items-center rounded-lg p-0.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78d655]/40"
              >
                <BrandLogo
                  lightSrc={c.logoImage}
                  darkSrc={c.logoDarkImage}
                  alt={c.logoAlt}
                  width={200}
                  height={64}
                  className={cn(
                    "w-auto object-contain object-left transition-all duration-300",
                    scrolled ? "h-9 max-w-[min(180px,42vw)]" : "h-11 max-w-[min(200px,44vw)] lg:h-12"
                  )}
                  priority
                />
              </Link>

              {/* Desktop links */}
              <div className="hidden items-center gap-0.5 lg:flex">
                {navEntries.map((entry) => {
                  if (entry.type === "link") {
                    const active = isLinkActive(pathname, entry.href, entry.exact);
                    return (
                      <Link key={entry.label} href={entry.href} className={itemClass(active)}>
                        <entry.icon className={itemIconClass(active)} strokeWidth={2} aria-hidden />
                        <span>{entry.label}</span>
                        <span
                          className={cn(
                            "absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[#78d655] transition-all duration-300",
                            active ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                          )}
                          aria-hidden
                        />
                      </Link>
                    );
                  }

                  const active = isDropdownActive(pathname, entry.activePrefixes);
                  const TriggerInner = (
                    <>
                      <entry.icon className={itemIconClass(active)} strokeWidth={2} aria-hidden />
                      <span>{entry.label}</span>
                      <ChevronDown
                        className="h-3 w-3 opacity-50 transition-transform duration-200 group-hover/dd:rotate-180"
                        aria-hidden
                      />
                      <span
                        className={cn(
                          "absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[#78d655] transition-all duration-300",
                          active ? "opacity-100" : "opacity-0 group-hover/dd:opacity-60"
                        )}
                        aria-hidden
                      />
                    </>
                  );
                  return (
                    <div key={entry.label} className="group/dd relative">
                      {entry.overviewHref ? (
                        <Link href={entry.overviewHref} className={itemClass(active)}>
                          {TriggerInner}
                        </Link>
                      ) : (
                        <button type="button" className={itemClass(active)}>
                          {TriggerInner}
                        </button>
                      )}

                      {/* Dropdown panel */}
                      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100 focus-within:visible focus-within:opacity-100">
                        <div className="w-[320px] overflow-hidden rounded-2xl border border-[#78d655]/20 bg-[#25362c] shadow-[0_24px_60px_rgba(0,0,0,0.5)] light:border-border light:bg-card light:shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
                          <div className="border-b border-[#78d655]/15 bg-[#78d655]/[0.06] px-4 py-2.5">
                            <p className="font-nav text-[11px] font-bold uppercase tracking-[0.14em] text-[#78d655]">
                              {entry.label}
                            </p>
                          </div>
                          <ul className="p-2">
                            {entry.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="group/c flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-[#78d655]/10"
                                >
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20 transition-colors group-hover/c:bg-[#78d655]/20">
                                    <child.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-[13.5px] font-semibold text-white/90 light:text-foreground">
                                      {child.label}
                                    </span>
                                    <span className="block text-[11.5px] text-white/45 light:text-foreground-muted">{child.description}</span>
                                  </span>
                                  <ChevronRight className="h-4 w-4 shrink-0 text-white/25 light:text-foreground-muted transition-all group-hover/c:translate-x-0.5 group-hover/c:text-[#78d655]" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                          {entry.overviewHref ? (
                            <div className="border-t border-[#78d655]/15 p-2 light:border-border">
                              <Link
                                href={entry.overviewHref}
                                className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[12.5px] font-semibold text-[#a8ef85] light:text-[#4e9e2f] transition-colors hover:bg-[#78d655]/10"
                              >
                                {entry.overviewLabel}
                                <ArrowUpRight className="h-4 w-4 opacity-70" />
                              </Link>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop actions */}
              <div className="hidden shrink-0 items-center gap-2 lg:flex">
                <Button
                  asChild
                  size="sm"
                  className="font-nav h-9 rounded-full bg-[#78d655] px-4 text-[13px] font-semibold tracking-[-0.02em] text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.45)] hover:bg-[#65c247]"
                >
                  <Link href={c.ctaButton.href} className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    {c.ctaButton.label}
                  </Link>
                </Button>
                <ThemeToggle />
              </div>

              {/* Mobile actions */}
              <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(!isOpen)}
                  className="h-9 w-9 text-white/80 hover:bg-white/[0.06] hover:text-[#a8ef85] light:text-foreground-muted light:hover:bg-black/[0.04] light:hover:text-[#4e9e2f]"
                  aria-expanded={isOpen}
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                  {isOpen ? <X size={22} /> : <Menu size={22} />}
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          {isOpen && (
            <div className="border-t border-white/[0.06] px-4 pb-4 pt-2 lg:hidden light:border-border">
              <div className="space-y-0.5 rounded-2xl border border-[#78d655]/20 bg-white/[0.03] p-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl light:border-border light:bg-card light:shadow-[0_16px_40px_rgba(15,23,42,0.1)]">
                {navEntries.map((entry) => {
                  if (entry.type === "link") {
                    const active = isLinkActive(pathname, entry.href, entry.exact);
                    return (
                      <Link
                        key={entry.label}
                        href={entry.href}
                        className={cn(
                          "font-nav flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold tracking-[-0.01em] transition-colors",
                          active
                            ? "bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f]"
                            : "text-white/75 hover:bg-white/[0.05] hover:text-white light:text-foreground-muted light:hover:bg-black/[0.04] light:hover:text-foreground"
                        )}
                        onClick={() => setIsOpen(false)}
                      >
                        <entry.icon
                          className={cn("h-[18px] w-[18px] shrink-0", active ? "text-[#78d655]" : "text-white/45 light:text-foreground-muted")}
                          strokeWidth={2}
                          aria-hidden
                        />
                        {entry.label}
                      </Link>
                    );
                  }

                  const expanded = mobileExpanded[entry.label] ?? false;
                  const active = isDropdownActive(pathname, entry.activePrefixes);
                  return (
                    <div key={entry.label}>
                      <div
                        className={cn(
                          "flex items-center rounded-xl pr-1 transition-colors",
                          active
                            ? "text-[#a8ef85] light:text-[#4e9e2f]"
                            : "text-white/75 hover:bg-white/[0.05] light:text-foreground-muted light:hover:bg-black/[0.04]"
                        )}
                      >
                        {entry.overviewHref ? (
                          <Link
                            href={entry.overviewHref}
                            onClick={() => setIsOpen(false)}
                            className="font-nav flex flex-1 items-center gap-3 px-3 py-3 text-[15px] font-semibold tracking-[-0.01em]"
                          >
                            <entry.icon
                              className={cn("h-[18px] w-[18px] shrink-0", active ? "text-[#78d655]" : "text-white/45 light:text-foreground-muted")}
                              strokeWidth={2}
                              aria-hidden
                            />
                            {entry.label}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleMobileSection(entry.label)}
                            className="font-nav flex flex-1 items-center gap-3 px-3 py-3 text-left text-[15px] font-semibold tracking-[-0.01em]"
                          >
                            <entry.icon
                              className={cn("h-[18px] w-[18px] shrink-0", active ? "text-[#78d655]" : "text-white/45 light:text-foreground-muted")}
                              strokeWidth={2}
                              aria-hidden
                            />
                            {entry.label}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleMobileSection(entry.label)}
                          className="rounded-lg p-2 text-white/60 hover:text-white light:text-foreground-muted light:hover:text-foreground"
                          aria-label={`Toggle ${entry.label} menu`}
                          aria-expanded={expanded}
                        >
                          <ChevronDown
                            className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
                            aria-hidden
                          />
                        </button>
                      </div>
                      {expanded && (
                        <div className="mb-1 mt-0.5 space-y-0.5 pl-4">
                          {entry.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "font-nav flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors",
                                pathname === child.href
                                  ? "bg-[#78d655]/15 text-[#a8ef85] light:text-[#4e9e2f]"
                                  : "text-white/65 hover:bg-[#78d655]/10 hover:text-white light:text-foreground-muted light:hover:text-foreground"
                              )}
                              onClick={() => {
                                setIsOpen(false);
                                setMobileExpanded({});
                              }}
                            >
                              <child.icon className="h-4 w-4 shrink-0 text-[#78d655]" strokeWidth={1.75} />
                              {child.label}
                            </Link>
                          ))}
                          {entry.overviewHref ? (
                            <Link
                              href={entry.overviewHref}
                              className="font-nav mt-0.5 flex items-center gap-2 rounded-lg px-3 py-2 text-[12.5px] font-semibold text-[#a8ef85] light:text-[#4e9e2f]"
                              onClick={() => setIsOpen(false)}
                            >
                              {entry.overviewLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          ) : null}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Button
                  asChild
                  className="font-nav mt-2 w-full rounded-xl bg-[#78d655] text-[14px] font-semibold text-[#25362c] hover:bg-[#65c247]"
                >
                  <Link href={c.ctaButton.href} onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center gap-1.5">
                    <Sparkles className="h-4 w-4" />
                    {c.ctaButton.label}
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </header>
        </div>
      </div>
    </nav>
  );
};

/** Light green bar above the menu: a short message and how to reach us. */
function TopBar({ bar }: { bar: HeaderContent["topBar"] }) {
  const linkClass =
    "inline-flex items-center gap-1.5 rounded transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f2e25]/50";
  return (
    <div className="relative z-[2] bg-[#78d655] text-[#1f2e25]">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-[13px] font-medium sm:px-6 lg:px-8">
        <p className="flex min-w-0 items-center gap-3">
          {bar.message ? <span className="hidden truncate md:inline">{bar.message}</span> : null}
          {bar.linkLabel ? (
            <Link href={bar.linkHref || "/contact"} className={cn(linkClass, "shrink-0 font-bold")}>
              {bar.linkLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          ) : null}
        </p>
        <div className="flex shrink-0 items-center gap-5">
          {bar.hours ? (
            <span className="hidden items-center gap-1.5 xl:inline-flex">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {bar.hours}
            </span>
          ) : null}
          {bar.email ? (
            <a href={`mailto:${bar.email}`} className={cn(linkClass, "hidden lg:inline-flex")}>
              <Mail className="h-3.5 w-3.5" aria-hidden />
              {bar.email}
            </a>
          ) : null}
          {bar.phone ? (
            <a href={bar.phoneHref || `tel:${bar.phone.replace(/[^+\d]/g, "")}`} className={linkClass}>
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {bar.phone}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default Navigation;
