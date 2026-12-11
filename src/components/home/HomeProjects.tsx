"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import type { HomeContent } from "@/content/pages/home";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import styles from "./HomeProjects.module.css";
import { displayFont } from "./homeFonts";

type Props = {
  content: HomeContent["projects"];
  projects: Project[];
  /** All published projects, for the explore button's count. */
  total: number;
};

/** "Our projects": header plus the 3D showcase (managed in Dashboard → Projects). */
export function HomeProjects({ content, projects, total }: Props) {
  if (projects.length === 0) return null;
  return (
    <section className={cn(styles.section, displayFont.variable)}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            {content.eyebrow ? <p className={styles.eyebrow}>{content.eyebrow}</p> : null}
            <h2 className={styles.title}>
              {content.titleStart ? <span>{content.titleStart} </span> : null}
              <span className={styles.titleAccent}>{content.titleHighlight}</span>
              {content.titleEnd ? <span> {content.titleEnd}</span> : null}
            </h2>
          </div>
          {content.subtitle ? <p className={styles.subtitle}>{content.subtitle}</p> : null}
        </header>

        <ProjectShowcase
          projects={projects}
          viewLabel={content.viewProjectLabel}
          visitLabel={content.visitWebsiteLabel}
        />

        {content.viewAllLabel ? (
          <Link href={content.viewAllHref || "/projects"} className={styles.explore}>
            <span>
              {content.viewAllLabel}
              {total > 0 ? <span className={styles.exploreCount}>{total}</span> : null}
            </span>
            <ArrowRight className={styles.exploreArrow} aria-hidden />
          </Link>
        ) : null}
      </div>
    </section>
  );
}
