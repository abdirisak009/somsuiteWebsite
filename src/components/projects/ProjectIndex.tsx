"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import { projectAccent, projectHref, projectSite } from "@/lib/project-display";
import styles from "./ProjectIndex.module.css";

type Props = {
  projects: Project[];
  viewLabel?: string;
};

/**
 * Portfolio as a work index: large rows on the left, a browser-frame preview of
 * the hovered project on the right (cover image, or its accent colour).
 */
export function ProjectIndex({ projects, viewLabel = "View project" }: Props) {
  const [active, setActive] = useState(0);
  if (projects.length === 0) return null;
  const current = projects[Math.min(active, projects.length - 1)]!;

  return (
    <div className={styles.index}>
      <ul className={styles.rows}>
        {projects.map((p, i) => {
          const site = projectSite(p);
          const href = projectHref(p);
          const external = /^https?:/.test(href);
          return (
            <li key={p.id} style={{ "--accent": projectAccent(p) } as CSSProperties}>
              <Link
                href={href}
                className={cn(styles.row, i === active && styles.rowActive)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className={styles.rowMain}>
                  <span className={styles.name}>{p.name}</span>
                  <span className={styles.meta}>
                    {[p.badge || p.category?.name, p.year].filter(Boolean).join(", ")}
                  </span>
                </span>
                {p.description ? <span className={styles.rowDesc}>{p.description}</span> : null}
                <span className={styles.site}>{site}</span>
                <ArrowUpRight className={styles.arrow} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>

      <aside className={styles.previewCol} aria-hidden>
        <div className={styles.sticky}>
          <div
            key={current.id}
            className={styles.frame}
            style={{ "--accent": projectAccent(current) } as CSSProperties}
          >
            <div className={styles.frameBar}>
              <span className={styles.dots}>
                <span />
                <span />
                <span />
              </span>
              <span className={styles.address}>{projectSite(current) || current.name}</span>
            </div>
            <div className={styles.screen}>
              {current.coverImage ? (
                <img src={current.coverImage} alt="" className={styles.cover} />
              ) : (
                <div className={styles.poster}>
                  <span className={styles.posterName}>{current.name}</span>
                  {current.tags.length > 0 && (
                    <span className={styles.chips}>
                      {current.tags.slice(0, 4).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div key={`${current.id}-text`} className={styles.previewText}>
            <p className={styles.previewDesc}>{current.description}</p>
            <span className={styles.previewLink}>
              {viewLabel}
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
