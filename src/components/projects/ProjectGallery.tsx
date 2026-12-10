"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import { projectAccent, projectHref, projectSite } from "@/lib/project-display";
import styles from "./ProjectGallery.module.css";

type Props = {
  projects: Project[];
  allLabel: string;
  viewLabel: string;
  emptyText: string;
};

/** Filter group: the category set in Dashboard → Projects (badges are per-project labels). */
function groupOf(p: Project): string {
  return (p.category?.name || "").trim();
}

/**
 * Every published project as large browser-frame cards. Filters appear once
 * projects use two or more categories. Every third card spans the full width.
 */
export function ProjectGallery({ projects, allLabel, viewLabel, emptyText }: Props) {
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
            const external = /^https?:/.test(href);
            const site = projectSite(p);
            return (
              <li
                key={p.id}
                className={cn(styles.item, i % 3 === 0 && styles.itemWide)}
                style={{ "--accent": projectAccent(p) } as CSSProperties}
              >
                <Link
                  href={href}
                  className={styles.card}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className={styles.frame}>
                    <span className={styles.frameBar} aria-hidden>
                      <span className={styles.dots}>
                        <span />
                        <span />
                        <span />
                      </span>
                      <span className={styles.address}>{site || p.name}</span>
                    </span>
                    <span className={styles.screen}>
                      {p.coverImage ? (
                        <img src={p.coverImage} alt="" className={styles.cover} loading="lazy" />
                      ) : (
                        <span className={styles.poster} aria-hidden>
                          <span className={styles.posterName}>{p.name}</span>
                          {p.tags.length > 0 && (
                            <span className={styles.chips}>
                              {p.tags.slice(0, 4).map((t) => (
                                <span key={t}>{t}</span>
                              ))}
                            </span>
                          )}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className={styles.info}>
                    <span className={styles.titleRow}>
                      <span className={styles.name}>{p.name}</span>
                      <ArrowUpRight className={styles.arrow} aria-hidden />
                    </span>
                    <span className={styles.meta}>
                      {[p.badge || groupOf(p), p.year, site].filter(Boolean).join("  /  ")}
                    </span>
                    {p.description ? <span className={styles.desc}>{p.description}</span> : null}
                    <span className={styles.srOnly}>{viewLabel}</span>
                  </span>
                </Link>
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
