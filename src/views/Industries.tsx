"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Heart,
  GraduationCap,
  Truck,
  ShoppingBag,
  Landmark,
  Banknote,
  HardHat,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

type Industry = {
  icon: LucideIcon;
  name: string;
  description: string;
};

const industries: Industry[] = [
  {
    icon: Heart,
    name: "Healthcare",
    description: "Software for healthcare workflows, designed with applicable privacy requirements in mind. This is not a HIPAA certification.",
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "LMS, student information systems and digital classrooms.",
  },
  {
    icon: Truck,
    name: "Logistics",
    description: "TMS, fleet, last-mile and warehouse optimization.",
  },
  {
    icon: ShoppingBag,
    name: "Retail",
    description: "Omnichannel commerce, POS and inventory intelligence.",
  },
  {
    icon: Landmark,
    name: "Government",
    description: "Citizen-service and portal work. This is not a claim of government approval or FedRAMP authorization.",
  },
  {
    icon: Banknote,
    name: "Finance",
    description: "Core banking modernization, payments and fraud analytics.",
  },
  {
    icon: HardHat,
    name: "Construction",
    description: "Project management, BIM workflows and field operations.",
  },
];

const Industries = () => {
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
            <span className="text-sm font-medium text-[#a8ef85] light:text-[#4e9e2f]">Industries</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Experience supporting regulated and growing sectors.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 light:text-foreground-muted md:text-xl">
            Compliance, performance and outcomes tailored to the realities of
            your industry.
          </p>
        </div>
      </section>

      {/* Industries grid */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="group rounded-2xl border border-white/5 bg-white/[0.03] p-8 transition-all duration-300 hover:border-[#78d655]/30 hover:bg-white/[0.05] light:border-border light:bg-card light:hover:bg-background-secondary"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20 transition-transform group-hover:scale-110">
                <industry.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">{industry.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/65 light:text-foreground-muted">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Don&apos;t see your industry?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 light:text-foreground-muted">
            We tailor solutions to any sector. Tell us about your business and
            we&apos;ll show you what&apos;s possible.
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

export default Industries;
