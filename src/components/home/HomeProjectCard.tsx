"use client";

import { ExternalLink, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { FeaturedProject } from "@/lib/featured-projects";

type HomeProjectCardProps = {
  project: FeaturedProject;
  onExploreErp?: () => void;
};

function ProjectPreview({ project }: { project: FeaturedProject }) {
  const { preview } = project;
  const Icon = project.icon;

  return (
    <div className="project-preview-shell relative overflow-hidden rounded-t-2xl border-b border-white/[0.06] p-2.5 pb-0">
      <div className="mb-2 flex items-center gap-2 px-1">
        <div className="flex gap-1" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <div className="flex min-w-0 flex-1 items-center rounded-md border border-white/[0.08] bg-black/30 px-2 py-0.5">
          <span className="truncate text-[9px] text-white/45">{project.domain}</span>
        </div>
      </div>

      <div
        className={cn(
          "project-preview-canvas relative aspect-[16/10] overflow-hidden rounded-lg bg-gradient-to-br",
          preview.gradient
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl"
          style={{ backgroundColor: `${preview.accent}33` }}
          aria-hidden
        />

        <div className="relative flex h-full flex-col p-3 sm:p-4">
          <div className="mb-2 flex items-center gap-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${preview.accent}22`, color: preview.accent }}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
            </div>
            <span
              className="text-[8px] font-semibold uppercase tracking-wider sm:text-[9px]"
              style={{ color: preview.accent }}
            >
              {project.tag}
            </span>
          </div>

          <p className="text-left text-sm font-bold leading-tight text-white sm:text-base">
            {preview.headline}
          </p>
          {preview.subline ? (
            <p className="mt-1 text-left text-[10px] text-white/50 sm:text-[11px]">{preview.subline}</p>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-1 pt-3">
            {preview.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-white/10 bg-black/25 px-1.5 py-0.5 text-[8px] font-medium text-white/70 sm:text-[9px]"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="absolute bottom-3 right-3 hidden w-[42%] space-y-1 sm:block">
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-8 rounded-md border border-white/10 bg-black/20" />
            <div className="flex gap-1">
              <div className="h-4 flex-1 rounded bg-white/10" />
              <div className="h-4 flex-1 rounded" style={{ backgroundColor: `${preview.accent}55` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectFooter({
  project,
  onExploreErp,
}: {
  project: FeaturedProject;
  onExploreErp?: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
      <div className="min-w-0 text-left">
        <h3 className="truncate text-base font-semibold text-white sm:text-lg">{project.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/50 sm:text-sm">
          {project.description}
        </p>
      </div>
      <div className="shrink-0 pt-0.5">
        {project.internal ? (
          <Button
            size="sm"
            type="button"
            className="rounded-full bg-[#78d655] text-[#25362c] hover:bg-[#65c247]"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onExploreErp?.();
            }}
          >
            Explore <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        ) : (
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors group-hover:border-[#78d655]/50 group-hover:bg-[#78d655]/10">
            Visit site <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </div>
  );
}

export function HomeProjectCard({ project, onExploreErp }: HomeProjectCardProps) {
  const shellClass = cn(
    "project-card group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1e2d24]/70",
    "transition-all duration-500 hover:-translate-y-1 hover:border-[#78d655]/30",
    "hover:shadow-[0_20px_50px_rgba(0,0,0,0.35),0_0_24px_rgba(120,214,85,0.1)]"
  );

  if (project.internal) {
    return (
      <article className={shellClass}>
        <ProjectPreview project={project} />
        <ProjectFooter project={project} onExploreErp={onExploreErp} />
      </article>
    );
  }

  return (
    <article className={shellClass}>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78d655]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#25362c]"
      >
        <ProjectPreview project={project} />
        <ProjectFooter project={project} />
      </a>
    </article>
  );
}
