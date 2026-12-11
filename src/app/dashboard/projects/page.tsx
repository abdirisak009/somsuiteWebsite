"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import {
  cmsApi,
  CmsApiError,
  type Project,
  type ProjectUpsertBody,
} from "@/lib/cms-api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2, ExternalLink, Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { DashboardDataTable } from "@/components/dashboard/DashboardDataTable";
import { DataTableColumnHeader } from "@/components/dashboard/DataTableColumnHeader";
import { ImageUpload } from "@/components/dashboard/ImageUpload";
import {
  DetailsEditor,
  FormSection,
  GalleryEditor,
  StringListEditor,
  TagInput,
  type DetailRow,
} from "@/components/dashboard/ProjectFormEditors";

const ctaClass = cn(
  "rounded-xl font-semibold shadow-md transition-all",
  "bg-primary text-primary-foreground hover:bg-primary/90",
  "dark:bg-[hsl(var(--brand-accent))] dark:text-[hsl(var(--brand-primary))] dark:hover:bg-[hsl(var(--primary-hover))] dark:shadow-[0_0_24px_-8px_hsl(var(--brand-accent)/0.45)]"
);

const filterSelectClass =
  "h-10 w-full min-w-[200px] rounded-xl dark:border-white/10 dark:bg-[hsl(var(--card))]";

const NO_CATEGORY = "__none__";
const ALL_CATEGORIES = "__all__";
const DEFAULT_ACCENT = "#78d655";
const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

type ProjectForm = {
  name: string;
  description: string;
  categoryId: string; // NO_CATEGORY when none
  badge: string;
  displayType: string;
  projectLink: string;
  tags: string[];
  clientName: string;
  year: string;
  location: string;
  body: string;
  highlights: string[];
  details: DetailRow[];
  coverImage: string;
  iconUrl: string;
  galleryImages: string[];
  accentColor: string;
  published: boolean;
  featured: boolean;
  sortOrder: string;
};

const emptyForm: ProjectForm = {
  name: "",
  description: "",
  categoryId: NO_CATEGORY,
  badge: "",
  displayType: "",
  projectLink: "",
  tags: [],
  clientName: "",
  year: "",
  location: "",
  body: "",
  highlights: [],
  details: [],
  coverImage: "",
  iconUrl: "",
  galleryImages: [],
  accentColor: "",
  published: true,
  featured: true,
  sortOrder: "0",
};

function formFromProject(p: Project): ProjectForm {
  return {
    name: p.name ?? "",
    description: p.description ?? "",
    categoryId: p.categoryId || NO_CATEGORY,
    badge: p.badge ?? "",
    displayType: p.displayType ?? "",
    projectLink: p.projectLink ?? "",
    tags: [...(p.tags ?? [])],
    clientName: p.clientName ?? "",
    year: p.year ?? "",
    location: p.location ?? "",
    body: p.body ?? "",
    highlights: [...(p.highlights ?? [])],
    details: (p.details ?? []).map((d) => ({ ...d })),
    coverImage: p.coverImage || p.image || "",
    iconUrl: p.iconUrl ?? "",
    galleryImages: [...(p.galleryImages ?? [])],
    accentColor: p.accentColor ?? "",
    published: p.published ?? true,
    featured: p.featured ?? false,
    sortOrder: String(p.sortOrder ?? 0),
  };
}

function toUpsertBody(f: ProjectForm): ProjectUpsertBody {
  const sortOrder = Number.parseInt(f.sortOrder, 10);
  return {
    name: f.name.trim(),
    description: f.description.trim(),
    categoryId: f.categoryId === NO_CATEGORY ? null : f.categoryId,
    badge: f.badge.trim(),
    displayType: f.displayType.trim(),
    projectLink: f.projectLink.trim(),
    tags: f.tags.map((t) => t.trim()).filter(Boolean),
    clientName: f.clientName.trim(),
    year: f.year.trim(),
    location: f.location.trim(),
    body: f.body.trim(),
    highlights: f.highlights.map((h) => h.trim()).filter(Boolean),
    details: f.details
      .map((d) => ({ label: d.label.trim(), value: d.value.trim() }))
      .filter((d) => d.label && d.value),
    coverImage: f.coverImage.trim(),
    iconUrl: f.iconUrl.trim(),
    galleryImages: f.galleryImages.map((u) => u.trim()).filter(Boolean),
    accentColor: f.accentColor.trim(),
    published: f.published,
    featured: f.featured,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  };
}

function compareProjects(a: Project, b: Project): number {
  const diff = (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  if (diff !== 0) return diff;
  return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
}

function publicProjectHref(id: string) {
  return `/projects/${encodeURIComponent(id)}`;
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export default function ProjectsPage() {
  const qc = useQueryClient();
  const { data: categories = [] } = useQuery({
    queryKey: ["cms", "categories"],
    queryFn: () => cmsApi.listCategories(),
  });
  const { data = [], isPending, error } = useQuery({
    queryKey: ["cms", "projects"],
    queryFn: () => cmsApi.listProjects(),
  });

  const [categoryFilter, setCategoryFilter] = useState<string>(ALL_CATEGORIES);

  const filteredData = useMemo(() => {
    const items =
      categoryFilter === ALL_CATEGORIES
        ? data
        : categoryFilter === NO_CATEGORY
          ? data.filter((p) => !p.categoryId)
          : data.filter((p) => p.categoryId === categoryFilter);
    return [...items].sort(compareProjects);
  }, [data, categoryFilter]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const set = <K extends keyof ProjectForm>(key: K, value: ProjectForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const accentValid = !form.accentColor.trim() || HEX_RE.test(form.accentColor.trim());

  const saveMu = useMutation({
    mutationFn: async () => {
      const body = toUpsertBody(form);
      if (editing) {
        return cmsApi.updateProject(editing.id, body);
      }
      return cmsApi.createProject(body);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cms", "projects"] });
      toast.success(editing ? "Project updated" : "Project created");
      setDialogOpen(false);
      setEditing(null);
      setForm(emptyForm);
    },
    onError: (e) => {
      toast.error(e instanceof CmsApiError ? e.message : "Save failed");
    },
  });

  const deleteMu = useMutation({
    mutationFn: (id: string) => cmsApi.deleteProject(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cms"] });
      toast.success("Project deleted");
      setDeleteId(null);
    },
    onError: (e) => {
      toast.error(e instanceof CmsApiError ? e.message : "Delete failed");
    },
  });

  const handleSave = () => {
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!accentValid) {
      toast.error("Accent colour must be a hex value like #78d655");
      return;
    }
    saveMu.mutate();
  };

  const openCreate = () => {
    setEditing(null);
    // Newest first: equal numbers are ordered by date, so match the current first one.
    const nextOrder = Math.min(0, ...data.map((p) => p.sortOrder ?? 0));
    setForm({ ...emptyForm, sortOrder: String(nextOrder) });
    setDialogOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm(formFromProject(p));
    setDialogOpen(true);
  };

  const columns: ColumnDef<Project>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Name" />
      ),
      cell: ({ row }) => (
        <div className="flex min-w-0 items-center gap-2">
          {row.original.accentColor && (
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: row.original.accentColor }}
              aria-hidden
            />
          )}
          <div className="min-w-0">
            <div className="truncate font-medium text-foreground dark:text-zinc-100">
              {row.original.name}
            </div>
            {row.original.description && (
              <div className="hidden max-w-md truncate text-xs text-muted-foreground dark:text-zinc-500 md:block">
                {row.original.description}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      id: "categoryName",
      accessorFn: (row) => row.category?.name ?? "—",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Category" />
      ),
      cell: ({ row }) => (
        <span className="text-muted-foreground dark:text-zinc-400">
          {row.original.category?.name ?? "—"}
        </span>
      ),
    },
    {
      id: "year",
      accessorFn: (row) => row.year ?? "",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Year" />
      ),
      cell: ({ row }) => (
        <span className="text-muted-foreground dark:text-zinc-400">
          {row.original.year || "—"}
        </span>
      ),
    },
    {
      id: "status",
      accessorFn: (row) =>
        `${row.published === false ? "Draft" : "Published"}${row.featured ? " Featured" : ""}`,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Status" />
      ),
      cell: ({ row }) => {
        const published = row.original.published !== false;
        return (
          <div className="flex flex-wrap gap-1">
            <Badge
              variant={published ? "default" : "outline"}
              className={cn(
                "rounded-full px-2 py-0 text-[11px] font-medium",
                published
                  ? "border-transparent bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-400"
                  : "text-muted-foreground"
              )}
            >
              {published ? "Published" : "Draft"}
            </Badge>
            {row.original.featured && (
              <Badge
                variant="outline"
                className="rounded-full border-amber-500/40 px-2 py-0 text-[11px] font-medium text-amber-700 dark:text-amber-400"
              >
                <Star className="mr-1 h-3 w-3" strokeWidth={2} />
                Featured
              </Badge>
            )}
          </div>
        );
      },
    },
    {
      id: "actions",
      header: () => (
        <div className="text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground dark:text-zinc-500">
          Actions
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          {row.original.published !== false && (
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-lg dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-[hsl(var(--brand-accent))]"
            >
              <a
                href={publicProjectHref(row.original.id)}
                target="_blank"
                rel="noopener noreferrer"
                title="View on site"
                aria-label="View on site"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-lg dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-[hsl(var(--brand-accent))]"
            onClick={() => openEdit(row.original)}
            title="Edit"
            aria-label="Edit"
          >
            <Pencil className="h-4 w-4" strokeWidth={1.75} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setDeleteId(row.original.id)}
            title="Delete"
            aria-label="Delete"
          >
            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </div>
      ),
      enableSorting: false,
    },
  ];

  const filterToolbar = (
    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
      <SelectTrigger className={filterSelectClass}>
        <SelectValue placeholder="Filter by category" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_CATEGORIES}>All categories</SelectItem>
        <SelectItem value={NO_CATEGORY}>No category</SelectItem>
        {categories.map((c) => (
          <SelectItem key={c.id} value={c.id}>
            {c.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  const pickerColor = HEX_RE.test(form.accentColor.trim()) && form.accentColor.trim().length === 7
    ? form.accentColor.trim()
    : DEFAULT_ACCENT;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground dark:text-white">
            Projects
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground dark:text-zinc-400">
            Portfolio projects shown on the public website. Drafts stay hidden;
            the home page shows up to 5 published projects, featured ones first.
          </p>
        </div>
        <Button onClick={openCreate} className={ctaClass}>
          <Plus className="mr-2 h-4 w-4" strokeWidth={1.75} />
          New project
        </Button>
      </div>

      {error && (
        <p className="text-sm text-destructive">{(error as Error).message}</p>
      )}

      <DashboardDataTable
        columns={columns}
        data={filteredData}
        isLoading={isPending}
        searchPlaceholder="Search name, category, year…"
        toolbarRight={filterToolbar}
        emptyMessage={
          data.length === 0
            ? "No projects yet."
            : "No projects match your filters."
        }
        pageSize={8}
        resetPaginationKey={categoryFilter}
      />

      <Sheet open={dialogOpen} onOpenChange={setDialogOpen}>
        <SheetContent
          side="right"
          className="flex h-full w-full flex-col gap-0 border-l p-0 sm:max-w-2xl"
        >
          <SheetHeader className="space-y-1 border-b px-6 pb-4 pr-14 pt-6 text-left">
            <SheetTitle>{editing ? "Edit project" : "New project"}</SheetTitle>
            <SheetDescription className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Only the name is required.</span>
              {editing && editing.published !== false && (
                <a
                  href={publicProjectHref(editing.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-primary hover:underline dark:text-[hsl(var(--brand-accent))]"
                >
                  View on site
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </SheetDescription>
          </SheetHeader>

          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
            <div className="grid gap-5">
              <FormSection title="Basics" description="Shown on project cards.">
                <Field label="Name *" htmlFor="p-name">
                  <Input
                    id="p-name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    className="rounded-xl"
                    autoFocus
                  />
                </Field>
                <Field
                  label="Short description"
                  htmlFor="p-desc"
                  hint="One or two sentences shown on cards."
                >
                  <Textarea
                    id="p-desc"
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    rows={3}
                    className="rounded-xl"
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Category">
                    <Select
                      value={form.categoryId}
                      onValueChange={(v) => set("categoryId", v)}
                    >
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="No category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={NO_CATEGORY}>No category</SelectItem>
                        {categories.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Badge (top-right pill)" htmlFor="p-badge">
                    <Input
                      id="p-badge"
                      value={form.badge}
                      onChange={(e) => set("badge", e.target.value)}
                      placeholder="ERP System"
                      className="rounded-xl"
                    />
                  </Field>
                  <Field label="Type label (card footer)" htmlFor="p-display">
                    <Input
                      id="p-display"
                      value={form.displayType}
                      onChange={(e) => set("displayType", e.target.value)}
                      placeholder="Website, Mobile App…"
                      className="rounded-xl"
                    />
                  </Field>
                  <Field label="Project link (Visit button)" htmlFor="p-link">
                    <Input
                      id="p-link"
                      value={form.projectLink}
                      onChange={(e) => set("projectLink", e.target.value)}
                      placeholder="https://example.com"
                      className="rounded-xl"
                    />
                  </Field>
                </div>
                <Field label="Tags" hint="Press Enter or comma to add a tag.">
                  <TagInput value={form.tags} onChange={(v) => set("tags", v)} />
                </Field>
              </FormSection>

              <FormSection
                title="Details"
                description="Shown on the project's own page."
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label="Client" htmlFor="p-client">
                    <Input
                      id="p-client"
                      value={form.clientName}
                      onChange={(e) => set("clientName", e.target.value)}
                      className="rounded-xl"
                    />
                  </Field>
                  <Field label="Year" htmlFor="p-year">
                    <Input
                      id="p-year"
                      value={form.year}
                      onChange={(e) => set("year", e.target.value)}
                      placeholder="2025"
                      className="rounded-xl"
                    />
                  </Field>
                  <Field label="Location" htmlFor="p-location">
                    <Input
                      id="p-location"
                      value={form.location}
                      onChange={(e) => set("location", e.target.value)}
                      placeholder="Mogadishu, Somalia"
                      className="rounded-xl"
                    />
                  </Field>
                </div>
                <Field
                  label="Long description"
                  htmlFor="p-body"
                  hint="Separate paragraphs with a blank line."
                >
                  <Textarea
                    id="p-body"
                    value={form.body}
                    onChange={(e) => set("body", e.target.value)}
                    rows={8}
                    className="rounded-xl"
                  />
                </Field>
                <Field label="Highlights">
                  <StringListEditor
                    value={form.highlights}
                    onChange={(v) => set("highlights", v)}
                    placeholder="e.g. Cut month-end close from 10 days to 3"
                    addLabel="Add highlight"
                  />
                </Field>
                <Field
                  label="Extra details"
                  hint="Any other facts, e.g. Duration, Team size, Platform. Incomplete rows are dropped."
                >
                  <DetailsEditor
                    value={form.details}
                    onChange={(v) => set("details", v)}
                  />
                </Field>
              </FormSection>

              <FormSection title="Media">
                <Field
                  label="Cover image"
                  htmlFor="p-cover"
                  hint="Upload or paste a URL."
                >
                  <ImageUpload
                    value={form.coverImage}
                    onChange={(v) => set("coverImage", v)}
                  />
                  <Input
                    id="p-cover"
                    value={form.coverImage}
                    onChange={(e) => set("coverImage", e.target.value)}
                    placeholder="…or paste an image URL"
                    className="rounded-xl"
                  />
                </Field>
                <Field label="Gallery" hint="Empty slots are ignored on save.">
                  <GalleryEditor
                    value={form.galleryImages}
                    onChange={(v) => set("galleryImages", v)}
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Icon image URL" htmlFor="p-icon">
                    <Input
                      id="p-icon"
                      value={form.iconUrl}
                      onChange={(e) => set("iconUrl", e.target.value)}
                      placeholder="Optional — small circle on card"
                      className="rounded-xl"
                    />
                  </Field>
                  <Field
                    label="Accent colour"
                    htmlFor="p-accent"
                    hint={accentValid ? "Leave empty for the default." : "Use a hex value like #78d655."}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={pickerColor}
                        onChange={(e) => set("accentColor", e.target.value)}
                        className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border bg-transparent p-1 dark:border-white/10"
                        aria-label="Pick accent colour"
                      />
                      <Input
                        id="p-accent"
                        value={form.accentColor}
                        onChange={(e) => set("accentColor", e.target.value)}
                        placeholder={DEFAULT_ACCENT}
                        className={cn(
                          "rounded-xl font-mono",
                          !accentValid && "border-destructive focus-visible:ring-destructive"
                        )}
                      />
                    </div>
                  </Field>
                </div>
              </FormSection>

              <FormSection title="Visibility">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <Label htmlFor="p-published">Published</Label>
                    <p className="text-xs text-muted-foreground">
                      Drafts are hidden from the website.
                    </p>
                  </div>
                  <Switch
                    id="p-published"
                    checked={form.published}
                    onCheckedChange={(v) => set("published", v)}
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <Label htmlFor="p-featured">Show first on home page</Label>
                    <p className="text-xs text-muted-foreground">
                      The home page shows up to 5 projects and picks these first.
                    </p>
                  </div>
                  <Switch
                    id="p-featured"
                    checked={form.featured}
                    onCheckedChange={(v) => set("featured", v)}
                  />
                </div>
                <Field
                  label="Sort order"
                  htmlFor="p-sort"
                  hint="Lower numbers appear first; with equal numbers, the newest comes first."
                >
                  <Input
                    id="p-sort"
                    type="number"
                    step={1}
                    value={form.sortOrder}
                    onChange={(e) => set("sortOrder", e.target.value)}
                    className="w-32 rounded-xl"
                  />
                </Field>
              </FormSection>
            </div>
          </div>

          <SheetFooter className="flex-row justify-end gap-2 border-t bg-muted/30 px-6 py-4 sm:justify-end">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!form.name.trim() || saveMu.isPending}
              className={ctaClass}
            >
              {saveMu.isPending ? "Saving…" : "Save"}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete project?</AlertDialogTitle>
            <AlertDialogDescription>
              All requests under this project will be removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteId && deleteMu.mutate(deleteId)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
