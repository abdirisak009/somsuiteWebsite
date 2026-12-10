"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Target,
  Eye,
  Award,
  Handshake,
  Lightbulb,
  Heart,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { usePageContent } from "@/components/SiteContentProvider";
import aboutContent from "@/content/pages/about";

const valueIcons: LucideIcon[] = [Award, Handshake, Lightbulb, Heart];

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#a8ef85] light:text-[#4e9e2f]">
    {children}
  </p>
);

const About = () => {
  const c = usePageContent("about", aboutContent);
  return (
    <div className="bg-[#25362c] light:bg-background text-white light:text-foreground">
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
        <div className="relative mx-auto max-w-7xl px-4 pt-40 pb-28 sm:px-6 lg:px-8">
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

      {/* Our Story */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <SectionLabel>{c.story.label}</SectionLabel>
              <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                {c.story.title}
              </h2>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-white/65 light:text-foreground-muted">
                {c.story.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{c.story.missionTitle}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                    {c.story.missionText}
                  </p>
                </Card>
                <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{c.story.visionTitle}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                    {c.story.visionText}
                  </p>
                </Card>
              </div>
              <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a8ef85] light:text-[#4e9e2f]">
                  {c.story.taglineLabel}
                </p>
                <p className="mt-4 text-2xl font-bold tracking-tight">
                  &ldquo;{c.story.tagline}&rdquo;
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <SectionLabel>{c.values.label}</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {c.values.title}
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.values.items.map((value, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
              <Card
                key={`${value.title}-${i}`}
                className="group border-white/5 bg-white/[0.03] p-7 transition-all duration-300 hover:border-[#78d655]/30 hover:bg-white/[0.05] light:border-border light:bg-card light:hover:bg-background-secondary"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20 transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                  {value.description}
                </p>
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <SectionLabel>{c.leadership.label}</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {c.leadership.title}
          </h2>
          <div className="mt-14 max-w-3xl">
            {c.leadership.items.map((leader, i) => (
              <Card
                key={`${leader.title}-${i}`}
                className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card"
              >
                <h3 className="text-lg font-bold">{leader.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                  {leader.bio}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <SectionLabel>{c.trust.label}</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {c.trust.title}
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {c.trust.cards.map((card, i) => (
              <Card key={`${card.title}-${i}`} className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                <h3 className="text-lg font-bold">{card.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                  {card.body}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            {c.cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 light:text-foreground-muted">
            {c.cta.subtitle}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#78d655] px-8 text-base font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.45)] hover:bg-[#65c247]"
            >
              <Link href={c.cta.primaryButtonHref}>
                {c.cta.primaryButtonLabel} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/5 light:border-border light:text-foreground light:hover:bg-black/5"
            >
              <Link href={c.cta.secondaryButtonHref}>{c.cta.secondaryButtonLabel}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
