"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ChevronDown, ExternalLink, Loader2, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { getSitePage } from "@/content/registry";
import { diffContent, getBackendUrl, mergeContent } from "@/lib/site-content";
import {
  CmsApiError,
  cmsGetSiteContent,
  cmsResetSiteContent,
  cmsSaveSiteContent,
} from "@/lib/cms-api";
import { cn } from "@/lib/utils";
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
  ContentFocusContext,
  humanizeKey,
  ObjectFields,
  type ContentFocus,
  type Json,
} from "@/components/dashboard/content/ContentFieldEditor";
import { PagePreview } from "@/components/dashboard/content/PagePreview";
import type { PreviewPickMessage } from "@/lib/content-preview";
import { findContentPath } from "@/lib/find-content";

type Doc = Record<string, Json>;
type Section = { id: string; label: string; keys: string[] };

const isDoc = (v: Json): v is Doc => typeof v === "object" && v !== null && !Array.isArray(v);

/** One section per group of fields; loose top-level fields share "General". */
function sectionsOf(defaults: Doc): Section[] {
  const loose = Object.keys(defaults).filter((k) => typeof defaults[k] !== "object");
  const groups = Object.keys(defaults).filter((k) => typeof defaults[k] === "object");
  return [
    ...(loose.length ? [{ id: "general", label: "General", keys: loose }] : []),
    ...groups.map((k) => ({ id: k, label: humanizeKey(k), keys: [k] })),
  ];
}

export default function EditSiteContentPage() {
  const { key } = useParams<{ key: string }>();
  const page = getSitePage(key);
  const qc = useQueryClient();
  const router = useRouter();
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

  const sections = useMemo(() => (defaults ? sectionsOf(defaults) : []), [defaults]);
  const [open, setOpen] = useState<Set<string>>(() => new Set(sections.slice(0, 1).map((s) => s.id)));
  const allOpen = open.size === sections.length;
  const [focus, setFocus] = useState<ContentFocus>(null);
  const form = useRef<HTMLDivElement>(null);

  const previewContent = useMemo(() => (draft ? { [key]: draft } : {}), [key, draft]);

  /** Clicked in the preview: open the section and put the cursor in the field. */
  const onPick = useCallback(
    (pick: PreviewPickMessage) => {
      // First: menu and footer words often also appear in the page's own text.
      if (pick.area !== "page" && pick.area !== key) {
        const target = pick.area;
        toast.info(target === "header" ? "This is part of the logo and menu" : "This is part of the footer", {
          action: {
            label: "Edit it",
            onClick: () => {
              if (dirtyRef.current) toast.error("Save or discard your changes first");
              else router.push(`/dashboard/content/${target}`);
            },
          },
        });
        return;
      }
      const path = findContentPath(draft, pick.texts, pick.image);
      if (path) {
        const top = path.split(".")[0]!;
        const id = sections.find((s) => s.keys.includes(top))?.id;
        if (id) setOpen((o) => new Set(o).add(id));
        setFocus((f) => ({ path, n: (f?.n ?? 0) + 1 }));
        return;
      }
      toast.info("This does not belong to this page's text. Projects are edited under Projects.");
    },
    [draft, key, router, sections]
  );

  useEffect(() => {
    if (!focus) return;
    // The field may sit in a closed section or list item that opens over a few renders.
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const look = () => {
      const field = form.current?.querySelector<HTMLElement>(`[data-field="${CSS.escape(focus.path)}"]`);
      if (!field) {
        if (tries++ < 20) timer = setTimeout(look, 30);
        return;
      }
      field.scrollIntoView({ block: "center", behavior: "smooth" });
      field.querySelector<HTMLElement>("input:not([type=file]), textarea")?.focus({ preventScroll: true });
    };
    look();
    return () => clearTimeout(timer);
  }, [focus]);

  const dirty = useMemo(
    () => draft !== null && loaded !== null && JSON.stringify(draft) !== JSON.stringify(loaded),
    [draft, loaded]
  );

  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;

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
      router.refresh();
      toast.success("Saved — the website is updated");
    },
    onError,
  });

  const resetMu = useMutation({
    mutationFn: () => cmsResetSiteContent(key),
    onSuccess: () => {
      qc.setQueryData(["cms", "site-content", key], { key, data: {}, updatedAt: null });
      qc.invalidateQueries({ queryKey: ["cms", "site-content", "summary"] });
      router.refresh();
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
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(320px,2fr)_3fr]">
          <ContentFocusContext.Provider value={focus}>
            <div ref={form} className="min-w-0 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{sections.length} sections</p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setOpen(new Set(allOpen ? [] : sections.map((s) => s.id)))}
                >
                  {allOpen ? "Close all" : "Open all"}
                </Button>
              </div>
              {sections.map((section) => (
                <div key={section.id} className="rounded-xl border border-border bg-card">
                  <button
                    type="button"
                    aria-expanded={open.has(section.id)}
                    onClick={() =>
                      setOpen((o) => {
                        const next = new Set(o);
                        if (!next.delete(section.id)) next.add(section.id);
                        return next;
                      })
                    }
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-left font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {section.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform",
                        open.has(section.id) && "rotate-180"
                      )}
                    />
                  </button>
                  {open.has(section.id) && (
                    <div className="space-y-4 border-t border-border p-5">
                      {section.keys.map((k) => {
                        const template = defaults[k]!;
                        const value = draft[k] ?? template;
                        const onChange = (v: Json) => setDraft((d) => ({ ...(d ?? {}), [k]: v }));
                        return isDoc(template) ? (
                          <ObjectFields
                            key={k}
                            path={k}
                            value={isDoc(value) ? value : {}}
                            template={template}
                            onChange={onChange}
                            depth={1}
                          />
                        ) : (
                          <ContentField
                            key={k}
                            name={k}
                            path={k}
                            value={value}
                            template={template}
                            onChange={onChange}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ContentFocusContext.Provider>

          <div className="sticky top-[6rem] hidden h-[calc(100vh-11.5rem)] lg:block">
            <PagePreview
              path={page.path ?? page.previewPath ?? "/"}
              content={previewContent}
              scrollTo={key === "footer" ? "bottom" : undefined}
              onPick={onPick}
            />
          </div>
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
