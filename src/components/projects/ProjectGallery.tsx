"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import { projectFacts, projectHref, projectIntro, projectLiveUrl } from "@/lib/project-display";
import { ProjectSlab } from "./ProjectSlab";
import styles from "./ProjectGallery.module.css";

type Props = {
  projects: Project[];
  allLabel: string;
  viewLabel: string;
  visitLabel: string;
  emptyText: string;
};

/** Filter group: the category set in Dashboard → Projects (badges are per-project labels). */
function groupOf(p: Project): string {
  return (p.category?.name || "").trim();
}

/**
 * Every published project as a 3D screen with its website link. Filters appear once
 * projects use two or more categories. Every third one spans
 * the full width, with its text beside it.
 */
export function ProjectGallery({ projects, allLabel, viewLabel, visitLabel, emptyText }: Props) {
  const [filter, setFilter] = useState<string | null>(null);

  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      const g = groupOf(p);
      if (g) counts.set(g, (counts.get(g) ?? 0) + 1);
    }
    return [...counts.entries()];
  }, [projects]);

  const shown = filter ? projects.filter((p) => groupOf(p) === filter) : projects;

  return (
    <div className={styles.gallery}>
      {groups.length > 1 && (
        <div className={styles.filters} role="group" aria-label="Filter projects">
          <FilterButton active={filter === null} onClick={() => setFilter(null)} label={allLabel} count={projects.length} />
          {groups.map(([g, n]) => (
            <FilterButton key={g} active={filter === g} onClick={() => setFilter(g)} label={g} count={n} />
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className={styles.empty}>{emptyText}</p>
      ) : (
        <ul className={styles.grid}>
          {shown.map((p, i) => {
            const href = projectHref(p);
            const live = projectLiveUrl(p);
            const facts = projectFacts(p);
            const intro = projectIntro(p);
            return (
              <li key={p.id} className={cn(styles.item, i % 3 === 0 && styles.itemWide)}>
                <ProjectSlab project={p} angled={i % 3 === 2 ? "right" : "left"}>
                  <Link href={href} className={styles.hit} tabIndex={-1} aria-hidden />
                </ProjectSlab>

                <div className={styles.info}>
                  <div>
                    <h2 className={styles.name}>
                      <Link href={href}>{p.name}</Link>
                    </h2>
                    {facts.length > 0 && (
                      <ul className={styles.facts}>
                        {facts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    {intro ? <p className={styles.desc}>{intro}</p> : null}
                    <div className={styles.actions}>
                      {live ? (
                        <a href={live} target="_blank" rel="noreferrer" className={styles.visit}>
                          {visitLabel}
                          <ArrowUpRight aria-hidden />
                        </a>
                      ) : null}
                      <Link href={href} className={styles.view}>
                        {viewLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(styles.filter, active && styles.filterActive)}
    >
      {label}
      <span className={styles.filterCount}>{count}</span>
    </button>
  );
}
