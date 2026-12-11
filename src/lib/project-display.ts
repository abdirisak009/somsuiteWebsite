import type { Project } from "@/lib/cms-api";

/** Display helpers shared by the project index (client) and project page (server). */

const DEFAULT_ACCENT = "#78d655";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Detail page for backend projects; the live link for built-in fallbacks. */
export function projectHref(p: Project): string {
  return UUID.test(p.id) ? `/projects/${p.id}` : projectUrl(p) || "/projects";
}

/** The project link, with https:// added when only a domain was typed. */
export function projectUrl(p: Project): string {
  const link = p.projectLink?.trim() ?? "";
  if (!link || /^(https?:\/\/|\/)/i.test(link)) return link;
  return /^[\w-]+(\.[\w-]+)+([/:?#].*)?$/.test(link) ? `https://${link}` : "";
}

/** The project's own website, or "" when it has none. */
export function projectLiveUrl(p: Project): string {
  const url = projectUrl(p);
  return /^https?:/i.test(url) ? url : "";
}

/** First paragraph of the description, for cards and page leads. */
export function projectIntro(p: Project): string {
  return (p.description ?? "").trim().split(/\n\s*\n/)[0]!.trim();
}

/** Short facts for cards: kind of project, year, place. */
export function projectFacts(p: Project): string[] {
  const all = [p.badge || p.category?.name, p.year, p.location].map((f) => (f ?? "").trim());
  return [...new Set(all.filter(Boolean))];
}

export function projectSite(p: Project): string {
  const fromDetails = p.details?.find((d) => /web|site|url|domain/i.test(d.label))?.value;
  if (fromDetails) return fromDetails;
  try {
    return new URL(projectUrl(p)).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function projectAccent(p: Project): string {
  return /^#[0-9a-f]{3,8}$/i.test(p.accentColor ?? "") ? p.accentColor! : DEFAULT_ACCENT;
}
