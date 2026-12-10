import type { Project } from "@/lib/cms-api";
import { getBackendUrl } from "@/lib/site-content";

/** Cache tag for public project fetches (revalidated after dashboard edits). */
export const PROJECTS_TAG = "projects";

export type PublicProject = Project;

/**
 * Server-side: published projects, in dashboard order. Returns null when the
 * backend is missing or unreachable so callers can fall back to built-in copy.
 */
export async function fetchPublicProjects(opts: { featured?: boolean } = {}): Promise<PublicProject[] | null> {
  const base = getBackendUrl();
  if (!base) return null;
  try {
    const res = await fetch(`${base}/public/projects${opts.featured ? "?featured=1" : ""}`, {
      next: { tags: [PROJECTS_TAG], revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as PublicProject[]) : null;
  } catch {
    return null;
  }
}

/** Server-side: one published project, or null if missing/unpublished/unreachable. */
export async function fetchPublicProject(id: string): Promise<PublicProject | null> {
  const base = getBackendUrl();
  if (!base || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const res = await fetch(`${base}/public/projects/${id}`, {
      next: { tags: [PROJECTS_TAG], revalidate: 300 },
    });
    return res.ok ? ((await res.json()) as PublicProject) : null;
  } catch {
    return null;
  }
}

/** Absolute URL for a project image (uploads are absolute already; keep paths as-is). */
export function projectHost(link: string): string {
  try {
    return new URL(link).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}
