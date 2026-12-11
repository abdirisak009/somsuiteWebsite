"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { normalizeText, type PreviewMessage } from "@/lib/content-preview";
import { mergeContent, type SiteContentMap } from "@/lib/site-content";

const SiteContentContext = createContext<SiteContentMap>({});

export function SiteContentProvider({
  content,
  children,
}: {
  content: SiteContentMap;
  children: React.ReactNode;
}) {
  const draft = usePreviewDraft();
  const value = useMemo(() => (draft ? { ...content, ...draft } : content), [content, draft]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

/**
 * Inside the dashboard's preview frame, show the unsaved content it sends and
 * report what is clicked. Does nothing for normal visitors.
 */
function usePreviewDraft(): SiteContentMap | null {
  const [draft, setDraft] = useState<SiteContentMap | null>(null);

  useEffect(() => {
    if (window.parent === window) return;
    const origin = window.location.origin;
    const send = (message: PreviewMessage) => window.parent.postMessage(message, origin);

    const onMessage = (e: MessageEvent<PreviewMessage>) => {
      if (e.origin !== origin || e.source !== window.parent) return;
      if (e.data?.type !== "somsuite:preview-content") return;
      document.documentElement.setAttribute("data-content-preview", "");
      setDraft(e.data.content);
      if (e.data.scrollTo === "bottom") {
        requestAnimationFrame(() => window.scrollTo(0, document.documentElement.scrollHeight));
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!document.documentElement.hasAttribute("data-content-preview")) return;
      const target = e.target as Element | null;
      if (!target?.closest) return;
      if (target.closest("a, [type=submit]")) e.preventDefault(); // stay on the page being edited

      const texts: string[] = [];
      for (let el: Element | null = target, i = 0; el && i < 4; el = el.parentElement, i++) {
        const text = normalizeText(el.textContent ?? "");
        if (text && text.length < 1500 && !texts.includes(text)) texts.push(text);
      }
      const img = target.closest("img") ?? (texts.length === 0 ? target.querySelector("img") : null);
      const inMain = target.closest("main");
      send({
        type: "somsuite:preview-pick",
        texts,
        image: img ? originalSrc(img) : undefined,
        area: inMain ? "page" : target.closest("footer") ? "footer" : target.closest("header, nav") ? "header" : "page",
      });
    };

    window.addEventListener("message", onMessage);
    document.addEventListener("click", onClick, true);
    send({ type: "somsuite:preview-ready" });
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return draft;
}

/** The address as it is stored, not Next's resized copy of it. */
function originalSrc(img: HTMLImageElement): string {
  const url = new URL(img.currentSrc || img.src, window.location.origin);
  const original = url.searchParams.get("url");
  if (url.pathname === "/_next/image" && original) return original;
  return url.origin === window.location.origin ? url.pathname : url.href;
}

/**
 * A page's content: its built-in `defaults` with any dashboard edits merged on top.
 * `key` must match the page's entry in `src/content/registry.ts`.
 */
export function usePageContent<T>(key: string, defaults: T): T {
  const all = useContext(SiteContentContext);
  const override = all[key];
  return useMemo(() => mergeContent(defaults, override), [defaults, override]);
}
