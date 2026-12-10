/**
 * Editable marketing-site content.
 *
 * Each public page keeps its built-in copy as a typed `defaults` object (see
 * `src/content/pages`). Admins edit overrides in the dashboard; those are saved
 * on the Django backend (`/site-content/<key>`) and deep-merged over the
 * defaults at render time, so a page always renders even with no backend.
 */

export type SiteContentMap = Record<string, unknown>;

/** Django backend origin, or null when the site runs without one. */
export function getBackendUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_CMS_API_URL?.trim();
  return raw ? raw.replace(/\/+$/, "") : null;
}

/** Cache tag for the server-side content fetch (revalidated after a save). */
export const SITE_CONTENT_TAG = "site-content";

/** Server-side: fetch every page's saved overrides. Never throws. */
export async function fetchAllSiteContent(): Promise<SiteContentMap> {
  const base = getBackendUrl();
  if (!base) return {};
  try {
    const res = await fetch(`${base}/public/site-content`, {
      next: { tags: [SITE_CONTENT_TAG], revalidate: 300 },
    });
    if (!res.ok) return {};
    const json = (await res.json()) as unknown;
    return json && typeof json === "object" && !Array.isArray(json)
      ? (json as SiteContentMap)
      : {};
  } catch {
    return {};
  }
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * Overlay `override` on `defaults`, keeping the defaults' shape:
 * objects merge key by key, arrays are replaced whole (so admins can add or
 * remove items), and a value whose type does not match the default is ignored.
 * Array items are merged against the default item at the same index (or the
 * first default item), so new items still get every field.
 */
export function mergeContent<T>(defaults: T, override: unknown): T {
  if (override === undefined || override === null) return defaults;

  if (Array.isArray(defaults)) {
    if (!Array.isArray(override)) return defaults;
    const template = defaults[0];
    return override.map((item, i) => {
      const base = i < defaults.length ? defaults[i] : template;
      return base === undefined ? item : mergeContent(base, item);
    }) as T;
  }

  if (isPlainObject(defaults)) {
    if (!isPlainObject(override)) return defaults;
    const out: Record<string, unknown> = { ...defaults };
    for (const key of Object.keys(defaults)) {
      out[key] = mergeContent((defaults as Record<string, unknown>)[key], override[key]);
    }
    return out as T;
  }

  return typeof override === typeof defaults ? (override as T) : defaults;
}

function deepEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/**
 * The part of `value` that differs from `defaults` — what the dashboard saves,
 * so untouched fields keep following the built-in copy. Arrays are stored
 * whole when they differ at all. Returns undefined when nothing changed.
 */
export function diffContent(defaults: unknown, value: unknown): unknown {
  if (isPlainObject(defaults) && isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(defaults)) {
      const d = diffContent(defaults[key], value[key]);
      if (d !== undefined) out[key] = d;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return deepEqual(defaults, value) ? undefined : value;
}
