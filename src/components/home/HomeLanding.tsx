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
import { HomeHubDiagram } from "@/components/home/HomeHubDiagram";
import { HomeErpDashboardPreview } from "@/components/home/HomeErpDashboardPreview";
import { HomeProjectCard } from "@/components/home/HomeProjectCard";
import { featuredProjects } from "@/lib/featured-projects";
import {
  ArrowRight,
  Network,
  Cloud,
  Shield,
  Wrench,
  Database,
  Calculator,
  Users,
  Zap,
  MessageSquare,
  Rocket,
  Headphones,
  Layers,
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

const erpModules = [
  { icon: ShoppingCart, title: "Purchasing", description: "Procurement, vendors, and purchase orders.", color: "from-blue-500 to-blue-600" },
  { icon: FileText, title: "Customer Web Portal", description: "Self-service orders, invoices, and tracking.", color: "from-purple-500 to-purple-600" },
  { icon: Handshake, title: "CRM & Sales", description: "Pipeline, leads, and opportunity management.", color: "from-green-500 to-green-600" },
  { icon: Factory, title: "Manufacturing", description: "BOMs, work orders, and production scheduling.", color: "from-orange-500 to-orange-600" },
  { icon: Package, title: "Distribution", description: "Warehouse, shipping, and route optimization.", color: "from-cyan-500 to-cyan-600" },
  { icon: Wallet, title: "Finance", description: "GL, budgeting, and financial reporting.", color: "from-indigo-500 to-indigo-600" },
  { icon: BarChart3, title: "Dashboards", description: "Real-time BI and customizable analytics.", color: "from-pink-500 to-pink-600" },
  { icon: Clock, title: "Time & Projects", description: "Time tracking and project accounting.", color: "from-yellow-500 to-yellow-600" },
  { icon: Calculator, title: "Accounting", description: "Chart of accounts and financial statements.", color: "from-red-500 to-red-600" },
  { icon: CreditCard, title: "POS", description: "Point of sale with inventory integration.", color: "from-teal-500 to-teal-600" },
  { icon: Receipt, title: "Billing", description: "Recurring billing and collections.", color: "from-violet-500 to-violet-600" },
  { icon: Database, title: "Inventory", description: "Multi-location and lot control.", color: "from-emerald-500 to-emerald-600" },
  { icon: Users, title: "CRM", description: "Contacts, activities, and email integration.", color: "from-sky-500 to-sky-600" },
  { icon: UserCog, title: "HRM", description: "Payroll, attendance, and performance.", color: "from-rose-500 to-rose-600" },
];

const pillars = [
  {
    icon: Layers,
    title: "Strategy & Architecture",
    body: "Cloud, network, and security roadmaps aligned to your goals—every investment mapped to a clear outcome.",
  },
  {
    icon: Rocket,
    title: "Build & Integrate",
    body: "ERP, custom apps, and infrastructure delivered on schedule with Microsoft, Cisco, and Dell best practices.",
  },
  {
    icon: Headphones,
    title: "Managed Operations",
    body: "Monitoring, patching, and support during the hours agreed in your engagement—not a claim of round-the-clock staffed coverage.",
  },
];

const steps = [
  {
    icon: MessageSquare,
    title: "Discover your needs",
    body: "We assess infrastructure, risks, and growth plans to define the right IT strategy.",
  },
  {
    icon: Rocket,
    title: "Design & deliver",
    body: "Our team implements cloud, network, security, and software solutions with minimal disruption.",
  },
  {
    icon: Headphones,
    title: "Support & evolve",
    body: "Ongoing managed services and optimization so your technology scales with you.",
  },
];

const services = [
  { icon: Network, title: "Corporate Networking", description: "Robust infrastructure for seamless connectivity.", link: "/services/networking" },
  { icon: Cloud, title: "Cloud Computing", description: "Secure, scalable migration and optimization.", link: "/services/cloud" },
  { icon: Wrench, title: "Managed Services", description: "IT management and proactive support during agreed hours.", link: "/services/managed" },
  { icon: Shield, title: "IT Security", description: "Advanced protection and compliance.", link: "/services/security" },
];

export function HomeLanding() {
  const [erpDialogOpen, setErpDialogOpen] = useState(false);

  return (
    <div className="somsuite-page-bg overflow-hidden text-on-surface">
      {/* ——— Hero — premium typography, logo in header only ——— */}
      <section
        className={cn(
          "hero-viewport-section somsuite-hero-grid hero-center hero-pro relative",
          heroFont.variable
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#78d655]/60 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-[28%] h-[min(420px,55vw)] w-[min(640px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#78d655]/[0.09] blur-[80px]"
          aria-hidden
        />

        <div className="hero-inner mx-auto flex w-full max-w-[42rem] flex-col items-center px-margin-mobile py-14 text-center sm:py-16 lg:max-w-[44rem] lg:py-[4.5rem]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#78d655]/25 bg-[#78d655]/[0.06] px-4 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#78d655] opacity-40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#78d655]" />
            </span>
            <span className="hero-eyebrow">Somsuite Technology Solutions LLC</span>
          </div>

          <h1 className="hero-headline max-w-[18ch] text-[2.15rem] sm:max-w-none sm:text-[2.75rem] lg:text-[3.5rem]">
            Secure infrastructure.
            <span className="hero-headline-accent">Smarter operations.</span>
          </h1>

          <p className="hero-lead mt-6 max-w-[34ch] sm:max-w-md">
            Cloud, cybersecurity, and{" "}
            <span className="font-medium text-[#a8ef85] light:text-[#4e9e2f]">AsuiteERP</span>—one partner delivering strategy,
            implementation, and ongoing care.
          </p>

          <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button
              size="default"
              asChild
              className="h-12 w-full rounded-full border-0 bg-[#78d655] px-8 text-sm font-semibold text-[#25362c] shadow-[0_4px_32px_rgba(120,214,85,0.45)] transition-all hover:bg-[#65c247] hover:shadow-[0_6px_40px_rgba(120,214,85,0.5)] sm:w-auto"
            >
              <Link href="/contact">
                Talk to our team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="default"
              asChild
              className="h-12 w-full rounded-full border-white/15 bg-white/[0.04] px-8 text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-[#78d655]/50 hover:bg-[#78d655]/10 light:border-border light:bg-transparent light:text-foreground light:hover:border-[#78d655]/60 sm:w-auto"
            >
              <Link href="/services">Explore services</Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setErpDialogOpen(true)}
            className="mt-4 text-sm font-medium text-white/45 light:text-foreground-muted underline-offset-4 transition-colors hover:text-[#a8ef85] light:hover:text-[#4e9e2f] hover:underline"
          >
            View AsuiteERP modules
          </button>

          <div className="mt-12 grid w-full grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[#78d655]/12 bg-[#78d655]/10 p-px">
            {[
              { value: "Mon–Fri", label: "Support hours" },
              { value: "14+", label: "ERP modules" },
              { value: "1", label: "Trusted partner" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-[#1a2820]/90 light:bg-background-secondary px-3 py-4 backdrop-blur-md sm:px-5 sm:py-5"
              >
                <p className="text-xl font-bold tabular-nums tracking-tight text-[#78d655] sm:text-2xl">
                  {s.value}
                </p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/40 light:text-foreground-muted sm:text-[10px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-white/35 light:text-foreground-muted sm:text-xs">
            {["Cloud", "Security", "Networking", "Managed IT"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#78d655]/70" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— What is Somsuite ——— */}
      <section className="about-somsuite-section relative border-t border-[#78d655]/10 py-section-gap">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_50%,rgba(120,214,85,0.06),transparent_70%)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-container-max grid-cols-1 items-center gap-14 px-margin-mobile lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <HomeHubDiagram />
          </div>

          <div className={cn("order-1 space-y-8 lg:order-2", heroFont.variable)}>
            <div>
              <p className="hero-eyebrow mb-3">Who we are</p>
              <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
                What is{" "}
                <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
                  Somsuite?
                </span>
              </h2>
              <p className="hero-lead mt-4 max-w-lg text-left">
                A full-stack technology partner—designing, building, and running the systems that keep
                modern businesses secure and scalable.
              </p>
            </div>

            <div className="space-y-3">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="group flex gap-4 rounded-2xl border border-white/[0.06] bg-[#1e2d24]/50 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#78d655]/25 hover:bg-[#1e2d24]/80 light:border-border light:bg-card light:hover:bg-background-secondary sm:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#78d655]/25 bg-[#78d655]/10 text-[#78d655] transition-colors group-hover:border-[#78d655]/40 group-hover:bg-[#78d655]/15">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 text-left">
                      <h3 className="mb-1.5 text-base font-semibold tracking-tight text-white light:text-foreground sm:text-lg">
                        {p.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-white/55 light:text-foreground-muted sm:text-[15px]">{p.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button
              asChild
              className="h-11 rounded-full border-0 bg-[#78d655] px-7 text-sm font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.3)] hover:bg-[#65c247]"
            >
              <Link href="/about">
                Learn more about us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ——— How it works ——— */}
      <section className={cn("how-it-works-section relative py-section-gap", heroFont.variable)}>
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(120,214,85,0.08),transparent_65%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-container-max px-margin-mobile">
          <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
            <p className="hero-eyebrow mb-3">Our process</p>
            <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
              How we{" "}
              <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
                work with you
              </span>
            </h2>
            <p className="hero-lead mx-auto mt-4 max-w-xl">
              From first conversation to long-term partnership—clear milestones, fast delivery, and
              outcomes built for enterprise.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            <div
              className="how-it-works-connector pointer-events-none absolute left-[8%] right-[8%] top-[4.5rem] hidden h-px md:block"
              aria-hidden
            />

            {steps.map(({ icon: Icon, title, body }, i) => (
              <article
                key={title}
                className="how-it-works-card group relative flex flex-col rounded-2xl border border-white/[0.06] bg-[#1e2d24]/60 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#78d655]/30 hover:bg-[#1e2d24]/90 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] light:border-border light:bg-card light:hover:bg-background-secondary light:hover:shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:p-8 md:text-left"
              >
                <span
                  className="pointer-events-none absolute right-4 top-3 select-none text-5xl font-bold tabular-nums text-white/[0.04] light:text-[#25362c]/[0.06] transition-colors group-hover:text-[#78d655]/[0.08] sm:text-6xl"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative z-[1] mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#78d655]/30 bg-[#78d655]/10 text-[#78d655] shadow-[0_0_24px_rgba(120,214,85,0.15)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#78d655]/50 group-hover:bg-[#78d655]/15 group-hover:shadow-[0_0_32px_rgba(120,214,85,0.25)] md:mx-0">
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </div>

                <div className="relative z-[1] flex flex-col items-center md:items-start">
                  <span className="mb-2 inline-flex items-center rounded-full border border-[#78d655]/25 bg-[#78d655]/8 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a8ef85] light:text-[#4e9e2f]">
                    Step {i + 1}
                  </span>
                  <h3 className="mb-2.5 text-lg font-semibold tracking-tight text-white light:text-foreground sm:text-xl">
                    {title}
                  </h3>
                  <p className="max-w-sm text-sm leading-relaxed text-white/55 light:text-foreground-muted sm:text-[15px]">
                    {body}
                  </p>
                </div>

                <div
                  className="relative z-[1] mt-6 hidden h-1 w-full overflow-hidden rounded-full bg-white/[0.06] md:block"
                  aria-hidden
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#78d655]/80 to-[#78d655]/20 transition-all duration-500 group-hover:from-[#78d655] group-hover:to-[#a8ef85]/40"
                    style={{ width: `${((i + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Trust metrics ——— */}
      <section className={cn("home-trust-section relative border-y border-[#78d655]/10 py-section-gap", heroFont.variable)}>
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_50%_50%,rgba(120,214,85,0.06),transparent_70%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-container-max px-margin-mobile text-center">
          <p className="hero-eyebrow mb-3">How we work</p>
          <h2 className="hero-headline mx-auto max-w-xl text-3xl sm:text-4xl">
            Trusted by{" "}
            <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
              growing businesses
            </span>
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#78d655]/15 bg-[#78d655]/10 p-px sm:grid-cols-3">
            {[
              { value: "Scoped", label: "Every engagement", hint: "Coverage and response defined in writing" },
              { value: "Mon–Fri", label: "Published hours", hint: "Saturday hours are listed on Contact" },
              { value: "Support", label: "Compliance help", hint: "For the client's environment and scope" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center bg-[#1a2820]/90 light:bg-background-secondary px-6 py-8 backdrop-blur-md sm:py-10"
              >
                <p className="text-4xl font-bold tabular-nums tracking-tight text-[#78d655] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70 light:text-foreground sm:text-[11px]">
                  {stat.label}
                </p>
                <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-white/40 light:text-foreground-muted">{stat.hint}</p>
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
            <p className="hero-eyebrow mb-3">What we deliver</p>
            <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
              Our{" "}
              <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
                services
              </span>
            </h2>
            <p className="hero-lead mx-auto mt-4 max-w-lg">
              End-to-end IT for modern enterprises—network, cloud, security, and managed operations under one roof.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.link}
                className="home-service-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#1e2d24]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#78d655]/35 hover:shadow-[0_16px_48px_rgba(0,0,0,0.3),0_0_24px_rgba(120,214,85,0.12)] light:border-border light:bg-card light:hover:shadow-[0_16px_48px_rgba(15,23,42,0.1),0_0_24px_rgba(120,214,85,0.12)] sm:p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#78d655]/25 bg-[#78d655]/10 text-[#78d655] transition-all duration-300 group-hover:scale-105 group-hover:border-[#78d655]/45 group-hover:bg-[#78d655]/18 group-hover:shadow-[0_0_20px_rgba(120,214,85,0.2)]">
                  <s.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight text-white light:text-foreground sm:text-lg">
                  {s.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-white/55 light:text-foreground-muted">{s.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#78d655] light:text-[#4e9e2f] transition-colors group-hover:text-[#a8ef85]">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              variant="outline"
              asChild
              className="h-11 rounded-full border-white/15 bg-white/[0.03] light:border-border light:bg-transparent px-8 text-sm text-white light:text-foreground hover:border-[#78d655]/45 hover:bg-[#78d655]/10"
            >
              <Link href="/services">
                View all services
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
            <p className="hero-eyebrow">Flagship platform</p>
            <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
              <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
                AsuiteERP
              </span>{" "}
              &amp; custom software
            </h2>
            <p className="hero-lead mx-auto max-w-lg text-left lg:mx-0">
              One cloud-ready system for purchasing, inventory, finance, CRM, manufacturing, POS,
              billing, HRM, and more—14+ modules that work together out of the box.
            </p>

            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {erpModules.slice(0, 8).map((m) => (
                <li
                  key={m.title}
                  className="rounded-full border border-[#78d655]/15 bg-[#78d655]/5 px-2.5 py-1 text-[10px] font-medium text-[#a8ef85]/90 light:text-[#4e9e2f]"
                >
                  {m.title}
                </li>
              ))}
              <li className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium text-white/45 light:border-border light:text-foreground-muted">
                +6 more
              </li>
            </ul>

            <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
              <Button
                className="h-11 rounded-full border-0 bg-[#78d655] px-7 text-sm font-semibold text-[#25362c] shadow-[0_0_28px_rgba(120,214,85,0.4)] hover:bg-[#65c247]"
                onClick={() => setErpDialogOpen(true)}
              >
                Explore all modules
              </Button>
              <Button
                variant="outline"
                asChild
                className="h-11 rounded-full border-white/15 bg-white/[0.03] light:border-border light:bg-transparent px-7 text-sm text-white light:text-foreground hover:border-[#78d655]/45 hover:bg-[#78d655]/10"
              >
                <Link href="/products/flowerp">View AsuiteERP</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Projects ——— */}
      <section className={cn("home-projects-section border-t border-[#78d655]/10 py-section-gap", heroFont.variable)}>
        <div className="mx-auto max-w-container-max px-margin-mobile">
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
            <p className="hero-eyebrow mb-3">Portfolio</p>
            <h2 className="hero-headline text-3xl sm:text-4xl lg:text-[2.65rem]">
              Our{" "}
              <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
                projects
              </span>
            </h2>
            <p className="hero-lead mx-auto mt-4 max-w-lg">
              Websites and platforms we&apos;ve designed and built—live products for consulting, education,
              engineering, and enterprise.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {featuredProjects.map((p) => (
              <HomeProjectCard
                key={p.href}
                project={p}
                onExploreErp={() => setErpDialogOpen(true)}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              variant="outline"
              asChild
              className="h-11 rounded-full border-white/15 bg-white/[0.03] light:border-border light:bg-transparent px-8 text-sm text-white light:text-foreground hover:border-[#78d655]/45 hover:bg-[#78d655]/10"
            >
              <Link href="/projects">
                View all projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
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
            <p className="hero-eyebrow mb-3">Let&apos;s build together</p>
            <h2 className="hero-headline text-3xl text-white light:text-foreground sm:text-4xl md:text-[2.65rem]">
              Partner with{" "}
              <span className="hero-headline-accent !inline bg-gradient-to-r from-[#a8ef85] to-[#78d655] light:from-[#4e9e2f] light:to-[#3f8f24] bg-clip-text !text-transparent">
                Somsuite
              </span>{" "}
              today
            </h2>
            <p className="hero-lead mx-auto mt-4 max-w-xl">
              Strategy, implementation, and managed support—one team for cloud, security, ERP, and
              everything in between.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                asChild
                className="h-12 rounded-full border-0 bg-[#78d655] px-8 text-sm font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.25)] hover:bg-[#65c247]"
              >
                <Link href="/contact">
                  Schedule a consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 rounded-full border-white/15 bg-transparent px-8 text-sm font-medium text-white hover:border-[#78d655]/40 hover:bg-[#78d655]/10 light:border-border light:text-foreground"
              >
                <Link href="/request">Request a service</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ERP Dialog */}
      <Dialog open={erpDialogOpen} onOpenChange={setErpDialogOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-[#78d655]/30 bg-[#25362c] text-on-surface light:border-border light:bg-card">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white light:text-foreground">Somsuite ERP Modules</DialogTitle>
            <DialogDescription className="text-on-surface-variant">
              Comprehensive modules to run your entire business
            </DialogDescription>
          </DialogHeader>
          <Tabs defaultValue="modules" className="mt-4">
            <TabsList className="bg-[#25362c] light:bg-secondary">
              <TabsTrigger value="modules">All Modules</TabsTrigger>
            </TabsList>
            <TabsContent value="modules" className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {erpModules.map((m) => (
                  <div
                    key={m.title}
                    className="flex gap-4 rounded-xl border border-[#78d655]/20 bg-[#25362c] p-4 light:border-border light:bg-background-secondary"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${m.color} text-white`}
                    >
                      <m.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white light:text-foreground">{m.title}</h4>
                      <p className="text-sm text-on-surface-variant">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <Button asChild className="rounded-full bg-[#78d655]">
                  <Link href="/products/flowerp">Learn more about Asuit ERP</Link>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
}
