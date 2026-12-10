"use client";

import { FileText, ExternalLink, MessageSquare, CheckCircle, Phone, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePageContent } from '@/components/SiteContentProvider';
import smsNotificationsEnableContent from '@/content/pages/sms-notifications-enable';

const keyPointIcons = [CheckCircle, MessageSquare, Phone, AlertCircle];

const SMSNotificationsEnable = () => {
  const c = usePageContent("sms-notifications-enable", smsNotificationsEnableContent);
  const documentationUrl = c.hero.documentationUrl || smsNotificationsEnableContent.hero.documentationUrl;
  const pdfUrl = c.cta.pdfUrl || smsNotificationsEnableContent.cta.pdfUrl;
  const contactHref = c.cta.contactHref || smsNotificationsEnableContent.cta.contactHref;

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

      {/* About Section */}
      <section className="py-16 md:marketing-section-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              {c.about.title}
            </h2>
            
            <Card className="bg-card/50 border-card-border">
              <CardContent className="p-6 md:p-8">
                <p className="text-muted-foreground mb-6">
                  {c.about.introText}
                </p>
                
                <ul className="space-y-3">
                  {c.about.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Points Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              {c.keyFeatures.title}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {c.keyFeatures.items.map((point, index) => {
                const PointIcon = keyPointIcons[index % keyPointIcons.length];
                return (
                <Card key={index} className="bg-card/50 border-card-border hover:border-accent/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <PointIcon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{point.title}</h3>
                    <p className="text-muted-foreground text-sm">{point.description}</p>
                  </CardContent>
                </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Consent Information */}
      <section className="py-16 md:marketing-section-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              {c.consent.title}
            </h2>
            
            <Card className="bg-card/50 border-card-border">
              <CardContent className="p-6 md:p-8">
                <p className="text-muted-foreground mb-4">
                  {c.consent.introText}
                </p>
                
                <ul className="space-y-3 mb-6">
                  {c.consent.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2" />
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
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
              {c.cta.copyrightText}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SMSNotificationsEnable;
