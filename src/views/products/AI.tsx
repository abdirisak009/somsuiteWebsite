"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Bot, Sparkles, Workflow, TrendingUp, Zap, CheckCircle, Rocket } from 'lucide-react';
import Link from 'next/link';
import { usePageContent } from '@/components/SiteContentProvider';
import productsAiContent from '@/content/pages/products-ai';

const solutionIcons = [Brain, Bot, Workflow, Sparkles];
const benefitIcons = [TrendingUp, Zap, Rocket];

const AI = () => {
  const c = usePageContent('products-ai', productsAiContent);

  const solutions = c.solutions.items.map((item, i) => ({ ...item, icon: solutionIcons[i % solutionIcons.length] }));
  const useCases = c.useCases.items;
  const benefits = c.benefits.items.map((item, i) => ({ ...item, icon: benefitIcons[i % benefitIcons.length] }));

  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="marketing-hero py-20">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--accent)/0.15) 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}></div>
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6 animate-fade-in">
              <Brain className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">{c.hero.badge}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              {c.hero.titleStart} <span className="text-gradient">{c.hero.titleHighlight}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              {c.hero.subtitle}
            </p>
            <Link href={c.hero.ctaHref}>
              <Button variant="hero" size="lg" className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {c.hero.ctaLabel}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI Solutions */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {c.solutions.titleStart} <span className="text-gradient">{c.solutions.titleHighlight}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {c.solutions.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-glow group">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <solution.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                <p className="text-muted-foreground mb-6">{solution.description}</p>
                <div className="space-y-2">
                  {solution.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {c.useCases.titleStart} <span className="text-gradient">{c.useCases.titleHighlight}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {c.useCases.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-glow group">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gradient">{useCase.industry}</h3>
                  <div className="px-3 py-1 bg-accent/10 rounded-full">
                    <span className="text-xs font-bold text-accent">{useCase.impact}</span>
                  </div>
                </div>
                <p className="text-muted-foreground">{useCase.application}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {c.benefits.titleStart} <span className="text-gradient">{c.benefits.titleHighlight}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-glow group">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="marketing-section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Brain className="w-16 h-16 text-accent mx-auto mb-6 animate-float" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {c.cta.titleStart} <span className="text-gradient">{c.cta.titleHighlight}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {c.cta.description}
          </p>
          <Link href={c.cta.buttonHref}>
            <Button variant="hero" size="lg">
              {c.cta.buttonLabel}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AI;
