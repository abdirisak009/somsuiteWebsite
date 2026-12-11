"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/utils";

const heroFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hero",
});
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { HomeErpDashboardPreview } from "@/components/home/HomeErpDashboardPreview";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeProjects } from "@/components/home/HomeProjects";
import type { Project } from "@/lib/cms-api";
import { usePageContent } from "@/components/SiteContentProvider";
import homeContent from "@/content/pages/home";

import {
  ArrowRight,
  Network,
  Cloud,
  Shield,
  Wrench,
  Database,
  Calculator,
  Users,
  BarChart3,
  ShoppingCart,
  FileText,
  Handshake,
  Factory,
  Package,
  Wallet,
  Clock,
  CreditCard,
  Receipt,
  UserCog,
} from "lucide-react";

const erpModuleIcons = [
  ShoppingCart,
  FileText,
  Handshake,
  Factory,
  Package,
  Wallet,
  BarChart3,
  Clock,
  Calculator,
  CreditCard,
  Receipt,
  Database,
  Users,
  UserCog,
];

const erpModuleColors = [
  "from-blue-500 to-blue-600",
  "from-purple-500 to-purple-600",
  "from-green-500 to-green-600",
  "from-orange-500 to-orange-600",
  "from-cyan-500 to-cyan-600",
  "from-indigo-500 to-indigo-600",
  "from-pink-500 to-pink-600",
  "from-yellow-500 to-yellow-600",
  "from-red-500 to-red-600",
  "from-teal-500 to-teal-600",
  "from-violet-500 to-violet-600",
  "from-emerald-500 to-emerald-600",
  "from-sky-500 to-sky-600",
  "from-rose-500 to-rose-600",
];



const serviceIcons = [Network, Cloud, Wrench, Shield];

const accentSpanClass =
  "hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent";

/** Heading with an inline highlighted span: `start <highlight> end`. */
function SplitHeading({ start, highlight, end }: { start: string; highlight: string; end: string }) {
  return (
    <>
      {start}
      {start ? " " : null}
      <span className={accentSpanClass}>{highlight}</span>
      {end ? " " : null}
      {end}
    </>
  );
}

export function HomeLanding({ portfolio, totalProjects }: { portfolio: Project[]; totalProjects: number }) {
  const [erpDialogOpen, setErpDialogOpen] = useState(false);
  const c = usePageContent("home", homeContent);
  const { hero, about, process, trust, services, erp, projects, cta, erpModulesDialog } = c;


  return (
    <div className="somsuite-page-bg overflow-hidden text-on-surface">
      <HomeHero hero={hero} onViewModules={() => setErpDialogOpen(true)} />

      <HomeProjects content={projects} projects={portfolio} total={totalProjects} />

      <HomeAbout about={about} hub={c.hubDiagram} />

      <HomeProcess process={process} />

      {/* ——— Trust metrics ——— */}
      <section className={cn("home-trust-section relative border-y border-[#78d655]/10 py-section-gap", heroFont.variable)}>
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_50%_50%,rgba(120,214,85,0.06),transparent_70%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-container-max px-margin-mobile text-center">
          <p className="hero-eyebrow mb-3">{trust.eyebrow}</p>
          <h2 className="hero-headline mx-auto max-w-xl text-3xl sm:text-4xl">
            <SplitHeading start={trust.titleStart} highlight={trust.titleHighlight} end={trust.titleEnd} />
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#78d655]/15 bg-[#78d655]/10 p-px sm:grid-cols-3">
            {trust.stats.map((stat, i) => (
              <div
                key={`${i}-${stat.label}`}
                className="flex flex-col items-center bg-[#1a2820]/90 light:bg-background-secondary px-6 py-8 backdrop-blur-md sm:py-10"
              >
                <p className="text-4xl font-bold tabular-nums tracking-tight text-[#78d655] light:text-[#4e9e2f] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70 light:text-foreground sm:text-[11px]">
                  {stat.label}
                </p>
                <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-white/40 light:text-foreground-muted">{stat.hintText}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Services ——— */}
      <section className={cn("home-services-section relative py-section-gap", heroFont.variable)}>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#1f2e26_0%,#25362c_40%,#25362c_100%)] light:bg-none"
          aria-hidden
        />
        <div className="relative mx-auto max-w-container-max px-margin-mobile">
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
            <p className="hero-eyebrow mb-3">{services.eyebrow}</p>
            <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
              <SplitHeading start={services.titleStart} highlight={services.titleHighlight} end={services.titleEnd} />
            </h2>
            <p className="hero-lead mx-auto mt-4 max-w-lg">
              {services.subtitle}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {services.items.map((s, i) => {
              const Icon = serviceIcons[i % serviceIcons.length]!;
              return (
              <Link
                key={`${i}-${s.title}`}
                href={s.href}
                className="home-service-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#1e2d24]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#78d655]/35 hover:shadow-[0_16px_48px_rgba(0,0,0,0.3),0_0_24px_rgba(120,214,85,0.12)] light:border-border light:bg-card light:hover:shadow-[0_16px_48px_rgba(15,23,42,0.1),0_0_24px_rgba(120,214,85,0.12)] sm:p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#78d655]/25 bg-[#78d655]/10 text-[#78d655] light:text-[#4e9e2f] transition-all duration-300 group-hover:scale-105 group-hover:border-[#78d655]/45 group-hover:bg-[#78d655]/18 group-hover:shadow-[0_0_20px_rgba(120,214,85,0.2)]">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight text-white light:text-foreground sm:text-lg">
                  {s.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-white/55 light:text-foreground-muted">{s.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#78d655] light:text-[#4e9e2f] transition-colors group-hover:text-[#a8ef85] light:group-hover:text-[#3f8a24]">
                  {services.cardLinkLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Button
              variant="outline"
              asChild
              className="h-11 rounded-full border-white/15 bg-white/[0.03] light:border-border light:bg-transparent px-8 text-sm text-white light:text-foreground hover:border-[#78d655]/45 hover:bg-[#78d655]/10"
            >
              <Link href={services.viewAllHref}>
                {services.viewAllLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ——— AsuiteERP platform ——— */}
      <section className={cn("home-erp-section relative py-section-gap", heroFont.variable)}>
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_30%_50%,rgba(120,214,85,0.08),transparent_70%)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-container-max grid-cols-1 items-center gap-12 px-margin-mobile lg:grid-cols-2 lg:gap-16">
          <HomeErpDashboardPreview />

          <div className="space-y-6 text-center lg:text-left">
            <p className="hero-eyebrow">{erp.eyebrow}</p>
            <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
              <SplitHeading start={erp.titleStart} highlight={erp.titleHighlight} end={erp.titleEnd} />
            </h2>
            <p className="hero-lead mx-auto max-w-lg text-left lg:mx-0">
              {erp.subtitle}
            </p>

            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {erpModulesDialog.modules.slice(0, erp.previewModuleCount).map((m, i) => (
                <li
                  key={`${i}-${m.title}`}
                  className="rounded-full border border-[#78d655]/15 bg-[#78d655]/5 px-2.5 py-1 text-[10px] font-medium text-[#a8ef85]/90 light:text-[#4e9e2f]"
                >
                  {m.title}
                </li>
              ))}
              {erp.moreModulesLabel ? (
                <li className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium text-white/45 light:border-border light:text-foreground-muted">
                  {erp.moreModulesLabel}
                </li>
              ) : null}
            </ul>

            <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
              <Button
                className="h-11 rounded-full border-0 bg-[#78d655] px-7 text-sm font-semibold text-[#25362c] shadow-[0_0_28px_rgba(120,214,85,0.4)] hover:bg-[#65c247]"
                onClick={() => setErpDialogOpen(true)}
              >
                {erp.exploreModulesLabel}
              </Button>
              <Button
                variant="outline"
                asChild
                className="h-11 rounded-full border-white/15 bg-white/[0.03] light:border-border light:bg-transparent px-7 text-sm text-white light:text-foreground hover:border-[#78d655]/45 hover:bg-[#78d655]/10"
              >
                <Link href={erp.productLinkHref}>{erp.productLinkLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>


      {/* ——— CTA Banner ——— */}
      <section className={cn("home-cta-section relative py-14 sm:py-16 lg:py-20", heroFont.variable)}>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#78d655]/40 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(320px,60vw)] w-[min(480px,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#78d655]/[0.06] blur-3xl"
          aria-hidden
        />

        <div className="relative z-10 mx-auto max-w-3xl px-margin-mobile">
          <div className="home-cta-panel rounded-2xl px-6 py-10 text-center sm:px-10 sm:py-12">
            <p className="hero-eyebrow mb-3">{cta.eyebrow}</p>
            <h2 className="hero-headline text-3xl text-white light:text-foreground sm:text-4xl md:text-[2.65rem]">
              <SplitHeading start={cta.titleStart} highlight={cta.titleHighlight} end={cta.titleEnd} />
            </h2>
            <p className="hero-lead mx-auto mt-4 max-w-xl">
              {cta.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                asChild
                className="h-12 rounded-full border-0 bg-[#78d655] px-8 text-sm font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.25)] hover:bg-[#65c247]"
              >
                <Link href={cta.primaryCtaHref}>
                  {cta.primaryCtaLabel}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 rounded-full border-white/15 bg-transparent px-8 text-sm font-medium text-white hover:border-[#78d655]/40 hover:bg-[#78d655]/10 light:border-border light:text-foreground"
              >
                <Link href={cta.secondaryCtaHref}>{cta.secondaryCtaLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ERP Dialog */}
      <Dialog open={erpDialogOpen} onOpenChange={setErpDialogOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-[#78d655]/30 bg-[#25362c] text-on-surface light:border-border light:bg-card">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white light:text-foreground">{erpModulesDialog.title}</DialogTitle>
            <DialogDescription className="text-on-surface-variant">
              {erpModulesDialog.description}
            </DialogDescription>
          </DialogHeader>
          <Tabs defaultValue="modules" className="mt-4">
            <TabsList className="bg-[#25362c] light:bg-secondary">
              <TabsTrigger value="modules">{erpModulesDialog.tabLabel}</TabsTrigger>
            </TabsList>
            <TabsContent value="modules" className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {erpModulesDialog.modules.map((m, i) => {
                  const ModuleIcon = erpModuleIcons[i % erpModuleIcons.length]!;
                  return (
                  <div
                    key={`${i}-${m.title}`}
                    className="flex gap-4 rounded-xl border border-[#78d655]/20 bg-[#25362c] p-4 light:border-border light:bg-background-secondary"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${erpModuleColors[i % erpModuleColors.length]} text-white`}
                    >
                      <ModuleIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white light:text-foreground">{m.title}</h4>
                      <p className="text-sm text-on-surface-variant">{m.description}</p>
                    </div>
                  </div>
                  );
                })}
              </div>
              <div className="mt-8 text-center">
                <Button asChild className="rounded-full bg-[#78d655]">
                  <Link href={erpModulesDialog.learnMoreHref}>{erpModulesDialog.learnMoreLabel}</Link>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
}
