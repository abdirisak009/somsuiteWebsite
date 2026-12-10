"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Boxes, Cloud, Network, ShieldCheck, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeHero.module.css";
import { displayFont } from "./homeFonts";

/** Icons for the stack, top layer first (aligned by index, cycled for extra layers). */
const layerIcons: LucideIcon[] = [Boxes, ShieldCheck, Cloud, Network];

type Props = {
  hero: HomeContent["hero"];
  onViewModules: () => void;
};

/**
 * Home hero: the offer drawn as an isometric stack — network at the bottom,
 * AsuiteERP on top. Each layer links to its page; hovering one shows what it is.
 */
export function HomeHero({ hero, onViewModules }: Props) {
  const layers = hero.layers.length ? hero.layers : [];
  const [active, setActive] = useState<number | null>(null);
  const current = active !== null ? layers[active] : null;

  return (
    <section className={cn(styles.hero, displayFont.variable)}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          {hero.eyebrow ? <p className={styles.eyebrow}>{hero.eyebrow}</p> : null}

          <h1 className={styles.headline}>
            <span className={styles.line}>{hero.titleStart}</span>
            {hero.titleHighlight ? <span className={cn(styles.line, styles.lineAccent)}>{hero.titleHighlight}</span> : null}
          </h1>

          <p className={styles.lead}>
            {[hero.leadStart, hero.leadHighlight, hero.leadEnd].filter(Boolean).join(" ")}
          </p>

          <div className={styles.actions}>
            <Link href={hero.primaryCtaHref || "/contact"} className={styles.primary}>
              {hero.primaryCtaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href={hero.secondaryCtaHref || "/services"} className={styles.secondary}>
              {hero.secondaryCtaLabel}
            </Link>
          </div>

          {hero.stats.length > 0 && (
            <dl className={styles.stats}>
              {hero.stats.map((s, i) => (
                <div key={`${i}-${s.label}`} className={styles.stat}>
                  <dt className={styles.statValue}>{s.value}</dt>
                  <dd className={styles.statLabel}>{s.label}</dd>
                </div>
              ))}
            </dl>
          )}

          {hero.viewModulesLabel ? (
            <button type="button" onClick={onViewModules} className={styles.modulesLink}>
              {hero.viewModulesLabel}
            </button>
          ) : null}
        </div>

        {layers.length > 0 && (
          <div className={styles.visual}>
            <div className={styles.stage} onMouseLeave={() => setActive(null)}>
              <div
                className={styles.scene}
                style={{ "--count": layers.length } as CSSProperties}
              >
                {layers.map((layer, i) => {
                  // i = 0 is the top layer; `level` counts up from the bottom.
                  const level = layers.length - 1 - i;
                  const Icon = layerIcons[i % layerIcons.length]!;
                  return (
                    <Link
                      key={`${i}-${layer.name}`}
                      href={layer.href || "/services"}
                      className={cn(styles.layer, i === 0 && styles.layerTop, active === i && styles.layerActive)}
                      style={{ "--level": level } as CSSProperties}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onBlur={() => setActive(null)}
                      aria-label={layer.description ? `${layer.name}: ${layer.description}` : layer.name}
                    >
                      <span className={styles.face} aria-hidden>
                        <Icon className={styles.faceIcon} strokeWidth={1.6} />
                      </span>
                      <span className={styles.sideFront} aria-hidden />
                      <span className={styles.sideLeft} aria-hidden />
                      <span className={styles.tag} aria-hidden>
                        {layer.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <p className={styles.caption} aria-live="polite">
              {current ? (
                <>
                  <strong>{current.name}</strong> {current.description}
                </>
              ) : (
                hero.stackLabel
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
