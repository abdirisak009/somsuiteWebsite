"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Boxes, Cloud, Network, ShieldCheck, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeHero.module.css";
import { displayFont } from "./homeFonts";

/** Icons for the stack, top layer first (aligned by index, cycled for extra layers). */
const layerIcons: LucideIcon[] = [Boxes, ShieldCheck, Cloud, Network];

/** How long each layer stays lit before the next one takes over. */
const CYCLE_MS = 2000;

type Props = {
  hero: HomeContent["hero"];
  onViewModules: () => void;
};

/**
 * Home hero: the offer drawn as an isometric stack — network at the bottom,
 * AsuiteERP on top. Each layer links to its page. The lit layer moves through
 * the stack every two seconds; hovering or focusing one holds it there.
 */
export function HomeHero({ hero, onViewModules }: Props) {
  const layers = hero.layers.length ? hero.layers : [];
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const [still, setStill] = useState(false);
  const visualRef = useRef<HTMLDivElement>(null);
  const count = layers.length;
  const playing = seen && !held && !still && count > 1;
  const current = layers[Math.min(active, count - 1)];

  // Only run while the stack is on screen and the tab is visible.
  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;
    let inView = false;
    const update = () => setSeen(inView && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => {
      inView = !!e?.isIntersecting;
      update();
    }, { threshold: 0.3 });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setStill(mq.matches);
    motion();
    mq.addEventListener("change", motion);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      mq.removeEventListener("change", motion);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % count), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [active, playing, count]);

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
          <div
            ref={visualRef}
            className={styles.visual}
            style={{ "--cycle": `${CYCLE_MS}ms` } as CSSProperties}
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
            }}
          >
            <div className={styles.stage}>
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
                      className={cn(styles.layer, active === i && styles.layerLit, i < active && styles.layerAbove)}
                      style={{ "--level": level } as CSSProperties}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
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

            {count > 1 && (
              <div className={styles.ticks}>
                {layers.map((layer, i) => (
                  <button
                    key={`${i}-${layer.name}`}
                    type="button"
                    className={cn(
                      styles.tick,
                      i === active && (playing ? styles.tickRun : styles.tickOn),
                    )}
                    onClick={() => setActive(i)}
                    aria-label={layer.name}
                    aria-pressed={i === active}
                  >
                    <span key={`${active}-${playing}`} className={styles.tickFill} />
                  </button>
                ))}
              </div>
            )}

            <p className={styles.caption} aria-live={playing ? "off" : "polite"}>
              {current?.description ? (
                <span key={active} className={styles.captionText}>
                  <strong>{current.name}</strong> {current.description}
                </span>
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
