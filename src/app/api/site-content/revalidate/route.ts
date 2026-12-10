import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getBackendUrl, SITE_CONTENT_TAG } from "@/lib/site-content";
import { PROJECTS_TAG } from "@/lib/public-projects";

/**
 * Called by the dashboard after saving page content or projects so visitors see the edit
 * immediately instead of after the cache window. The caller's CMS token is
 * checked against the backend first.
 */
export async function POST(request: Request) {
  const base = getBackendUrl();
  const auth = request.headers.get("authorization");
  if (!base || !auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const me = await fetch(`${base}/auth/me`, {
    headers: { authorization: auth },
    cache: "no-store",
  }).catch(() => null);
  if (!me?.ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidateTag(SITE_CONTENT_TAG);
  revalidateTag(PROJECTS_TAG);
  return NextResponse.json({ revalidated: true });
}
