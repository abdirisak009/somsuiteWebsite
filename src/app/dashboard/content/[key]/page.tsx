"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, Loader2, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { getSitePage } from "@/content/registry";
import { diffContent, getBackendUrl, mergeContent } from "@/lib/site-content";
import {
  CmsApiError,
  cmsGetSiteContent,
  cmsResetSiteContent,
  cmsSaveSiteContent,
} from "@/lib/cms-api";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  ContentField,
  type Json,
} from "@/components/dashboard/content/ContentFieldEditor";

type Doc = Record<string, Json>;

export default function EditSiteContentPage() {
  const { key } = useParams<{ key: string }>();
  const page = getSitePage(key);
  const qc = useQueryClient();
  const backend = getBackendUrl();

  const { data, isPending, error } = useQuery({
    queryKey: ["cms", "site-content", key],
    queryFn: () => cmsGetSiteContent(key),
    enabled: Boolean(page && backend),
  });

  const defaults = page?.defaults as Doc | undefined;
  const loaded = useMemo(
    () => (defaults && data ? mergeContent(defaults, data.data) : null),
    [defaults, data]
  );

  const [draft, setDraft] = useState<Doc | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  useEffect(() => setDraft(loaded), [loaded]);

  const dirty = useMemo(
    () => draft !== null && loaded !== null && JSON.stringify(draft) !== JSON.stringify(loaded),
    [draft, loaded]
  );

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const onError = (err: unknown) =>
    toast.error(err instanceof CmsApiError ? err.message : "Could not save changes");

  const saveMu = useMutation({
    mutationFn: () => {
      const changes = (diffContent(defaults, draft) ?? {}) as Record<string, unknown>;
      return cmsSaveSiteContent(key, changes);
    },
    onSuccess: (saved) => {
      qc.setQueryData(["cms", "site-content", key], saved);
      qc.invalidateQueries({ queryKey: ["cms", "site-content", "summary"] });
      toast.success("Saved — the website is updated");
    },
    onError,
  });

  const resetMu = useMutation({
    mutationFn: () => cmsResetSiteContent(key),
    onSuccess: () => {
      qc.setQueryData(["cms", "site-content", key], { key, data: {}, updatedAt: null });
      qc.invalidateQueries({ queryKey: ["cms", "site-content", "summary"] });
      toast.success("Page restored to the original content");
      setConfirmReset(false);
    },
    onError,
  });

  if (!page || !defaults) {
    return (
      <div className="space-y-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">Unknown page “{key}”.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <BackLink />
          <h1 className="text-2xl font-bold tracking-tight">{page.label}</h1>
          <p className="text-sm text-muted-foreground">
            {page.path ? `Content of ${page.path}` : "Shown on every page of the website"}
          </p>
        </div>
        <div className="flex gap-2">
          {page.path && (
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <a href={page.path} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" /> View page
              </a>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => setConfirmReset(true)}
            disabled={!data || Object.keys(data.data ?? {}).length === 0}
          >
            <RotateCcw className="h-4 w-4" /> Restore original
          </Button>
        </div>
      </div>

      {!backend ? (
        <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          The backend is not connected. Set <code>NEXT_PUBLIC_CMS_API_URL</code> so edits can be saved.
        </p>
      ) : isPending || !draft ? (
        error ? (
          <p className="text-sm text-red-500">
            {error instanceof CmsApiError ? error.message : "Could not load content"}
          </p>
        ) : (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </div>
        )
      ) : (
        <div className="space-y-5">
          {Object.keys(defaults).map((section) => (
            <div
              key={section}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm dark:border-white/10"
            >
              <ContentField
                name={section}
                value={draft[section] ?? defaults[section]}
                template={defaults[section]}
                onChange={(v) => setDraft((d) => ({ ...(d ?? {}), [section]: v }))}
              />
            </div>
          ))}
        </div>
      )}

      {draft && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur dark:border-white/10">
          <span className="text-sm text-muted-foreground">
            {dirty ? "Unsaved changes" : "All changes saved"}
          </span>
          <Button
            variant="ghost"
            size="sm"
            disabled={!dirty || saveMu.isPending}
            onClick={() => setDraft(loaded)}
          >
            Discard
          </Button>
          <Button
            size="sm"
            className="gap-1.5"
            disabled={!dirty || saveMu.isPending}
            onClick={() => saveMu.mutate()}
          >
            {saveMu.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save
          </Button>
        </div>
      )}

      <AlertDialog open={confirmReset} onOpenChange={setConfirmReset}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Restore original content?</AlertDialogTitle>
            <AlertDialogDescription>
              All edits to “{page.label}” will be removed and the page will show its original
              text and images again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                resetMu.mutate();
              }}
              disabled={resetMu.isPending}
            >
              Restore
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function BackLink() {
  return (
    <Link
      href="/dashboard/content"
      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="h-3.5 w-3.5" /> Website content
    </Link>
  );
}
