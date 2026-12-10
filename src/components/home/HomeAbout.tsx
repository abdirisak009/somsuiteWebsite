"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Compass,
  Database,
  Headphones,
  Network,
  Settings2,
  Shield,
  Wrench,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeAbout.module.css";
import { displayFont } from "./homeFonts";

const pillarIcons: LucideIcon[] = [Compass, Layers, Settings2];
const nodeIcons: LucideIcon[] = [Cloud, Shield, Network, Wrench, Database, Headphones];

/** Seconds for one sweep of the radar; node pulses are timed against it. */
const SWEEP_SECONDS = 9;

/** Fixed precision so server and client render identical coordinates. */
const round = (n: number) => Math.round(n * 1000) / 1000;

type Props = {
  about: HomeContent["about"];
  hub: HomeContent["hubDiagram"];
};

/**
 * "What is Somsuite?" — a dark band with a radar: Somsuite at the centre and
 * every discipline on the ring, lit in turn as the sweep passes.
 */
export function HomeAbout({ about, hub }: Props) {
  const nodes = hub.nodes.filter(Boolean);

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

        <div className={styles.radarWrap}>
          <div
            className={styles.radar}
            role="img"
            aria-label={`${hub.centerLabel}: ${nodes.join(", ")}`}
            style={{ "--sweep": `${SWEEP_SECONDS}s` } as CSSProperties}
          >
            <span className={cn(styles.ring, styles.ringOuter)} aria-hidden />
            <span className={cn(styles.ring, styles.ringMid)} aria-hidden />
            <span className={cn(styles.ring, styles.ringInner)} aria-hidden />
            <span className={styles.crossH} aria-hidden />
            <span className={styles.crossV} aria-hidden />
            <span className={styles.sweep} aria-hidden />

            <span className={styles.core} aria-hidden>
              {hub.centerLabel}
            </span>

            {nodes.map((label, i) => {
              const angle = (i * 360) / nodes.length;
              const rad = (angle * Math.PI) / 180;
              const Icon = nodeIcons[i % nodeIcons.length]!;
              return (
                <span
                  key={`${i}-${label}`}
                  className={styles.node}
                  aria-hidden
                  style={
                    {
                      left: `${round(50 + 46 * Math.sin(rad))}%`,
                      top: `${round(50 - 46 * Math.cos(rad))}%`,
                      "--delay": `${round((angle / 360) * SWEEP_SECONDS)}s`,
                    } as CSSProperties
                  }
                >
                  <Icon className={styles.nodeIcon} strokeWidth={1.8} />
                  {label}
                </span>
              );
            })}
          </div>
        </div>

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
