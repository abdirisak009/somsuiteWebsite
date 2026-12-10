"use client";

import { Card } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import Link from 'next/link';
import { usePageContent } from '@/components/SiteContentProvider';
import aboutTeamContent from '@/content/pages/about-team';

const Team = () => {
  const c = usePageContent("about-team", aboutTeamContent);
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

      <section className="marketing-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">{c.profiles.title}</h2>
            <p className="text-foreground-muted leading-relaxed mb-4">
              {c.profiles.description}
            </p>
            <a
              href={`mailto:${c.profiles.contactEmail}`}
              className="inline-flex items-center gap-2 text-accent font-medium"
            >
              <Mail className="w-4 h-4" />
              {c.profiles.contactEmail}
            </a>
            <p className="mt-4 text-sm text-foreground-muted">
              {c.profiles.careersTextStart}{" "}
              <Link href={c.profiles.careersLinkHref} className="text-accent underline-offset-2 hover:underline">
                {c.profiles.careersLinkLabel}
              </Link>
              {c.profiles.careersTextEnd}
            </p>
          </Card>
        </div>
      </section>

      {/* Culture Section */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {c.culture.titleStart} <span className="text-accent">{c.culture.titleHighlight}</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              {c.culture.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {c.culture.items.map((value, i) => (
              <Card key={i} className="p-8 hover:border-accent transition-all hover:shadow-xl">
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
