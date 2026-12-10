"use client";

import { Card } from '@/components/ui/card';
import { usePageContent } from '@/components/SiteContentProvider';
import partnersContent from '@/content/pages/partners';

const Partners = () => {
  const c = usePageContent("partners", partnersContent);
  const defaultPartners = partnersContent.partners;

  return (
    <div className="marketing-page">
      <div className="hero-stage max-w-7xl mx-auto px-4 pt-12 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {c.hero.titleStart}<span className="text-accent">{c.hero.titleHighlight}</span>{c.hero.titleEnd}
          </h1>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
            {c.hero.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {c.partners.map((partner, index) => (
            <Card key={index} className="p-8 flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <img 
                src={partner.logo || defaultPartners[index % defaultPartners.length].logo}
                alt={partner.name} 
                className="max-w-full h-16 object-contain grayscale group-hover:grayscale-0 transition-all"
              />
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="p-8 bg-accent/10 border-accent/20">
            <h2 className="text-2xl font-bold mb-4">{c.collaborations.title}</h2>
            <p className="text-foreground-muted max-w-3xl mx-auto">
              {c.collaborations.description}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Partners;
