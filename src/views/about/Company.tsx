"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Award, Target, Users, Lightbulb, type LucideIcon } from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import aboutCompanyContent from '@/content/pages/about-company';

const highlightIcons: LucideIcon[] = [Award, Target, Users, Lightbulb];

const Company = () => {
  const c = usePageContent("about-company", aboutCompanyContent);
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
          <p className="text-xl text-white/80 light:text-foreground-muted max-w-3xl mx-auto">
            {c.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                {c.story.titleStart} <span className="text-accent">{c.story.titleHighlight}</span>
              </h2>
              {c.story.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i < c.story.paragraphs.length - 1
                      ? "text-foreground-muted text-lg leading-relaxed mb-6"
                      : "text-foreground-muted text-lg leading-relaxed"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {c.story.highlights.map((item, i) => {
                const Icon = highlightIcons[i % highlightIcons.length];
                return (
                  <Card key={i} className="p-6 text-center hover:border-accent transition-all hover:shadow-lg">
                    <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-foreground-muted">{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.whatWeDo.titleStart} <span className="text-accent">{c.whatWeDo.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.whatWeDo.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {c.whatWeDo.services.map((service, i) => (
              <Card key={i} className="p-8 hover:border-accent transition-all hover:shadow-xl hover:-translate-y-1">
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            className="bg-accent hover:bg-accent-hover text-primary font-semibold px-10"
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

export default Company;
