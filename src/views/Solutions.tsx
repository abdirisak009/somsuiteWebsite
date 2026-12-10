"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePageContent } from "@/components/SiteContentProvider";
import solutionsContent from "@/content/pages/solutions";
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

const productIcons: LucideIcon[] = [Users, Package, Boxes, UserCog, Truck, Layers];

const Solutions = () => {
  const c = usePageContent("solutions", solutionsContent);
  return (
    <div className="bg-[#25362c] text-white light:bg-background light:text-foreground">
      {/* Hero */}
      <section className="hero-stage relative overflow-hidden">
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
            <span className="text-sm font-medium text-[#a8ef85] light:text-[#4e9e2f]">{c.hero.badge}</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            {c.hero.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 light:text-foreground-muted md:text-xl">
            {c.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Product rows */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {c.products.items.map((product, i) => {
            const ProductIcon = productIcons[i % productIcons.length];
            return (
            <div
              key={i}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-white/5 bg-white/[0.03] p-8 transition-colors hover:border-[#78d655]/30 light:border-border light:bg-card lg:grid-cols-[1.6fr_1fr] lg:p-10"
            >
              {/* Left: content */}
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20">
                    <ProductIcon className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold">{product.name}</h2>
                </div>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 light:text-foreground-muted">
                  {product.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {product.features.map((feature, j) => (
                    <span key={j} className="flex items-center gap-2 text-sm font-medium text-white/90 light:text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#78d655]" />
                      {feature}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-sm text-white/55 light:text-foreground-muted">
                  <span className="font-semibold text-[#a8ef85] light:text-[#4e9e2f]">{c.products.integrationsLabel}</span>{" "}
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
                  <ProductIcon className="relative h-16 w-16 text-[#78d655]/60" strokeWidth={1.25} />
                </div>
                <Button
                  asChild
                  className="h-12 w-full rounded-xl bg-[#78d655] text-sm font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.4)] hover:bg-[#65c247]"
                >
                  <Link href={c.products.ctaHref} className="inline-flex items-center justify-center gap-2">
                    {c.products.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            {c.cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 light:text-foreground-muted">
            {c.cta.description}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#78d655] px-8 text-base font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.45)] hover:bg-[#65c247]"
            >
              <Link href={c.cta.primaryHref}>
                {c.cta.primaryLabel} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/5 light:border-border light:text-foreground light:hover:bg-black/5"
            >
              <Link href={c.cta.secondaryHref}>{c.cta.secondaryLabel}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
