"use client";

import { createContext, useContext, useMemo } from "react";
import { mergeContent, type SiteContentMap } from "@/lib/site-content";

const SiteContentContext = createContext<SiteContentMap>({});

export function SiteContentProvider({
  content,
  children,
}: {
  content: SiteContentMap;
  children: React.ReactNode;
}) {
  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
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
