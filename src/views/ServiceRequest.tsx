"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cmsApi, CmsApiError } from "@/lib/cms-api";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { usePageContent } from "@/components/SiteContentProvider";
import serviceRequestContent from "@/content/pages/service-request";

const SERVICE_OPTIONS = [
  "Consulting",
  "DevOps / Hosting",
  "Development",
  "Support",
  "Design",
  "Other",
];

const ServiceRequest = () => {
  const c = usePageContent("service-request", serviceRequestContent);
  const { data: projects = [], isPending: projectsLoading } = useQuery({
    queryKey: ["public", "projects"],
    queryFn: () => cmsApi.listPublicProjects(),
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [projectId, setProjectId] = useState("");
  const [description, setDescription] = useState("");

  const submitMu = useMutation({
    mutationFn: () =>
      cmsApi.createPublicRequest({
        name: name.trim(),
        service,
        description: description.trim(),
        projectId: projectId.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim(),
      }),
    onSuccess: () => {
      toast.success(c.messages.successTitle, {
        description: c.messages.successDescription,
      });
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setDescription("");
      setService(SERVICE_OPTIONS[0]);
      setProjectId(projects[0]?.id ?? "");
    },
    onError: (e) => {
      toast.error(e instanceof CmsApiError ? e.message : c.messages.errorFallbackText);
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !projectId.trim()) {
      toast.error(c.messages.validationErrorText);
      return;
    }
    submitMu.mutate();
  };

  return (
    <div className="marketing-page">
      <section className="hero-stage max-w-3xl mx-auto px-4 pt-12 sm:px-6 lg:px-8 mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {c.hero.titleStart}<span className="text-accent">{c.hero.titleHighlight}</span>{c.hero.titleEnd}
          </h1>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            {c.hero.subtitle}
          </p>
          <p className="mt-4 text-sm text-foreground-muted">
            {c.hero.contactPromptStart}{" "}
            <Link href={c.hero.contactLinkHref || "/contact"} className="text-accent underline-offset-2 hover:underline">
              {c.hero.contactLinkLabel}
            </Link>
            {c.hero.contactPromptEnd}
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Card className="p-8 border-glow bg-card tech-pattern">
          {projectsLoading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-foreground-muted">
              <Loader2 className="h-6 w-6 animate-spin text-accent" />
              {c.states.loadingProjectsText}
            </div>
          ) : projects.length === 0 ? (
            <p className="text-center text-foreground-muted py-8">
              {c.states.noProjectsTextStart}{" "}
              <Link href={c.states.noProjectsLinkHref || "/contact"} className="text-accent underline-offset-2 hover:underline">
                {c.states.noProjectsLinkLabel}
              </Link>{" "}
              {c.states.noProjectsTextEnd}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid gap-2">
                <Label>{c.form.projectLabel}</Label>
                <Select
                  value={projectId}
                  onValueChange={setProjectId}
                  required
                >
                  <SelectTrigger className="rounded-xl border-input-border">
                    <SelectValue placeholder={c.form.projectPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sr-name">{c.form.nameLabel}</Label>
                  <Input
                    id="sr-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={c.form.namePlaceholder}
                    required
                    className="rounded-xl border-input-border focus:border-accent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sr-email">{c.form.emailLabel}</Label>
                  <Input
                    id="sr-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={c.form.emailPlaceholder}
                    className="rounded-xl border-input-border focus:border-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sr-phone">{c.form.phoneLabel}</Label>
                  <Input
                    id="sr-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={c.form.phonePlaceholder}
                    className="rounded-xl border-input-border focus:border-accent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sr-company">{c.form.companyLabel}</Label>
                  <Input
                    id="sr-company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={c.form.companyPlaceholder}
                    className="rounded-xl border-input-border focus:border-accent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{c.form.serviceTypeLabel}</Label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger className="rounded-xl border-input-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_OPTIONS.map((s, i) => (
                      <SelectItem key={s} value={s}>
                        {c.form.serviceOptionLabels[i] || s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sr-desc">{c.form.descriptionLabel}</Label>
                <Textarea
                  id="sr-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={c.form.descriptionPlaceholder}
                  rows={6}
                  required
                  className="rounded-xl border-input-border focus:border-accent resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                disabled={submitMu.isPending}
                className="w-full"
              >
                {submitMu.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {c.form.submittingButtonLabel}
                  </>
                ) : (
                  <>
                    {c.form.submitButtonLabel} <Send className="ml-2 w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          )}
        </Card>
      </section>
    </div>
  );
};

export default ServiceRequest;
