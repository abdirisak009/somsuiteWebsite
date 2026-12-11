import { normalizeText } from "@/lib/content-preview";

type Leaf = { path: string; value: string };

function leaves(value: unknown, path = "", out: Leaf[] = []): Leaf[] {
  if (typeof value === "string") out.push({ path, value: normalizeText(value) });
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) leaves(v, path ? `${path}.${k}` : k, out);
  }
  return out;
}

/**
 * Path of the field that a clicked piece of the page comes from, or null.
 * `texts` runs from the clicked element outwards; an exact match nearest to the
 * click wins, then the longest field contained in (or containing) the text.
 */
export function findContentPath(doc: unknown, texts: string[], image?: string): string | null {
  const all = leaves(doc).filter((l) => l.value);
  if (image) {
    const hit = all.find((l) => l.value === image);
    if (hit) return hit.path;
  }
  const isCopy = (l: Leaf) => !/(href|url|image|src)$/i.test(l.path);
  const copy = all.filter(isCopy);
  for (const text of texts) {
    const lower = text.toLowerCase();
    const hit = copy.find((l) => l.value.toLowerCase() === lower);
    if (hit) return hit.path;
  }
  for (const text of texts) {
    const lower = text.toLowerCase();
    const hits = copy
      .filter((l) => {
        const v = l.value.toLowerCase();
        return v.length > 2 && (lower.includes(v) || (lower.length > 2 && v.includes(lower)));
      })
      .sort((a, b) => b.value.length - a.value.length);
    if (hits[0]) return hits[0].path;
  }
  return null;
}
