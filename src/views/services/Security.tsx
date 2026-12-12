"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Shield, Lock, Eye, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import servicesSecurityContent from '@/content/pages/services-security';

// Aligned by index with services.items; admin-added items cycle through.
const serviceIcons = [Shield, Lock, Eye, AlertTriangle];

const Security = () => {
  const c = usePageContent("services-security", servicesSecurityContent);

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

      {/* Security Services */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.services.titleStart} <span className="text-accent">{c.services.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.services.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {c.services.items.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length];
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

      {/* Additional Security Solutions */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {c.additionalSolutions.items.map((solution, i) => (
              <Card key={i} className="p-8 hover:border-accent transition-all hover:shadow-xl">
                <h3 className="text-xl font-bold mb-4">{solution.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{solution.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Approach */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">
                {c.approach.titleStart} <span className="text-accent">{c.approach.titleHighlight}</span>
              </h2>
              <div className="space-y-6">
                {c.approach.items.map((approach, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg mb-2">{approach.title}</h4>
                      <p className="text-foreground-muted">{approach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-10 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <h3 className="text-2xl font-bold mb-8">{c.whySecurityMatters.title}</h3>
              <div className="space-y-6">
                {c.whySecurityMatters.reasons.map((reason, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-lg mb-2">{reason.title}</h4>
                    <p className="text-foreground-muted">
                      {reason.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Security Assessment CTA */}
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

export default Security;
