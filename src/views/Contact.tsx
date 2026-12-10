"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { cmsApi, CmsApiError } from "@/lib/cms-api";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { usePageContent } from "@/components/SiteContentProvider";
import contactContent from "@/content/pages/contact";

const contactCardIcons: LucideIcon[] = [Mail, Phone, MapPin, Clock];

const Contact = () => {
  const { toast } = useToast();
  const c = usePageContent("contact", contactContent);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await cmsApi.createPublicRequest({
        name: formData.name.trim(),
        service: formData.subject.trim(),
        description: formData.message.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
      });
      toast({
        title: c.form.successTitle,
        description: c.form.successDescription,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      const msg =
        err instanceof CmsApiError
          ? err.message
          : c.form.errorFallbackDescription;
      toast({
        title: c.form.errorTitle,
        description: msg,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="marketing-page">
      <section className="hero-stage max-w-7xl mx-auto px-4 pt-12 sm:px-6 lg:px-8 mb-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {c.hero.titleStart}<span className="text-accent">{c.hero.titleHighlight}</span>{c.hero.titleEnd}
          </h1>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto mb-8">
            {c.hero.subtitle}
          </p>
          <p className="text-sm text-foreground-muted max-w-2xl mx-auto">
            {c.hero.requestNoteStart}
            <Link
              href={c.hero.requestLinkHref}
              className="text-accent font-medium underline-offset-2 hover:underline"
            >
              {c.hero.requestLinkText}
            </Link>
            {c.hero.requestNoteEnd}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.contactCards.map((info, index) => {
            const InfoIcon = contactCardIcons[index % contactCardIcons.length];
            return (
            <Card
              key={index}
              className="p-6 border-glow card-hover bg-card text-center pulse-ring"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 glow-accent">
                <InfoIcon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">{info.title}</h3>
              <p className="text-accent font-medium mb-1">{info.content}</p>
              <p className="text-sm text-foreground-muted">{info.description}</p>
            </Card>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card className="p-8 border-glow bg-card tech-pattern">
              <h2 className="text-2xl font-bold mb-6 circuit-lines">
                {c.form.title}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">{c.form.nameLabel}</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={c.form.namePlaceholder}
                      required
                      className="border-input-border focus:border-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{c.form.emailLabel}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={c.form.emailPlaceholder}
                      required
                      className="border-input-border focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{c.form.phoneLabel}</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={c.form.phonePlaceholder}
                      className="border-input-border focus:border-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">{c.form.companyLabel}</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={c.form.companyPlaceholder}
                      className="border-input-border focus:border-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">{c.form.subjectLabel}</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={c.form.subjectPlaceholder}
                    required
                    className="border-input-border focus:border-accent"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{c.form.messageLabel}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={c.form.messagePlaceholder}
                    rows={6}
                    required
                    className="border-input-border focus:border-accent resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    c.form.submittingText
                  ) : (
                    <>
                      {c.form.submitButtonText} <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="p-6 border-glow bg-card">
              <h3 className="text-xl font-semibold mb-4">{c.servicesCard.title}</h3>
              <ul className="space-y-3">
                {c.servicesCard.services.map((service, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground-muted">{service}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 border-glow bg-card">
              <h3 className="text-xl font-semibold mb-4">{c.responseTime.title}</h3>
              <div className="space-y-4">
                {c.responseTime.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-accent rounded-full" />
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-foreground-muted">
                        {item.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-glow bg-card">
              <h3 className="text-xl font-semibold mb-4">{c.faq.title}</h3>
              <div className="space-y-4">
                {c.faq.items.map((item, index) => (
                  <div key={index}>
                    <h4 className="font-medium mb-1">{item.question}</h4>
                    <p className="text-sm text-foreground-muted">
                      {item.answerText}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="marketing-section-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {c.cta.titleStart}<span className="text-accent">{c.cta.titleHighlight}</span>{c.cta.titleEnd}
          </h2>
          <p className="text-xl text-foreground-muted mb-8">
            {c.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <a href={c.cta.emailButtonHref}>
                <Mail className="mr-2 w-5 h-5" />
                {c.cta.emailButtonText}
              </a>
            </Button>
            <Button variant="glass" size="lg" asChild>
              <a href={c.cta.phoneButtonHref}>
                <Phone className="mr-2 w-5 h-5" />
                {c.cta.phoneButtonText}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
