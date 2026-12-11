"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { displayFont } from "@/components/home/homeFonts";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import { usePageContent } from "@/components/SiteContentProvider";
import projectsContent from "@/content/pages/projects";
import styles from "./Projects.module.css";

/** /projects — every published project (managed in Dashboard → Projects). */
const Projects = ({ portfolio }: { portfolio: Project[] }) => {
  const c = usePageContent("projects", projectsContent);

  return (
    <div className={cn(styles.page, displayFont.variable)}>
      <header className={styles.hero}>
        {c.hero.badge ? <p className={styles.badge}>{c.hero.badge}</p> : null}
        <div className={styles.heroGrid}>
          <h1 className={styles.title}>
            {c.hero.titleStart ? <span>{c.hero.titleStart} </span> : null}
            <span className={styles.titleAccent}>{c.hero.titleHighlight}</span>
          </h1>
          <div className={styles.heroAside}>
            <p className={styles.count}>
              <span className={styles.countNumber}>{portfolio.length}</span>
              {c.hero.countLabel}
            </p>
            {c.hero.subtitle ? <p className={styles.subtitle}>{c.hero.subtitle}</p> : null}
          </div>
        </div>
      </header>

      <section className={styles.body}>
        <ProjectGallery
          projects={portfolio}
          allLabel={c.filterAllLabel}
          viewLabel={c.viewProjectLabel}
          visitLabel={c.visitWebsiteLabel}
          emptyText={c.emptyText}
        />
      </section>

      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>{c.cta.title}</h2>
        {c.cta.subtitle ? <p className={styles.ctaText}>{c.cta.subtitle}</p> : null}
        <div className={styles.ctaActions}>
          <Link href={c.cta.primaryButtonHref || "/contact"} className={styles.primary}>
            {c.cta.primaryButtonText}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {c.cta.secondaryButtonText ? (
            <Link href={c.cta.secondaryButtonHref || "/services"} className={styles.secondary}>
              {c.cta.secondaryButtonText}
            </Link>
          ) : null}
        </div>
      </section>
    </div>
  );
};

export default Projects;
