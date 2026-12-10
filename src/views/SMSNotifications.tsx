"use client";

import { FileText, ExternalLink, MessageSquare, Bell, Settings, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePageContent } from '@/components/SiteContentProvider';
import smsNotificationsContent from '@/content/pages/sms-notifications';

const featureIcons = [Bell, Settings, Shield];

const SMSNotifications = () => {
  const c = usePageContent("sms-notifications", smsNotificationsContent);
  const documentationUrl = c.hero.documentationUrl || smsNotificationsContent.hero.documentationUrl;
  const pdfUrl = c.cta.pdfUrl || smsNotificationsContent.cta.pdfUrl;
  const contactHref = c.cta.contactHref || smsNotificationsContent.cta.contactHref;

  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-medium">{c.hero.badgeLabel}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {c.hero.title}
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              {c.hero.subtitle}
            </p>

            <Button
              size="lg"
              className="gap-2"
              onClick={() => window.open(documentationUrl, '_blank')}
            >
              <FileText className="w-5 h-5" />
              {c.hero.documentationButtonLabel}
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              {c.features.title}
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {c.features.items.map((feature, index) => {
                const FeatureIcon = featureIcons[index % featureIcons.length];
                return (
                <Card key={index} className="bg-card/50 border-card-border hover:border-accent/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <FeatureIcon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:marketing-section-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              {c.howItWorks.title}
            </h2>
            
            <div className="space-y-6">
              {c.howItWorks.steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              {c.cta.title}
            </h2>
            <p className="text-muted-foreground mb-8">
              {c.cta.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => window.open(pdfUrl, '_blank')}
              >
                <FileText className="w-5 h-5" />
                {c.cta.pdfButtonLabel}
                <ExternalLink className="w-4 h-4" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.location.href = contactHref}
              >
                {c.cta.contactButtonLabel}
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-8">
              {c.cta.disclaimerText}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SMSNotifications;
