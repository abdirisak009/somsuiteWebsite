"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Code,
  Smartphone,
  Cloud,
  Shield,
  Eye,
  Briefcase,
  Bot,
  Server,
  Network,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
} from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import servicesContent from '@/content/pages/services';

// Aligned by index with servicesGrid.items; admin-added items cycle through.
const serviceIcons = [Code, Smartphone, Cloud, Shield, Eye, Briefcase, Bot, Server, Network];

const Services = () => {
  const c = usePageContent("services", servicesContent);

  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="hero-stage relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, hsl(var(--brand-accent) / 0.22), transparent 70%)",
          }}
          aria-hidden
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">{c.hero.badge}</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            {c.hero.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-foreground-muted leading-relaxed">
            {c.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {c.servicesGrid.items.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <Card
                key={index}
                className="group flex flex-col p-7 border-glow card-hover bg-card"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/20 transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{service.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2.5 text-sm text-foreground-muted">
                      <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={c.servicesGrid.cardLinkHref}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                >
                  {c.servicesGrid.cardLinkLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {c.process.titleStart} <span className="text-accent">{c.process.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.process.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {c.process.steps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-foreground-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="marketing-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {c.whyChooseUs.titleStart} <span className="text-accent">{c.whyChooseUs.titleHighlight}</span>
              </h2>
              <div className="space-y-6">
                {c.whyChooseUs.reasons.map((reason, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{reason.title}</h3>
                      <p className="text-foreground-muted">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-8 border-glow bg-card">
              <h3 className="text-2xl font-bold mb-6 text-center">{c.ctaCard.title}</h3>
              <p className="text-foreground-muted text-center mb-6">
                {c.ctaCard.description}
              </p>
              <div className="space-y-4">
                <Button variant="hero" className="w-full" asChild>
                  <Link href={c.ctaCard.primaryButtonHref}>
                    {c.ctaCard.primaryButtonLabel} <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button variant="glass" className="w-full" asChild>
                  <Link href={c.ctaCard.secondaryButtonHref}>{c.ctaCard.secondaryButtonLabel}</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
