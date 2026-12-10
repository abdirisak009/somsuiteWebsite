"use client";

import { Card } from '@/components/ui/card';
import { Target, Eye, Heart, Zap, type LucideIcon } from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import aboutMissionContent from '@/content/pages/about-mission';

const valueIcons: LucideIcon[] = [Heart, Zap, Target, Heart];

const paragraphClass = (i: number, count: number) =>
  i < count - 1
    ? "text-foreground-muted text-lg leading-relaxed mb-6"
    : "text-foreground-muted text-lg leading-relaxed";

const Mission = () => {
  const c = usePageContent("about-mission", aboutMissionContent);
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

      {/* Mission */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-4xl font-bold">{c.mission.title}</h2>
              </div>
              {c.mission.paragraphs.map((paragraph, i) => (
                <p key={i} className={paragraphClass(i, c.mission.paragraphs.length)}>
                  {paragraph}
                </p>
              ))}
            </div>
            
            <Card className="p-10 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <h3 className="text-2xl font-bold mb-6">{c.mission.principlesTitle}</h3>
              <ul className="space-y-4">
                {c.mission.principles.map((principle, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <span className="text-foreground-muted">{principle}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Card className="p-10 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 order-2 lg:order-1">
              <h3 className="text-2xl font-bold mb-6">{c.vision.goalsTitle}</h3>
              <div className="space-y-6">
                {c.vision.goals.map((goal, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-lg mb-2">{goal.title}</h4>
                    <p className="text-foreground-muted">{goal.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            <div className="order-1 lg:order-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                  <Eye className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-4xl font-bold">{c.vision.title}</h2>
              </div>
              {c.vision.paragraphs.map((paragraph, i) => (
                <p key={i} className={paragraphClass(i, c.vision.paragraphs.length)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="marketing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.values.titleStart} <span className="text-accent">{c.values.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.values.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.values.items.map((value, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <Card key={i} className="p-8 text-center hover:border-accent transition-all hover:shadow-xl">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-foreground-muted leading-relaxed">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Mission;
