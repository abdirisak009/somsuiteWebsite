"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, FileText, PanelTop } from "lucide-react";
import { SITE_PAGES } from "@/content/registry";
import { getBackendUrl } from "@/lib/site-content";
import { cmsGetSiteContent } from "@/lib/cms-api";

export default function WebsiteContentPage() {
  const backend = getBackendUrl();
  const groups = Array.from(new Set(SITE_PAGES.map((p) => p.group)));

  const { data: edited = {} } = useQuery({
    queryKey: ["cms", "site-content", "summary"],
    enabled: Boolean(backend),
    queryFn: async () => {
      const rows = await Promise.all(SITE_PAGES.map((p) => cmsGetSiteContent(p.key)));
      return Object.fromEntries(
        rows.map((r) => [r.key, Object.keys(r.data ?? {}).length > 0 ? r.updatedAt : null])
      ) as Record<string, string | null>;
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Website content</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Edit the text, links and images shown on every page of the public website.
        </p>
      </div>

      {!backend && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          The backend is not connected. Set <code>NEXT_PUBLIC_CMS_API_URL</code> to the Django
          backend URL so edits can be saved.
        </div>
      )}

      {groups.map((group) => (
        <section key={group} className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {group}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {SITE_PAGES.filter((p) => p.group === group).map((page) => {
              const updated = edited[page.key];
              return (
                <Link
                  key={page.key}
                  href={`/dashboard/content/${page.key}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-[hsl(var(--brand-accent)/0.5)] hover:shadow-sm dark:border-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--brand-accent)/0.12)] text-[hsl(var(--brand-accent))]">
                    {page.path ? <FileText className="h-5 w-5" /> : <PanelTop className="h-5 w-5" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{page.label}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {page.path ?? "Shown on every page"}
                      {updated ? ` · edited ${new Date(updated).toLocaleDateString()}` : ""}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
