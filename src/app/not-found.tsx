"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePageContent } from "@/components/SiteContentProvider";
import siteContent from "@/content/pages/site";

export default function NotFound() {
  const c = usePageContent("site", siteContent).notFoundPage;
  return (
    <div className="somsuite-page-bg flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md space-y-4 text-center">
        <h1 className="text-4xl font-bold">{c.title}</h1>
        <p className="text-lg text-foreground-muted">{c.text}</p>
        <Button asChild>
          <Link href={c.buttonHref || "/"}>{c.buttonLabel}</Link>
        </Button>
      </div>
    </div>
  );
}
