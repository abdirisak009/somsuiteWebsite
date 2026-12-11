import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { fetchPublicProject } from "@/lib/public-projects";
import { projectAccent, projectIntro, projectSite, projectUrl } from "@/lib/project-display";
import projectsContent from "@/content/pages/projects";
import siteContent from "@/content/pages/site";
import { fetchAllSiteContent, mergeContent } from "@/lib/site-content";
import { displayFont } from "@/components/home/homeFonts";
import { cn } from "@/lib/utils";
import styles from "./project.module.css";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = await fetchPublicProject((await params).id);
  const site = mergeContent(siteContent, (await fetchAllSiteContent())["site"]);
  if (!project) return { title: `${site.notFoundPage.title} | ${site.browserTitle}` };
  return {
    title: `${project.name} | ${site.browserTitle}`,
    description: project.description || undefined,
    openGraph: project.coverImage ? { images: [project.coverImage] } : undefined,
  };
}

export default async function ProjectPage({ params }: Params) {
  const project = await fetchPublicProject((await params).id);
  if (!project) notFound();
  const c = mergeContent(projectsContent, (await fetchAllSiteContent())["projects"]).projectPage;

  const site = projectSite(project);
  const link = projectUrl(project);
  const intro = projectIntro(project);
  const external = /^https?:/.test(link);
  const paragraphs = (project.body || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const facts = [
    { label: c.clientLabel, value: project.clientName },
    { label: c.yearLabel, value: project.year },
    { label: c.locationLabel, value: project.location },
    { label: c.categoryLabel, value: project.category?.name },
    { label: c.typeLabel, value: project.displayType },
    ...(project.details ?? []),
  ].filter((f): f is { label: string; value: string } => Boolean(f.label && f.value));

  return (
    <article
      className={cn(styles.page, displayFont.variable)}
      style={{ "--accent": projectAccent(project) } as React.CSSProperties}
    >
      <header className={styles.header}>
        <Link href="/projects" className={styles.back}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {c.backLabel}
        </Link>
        {project.badge ? <p className={styles.badge}>{project.badge}</p> : null}
        <h1 className={styles.title}>{project.name}</h1>
        {intro ? <p className={styles.lead}>{intro}</p> : null}
        {link ? (
          <a
            href={link}
            className={styles.visit}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {external ? `${c.visitLabel} ${site}`.trim() : c.openLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
      </header>

      <div className={styles.frame}>
        <div className={styles.frameBar} aria-hidden>
          <span className={styles.dots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.address}>{site || project.name}</span>
        </div>
        {project.coverImage ? (
          <img src={project.coverImage} alt={`${project.name} screenshot`} className={styles.cover} />
        ) : (
          <div className={styles.poster} aria-hidden>
            <span>{project.name}</span>
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.story}>
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : project.description ? (
            <p>{project.description}</p>
          ) : null}

          {(project.highlights?.length ?? 0) > 0 && (
            <>
              <h2 className={styles.subhead}>{c.highlightsHeading}</h2>
              <ul className={styles.highlights}>
                {project.highlights!.map((h, i) => (
                  <li key={i}>
                    <Check className={styles.check} aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
            </>
          )}

          {project.tags.length > 0 && (
            <ul className={styles.tags} aria-label="Tags">
              {project.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>

        {facts.length > 0 && (
          <dl className={styles.facts}>
            {facts.map((f, i) => (
              <div key={i}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {project.galleryImages.length > 0 && (
        <section className={styles.gallery} aria-label="Gallery">
          {project.galleryImages.map((src, i) => (
            <img key={i} src={src} alt={`${project.name} image ${i + 1}`} loading="lazy" />
          ))}
        </section>
      )}
    </article>
  );
}
