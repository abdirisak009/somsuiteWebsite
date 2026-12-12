"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Cloud, Database, Lock, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import servicesCloudContent from '@/content/pages/services-cloud';

// Aligned by index with solutions.items; admin-added items cycle through.
const solutionIcons = [Cloud, Database, Lock, TrendingUp];

const CloudComputing = () => {
  const c = usePageContent("services-cloud", servicesCloudContent);

  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="marketing-hero">
        <div className="absolute inset-0 opacity-10">
          <div className="tech-pattern absolute inset-0" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white light:text-foreground mb-6">
            {c.hero.titleStart} <span className="text-accent">{c.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-white/80 light:text-foreground-muted max-w-3xl mx-auto mb-8">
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
      </section>

      {/* Cloud Services */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.solutions.titleStart} <span className="text-accent">{c.solutions.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.solutions.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {c.solutions.items.map((service, i) => {
              const Icon = solutionIcons[i % solutionIcons.length];
              return (
                <Card key={i} className="p-8 hover:border-accent transition-all hover:shadow-xl group">
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-foreground-muted leading-relaxed">{service.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Card className="p-10 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <h3 className="text-2xl font-bold mb-8">{c.platforms.title}</h3>
              <div className="space-y-4">
                {c.platforms.items.map((platform, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground-muted">{platform}</span>
                  </div>
                ))}
              </div>
            </Card>

            <div>
              <h2 className="text-4xl font-bold mb-8">
                {c.benefits.titleStart} <span className="text-accent">{c.benefits.titleHighlight}</span>
              </h2>
              <div className="space-y-6">
                {c.benefits.items.map((benefit, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                    <p className="text-foreground-muted">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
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

export default CloudComputing;
