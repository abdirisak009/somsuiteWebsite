import type { Project } from "@/lib/cms-api";

/** Display helpers shared by the project index (client) and project page (server). */

const DEFAULT_ACCENT = "#78d655";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Detail page for backend projects; the live link for built-in fallbacks. */
export function projectHref(p: Project): string {
  return UUID.test(p.id) ? `/projects/${p.id}` : p.projectLink || "/projects";
}

export function projectSite(p: Project): string {
  const fromDetails = p.details?.find((d) => /web|site|url|domain/i.test(d.label))?.value;
  if (fromDetails) return fromDetails;
  try {
    return new URL(p.projectLink).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function projectAccent(p: Project): string {
  return /^#[0-9a-f]{3,8}$/i.test(p.accentColor ?? "") ? p.accentColor! : DEFAULT_ACCENT;
}
