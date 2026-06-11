"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Users,
  Package,
  Boxes,
  UserCog,
  Truck,
  Layers,
  CheckCircle2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

type Product = {
  icon: LucideIcon;
  name: string;
  description: string;
  features: string[];
  integrations: string[];
};

const products: Product[] = [
  {
    icon: Users,
    name: "Somsuite CRM",
    description: "Sales pipelines, AI-assisted outreach and unified customer 360 view.",
    features: ["Pipeline automation", "AI lead scoring", "Omnichannel inbox"],
    integrations: ["Salesforce", "HubSpot", "Slack"],
  },
  {
    icon: Package,
    name: "Asuite ERP",
    description: "End-to-end finance, procurement and operations for mid-market and enterprise.",
    features: ["GL & multi-entity", "Procure-to-pay", "Real-time analytics"],
    integrations: ["SAP", "Oracle", "QuickBooks"],
  },
  {
    icon: Boxes,
    name: "Inventory Manager",
    description: "Real-time stock visibility across warehouses, stores and 3PLs.",
    features: ["Barcode & RFID", "Demand forecasting", "Multi-warehouse"],
    integrations: ["Shopify", "Amazon", "NetSuite"],
  },
  {
    icon: UserCog,
    name: "HR Suite",
    description: "Recruiting, onboarding, payroll and performance — in one platform.",
    features: ["ATS & onboarding", "Payroll engine", "OKRs & reviews"],
    integrations: ["BambooHR", "Workday", "Greenhouse"],
  },
  {
    icon: Truck,
    name: "Fleet Management",
    description: "GPS, telematics and maintenance automation for modern fleets.",
    features: ["Live GPS tracking", "Predictive maintenance", "Driver scoring"],
    integrations: ["Geotab", "Samsara", "fuel cards"],
  },
  {
    icon: Layers,
    name: "SaaS Builder",
    description: "White-label foundation for shipping multi-tenant SaaS in weeks.",
    features: ["Multi-tenant", "Billing & metering", "Admin & analytics"],
    integrations: ["Stripe", "Auth0", "Postgres"],
  },
];

const Solutions = () => {
  return (
    <div className="bg-[#25362c] text-white light:bg-background light:text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(120,214,85,0.20), transparent 70%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(120,214,85,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(120,214,85,0.4) 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-40 pb-24 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#78d655]/25 bg-[#78d655]/[0.06] px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#78d655]" />
            <span className="text-sm font-medium text-[#a8ef85] light:text-[#4e9e2f]">Products &amp; Solutions</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Enterprise platforms, ready to deploy.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 light:text-foreground-muted md:text-xl">
            Production-grade products you can adopt as-is, extend, or use as the
            foundation for your own SaaS.
          </p>
        </div>
      </section>

      {/* Product rows */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-white/5 bg-white/[0.03] p-8 transition-colors hover:border-[#78d655]/30 light:border-border light:bg-card lg:grid-cols-[1.6fr_1fr] lg:p-10"
            >
              {/* Left: content */}
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20">
                    <product.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold">{product.name}</h2>
                </div>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 light:text-foreground-muted">
                  {product.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {product.features.map((feature) => (
                    <span key={feature} className="flex items-center gap-2 text-sm font-medium text-white/90 light:text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#78d655]" />
                      {feature}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-sm text-white/55 light:text-foreground-muted">
                  <span className="font-semibold text-[#a8ef85] light:text-[#4e9e2f]">Integrations:</span>{" "}
                  {product.integrations.join(", ")}
                </p>
              </div>

              {/* Right: visual + CTA */}
              <div className="flex flex-col gap-4">
                <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-[#1f2c25] py-12 light:border-border light:bg-background-secondary">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: `linear-gradient(rgba(120,214,85,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(120,214,85,0.5) 1px, transparent 1px)`,
                      backgroundSize: "28px 28px",
                    }}
                    aria-hidden
                  />
                  <product.icon className="relative h-16 w-16 text-[#78d655]/60" strokeWidth={1.25} />
                </div>
                <Button
                  asChild
                  className="h-12 w-full rounded-xl bg-[#78d655] text-sm font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.4)] hover:bg-[#65c247]"
                >
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2">
                    Request demo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Need something tailored?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 light:text-foreground-muted">
            Every platform can be extended or white-labeled. Tell us what you&apos;re
            building and we&apos;ll map it to the right foundation.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#78d655] px-8 text-base font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.45)] hover:bg-[#65c247]"
            >
              <Link href="/contact">
                Talk to Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/5 light:border-border light:text-foreground light:hover:bg-black/5"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
