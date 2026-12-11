/**
 * Messages between the dashboard's page editor and the website shown in its
 * preview frame. Both sides are the same origin and check it.
 */
import type { SiteContentMap } from "@/lib/site-content";

/** Editor → website: show this unsaved content. */
export type PreviewContentMessage = {
  type: "somsuite:preview-content";
  content: SiteContentMap;
  scrollTo?: "bottom";
};

/** Website → editor: the page has loaded and is listening. */
export type PreviewReadyMessage = { type: "somsuite:preview-ready" };

/** Website → editor: something on the page was clicked. */
export type PreviewPickMessage = {
  type: "somsuite:preview-pick";
  /** Text of the clicked element, then of its nearest parents. */
  texts: string[];
  image?: string;
  area: "header" | "footer" | "page";
};

export type PreviewMessage = PreviewContentMessage | PreviewReadyMessage | PreviewPickMessage;

export const normalizeText = (s: string) => s.replace(/\s+/g, " ").trim();
