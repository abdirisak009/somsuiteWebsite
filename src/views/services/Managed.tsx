"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Wrench, HeadphonesIcon, Clock, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import servicesManagedContent from '@/content/pages/services-managed';

const ManagedServices = () => {
  const c = usePageContent("services-managed", servicesManagedContent);
  const commitmentRows = c.commitments.rows;

  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="marketing-hero">
        <div className="absolute inset-0 opacity-10">
          <div className="tech-pattern absolute inset-0" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white light:text-foreground mb-6">
                {c.hero.titleStart} <span className="text-accent">{c.hero.titleHighlight}</span>
              </h1>
              <p className="text-xl text-white/80 light:text-foreground-muted mb-8 leading-relaxed">
                {c.hero.subtitle}
              </p>
              <Button
                variant="default"
                size="lg"
                asChild
                className="bg-accent hover:bg-accent-hover text-[#1f2e25] light:text-white font-semibold px-10"
              >
                <Link href={c.hero.ctaHref}>
                  {c.hero.ctaLabel} <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[Wrench, HeadphonesIcon, Clock, TrendingUp].map((Icon, i) => (
                <Card key={i} className="p-8 bg-white/5 backdrop-blur-sm border-white/10 light:bg-card light:border-border flex items-center justify-center">
                  <Icon className="w-16 h-16 text-accent" />
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Manage */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.management.titleStart} <span className="text-accent">{c.management.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.management.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {c.management.items.map((service, i) => (
              <Card key={i} className="p-8 hover:border-accent transition-all hover:shadow-xl">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">
                {c.benefits.titleStart} <span className="text-accent">{c.benefits.titleHighlight}</span>
              </h2>
              <div className="space-y-6">
                {c.benefits.items.map((benefit, i) => (
                  <div key={i}>
                    <div className="flex items-start space-x-4">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                        <p className="text-foreground-muted">{benefit.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-10 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <h3 className="text-2xl font-bold mb-4">{c.commitments.title}</h3>
              <p className="text-foreground-muted mb-8 leading-relaxed">
                {c.commitments.description}
              </p>
              <div className="space-y-6">
                {commitmentRows.map((row, i) => (
                  <div
                    key={i}
                    className={
                      i < commitmentRows.length - 1
                        ? "flex items-center justify-between pb-4 border-b border-border gap-4"
                        : "flex items-center justify-between gap-4"
                    }
                  >
                    <span className="text-foreground-muted">{row.label}</span>
                    <span className="font-bold text-accent text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Tiers */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.tiers.titleStart} <span className="text-accent">{c.tiers.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.tiers.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {c.tiers.items.map((tier, i) => (
              <Card
                key={i}
                className={`p-8 ${tier.recommended ? 'border-2 border-accent shadow-xl shadow-accent/20' : 'hover:border-accent'} transition-all relative`}
              >
                {tier.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-[#1f2e25] light:text-white px-4 py-1 rounded-full text-sm font-bold">
                    {c.tiers.recommendedBadge}
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-foreground-muted mb-6">{tier.price}</p>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.recommended ? "default" : "outline"}
                  className={tier.recommended ? "w-full bg-accent hover:bg-accent-hover text-primary" : "w-full"}
                  asChild
                >
                  <Link href={c.tiers.buttonHref}>
                    {c.tiers.buttonLabel}
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="marketing-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            {c.cta.title}
          </h2>
          <p className="text-xl text-white/80 mb-8">
            {c.cta.subtitle}
          </p>
          <Button
            variant="default"
            size="lg"
            asChild
            className="bg-accent hover:bg-accent-hover text-[#1f2e25] light:text-white font-semibold px-10"
          >
            <Link href={c.cta.buttonHref}>
              {c.cta.buttonLabel} <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ManagedServices;
