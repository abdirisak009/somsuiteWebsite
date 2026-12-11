"use client";

import Link from "next/link";
import { ArrowRight, Compass, Layers, Settings2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeAbout.module.css";
import { displayFont } from "./homeFonts";
import { HomeErpDemo } from "./HomeErpDemo";

const pillarIcons: LucideIcon[] = [Compass, Layers, Settings2];

type Props = {
  about: HomeContent["about"];
};

/**
 * "What is Somsuite?": the introduction beside a working AsuiteERP dashboard;
 * the three ways we work sit below.
 */
export function HomeAbout({ about }: Props) {
  return (
    <section className={cn(styles.band, displayFont.variable)}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          {about.eyebrow ? <p className={styles.eyebrow}>{about.eyebrow}</p> : null}
          <h2 className={styles.title}>
            {about.titleStart ? <span>{about.titleStart} </span> : null}
            <span className={styles.titleAccent}>{about.titleHighlight}</span>
            {about.titleEnd ? <span> {about.titleEnd}</span> : null}
          </h2>
          <p className={styles.subtitle}>{about.subtitle}</p>
          {about.ctaLabel ? (
            <Link href={about.ctaHref || "/about"} className={styles.cta}>
              {about.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          ) : null}
        </div>

        {about.erpDemo ? <HomeErpDemo demo={about.erpDemo} /> : null}

        {about.pillars.length > 0 && (
          <ul className={styles.pillars}>
            {about.pillars.map((p, i) => {
              const Icon = pillarIcons[i % pillarIcons.length]!;
              return (
                <li key={`${i}-${p.title}`} className={styles.pillar}>
                  <Icon className={styles.pillarIcon} strokeWidth={1.6} aria-hidden />
                  <h3 className={styles.pillarTitle}>{p.title}</h3>
                  <p className={styles.pillarBody}>{p.body}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
