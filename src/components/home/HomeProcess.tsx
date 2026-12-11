"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, LifeBuoy, Rocket, Search, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeProcess.module.css";
import { displayFont } from "./homeFonts";

type Props = { process: HomeContent["process"] };

const stepIcons: LucideIcon[] = [Search, Rocket, LifeBuoy];

/**
 * "How we work with you": the engagement as one panel of connected steps,
 * each with what the client receives. A green line runs across the top once
 * the section scrolls into view, lighting each step in order.
 */
export function HomeProcess({ process }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const steps = process.steps;

  return (
    <section
      ref={ref}
      className={cn(styles.section, displayFont.variable, inView && styles.inView)}
      style={{ "--steps": Math.max(steps.length, 1) } as CSSProperties}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            {process.eyebrow ? <p className={styles.eyebrow}>{process.eyebrow}</p> : null}
            <h2 className={styles.title}>
              {process.titleStart ? <span>{process.titleStart} </span> : null}
              <span className={styles.titleAccent}>{process.titleHighlight}</span>
              {process.titleEnd ? <span> {process.titleEnd}</span> : null}
            </h2>
          </div>
          {process.subtitle ? <p className={styles.subtitle}>{process.subtitle}</p> : null}
        </header>

        <div className={styles.panel}>
          <span className={styles.progress} aria-hidden>
            <span className={styles.progressFill} />
          </span>

          <ol className={styles.steps}>
            {steps.map((step, i) => {
              const Icon = stepIcons[i % stepIcons.length]!;
              const deliverables = (step.deliverables ?? []).filter(Boolean);
              return (
                <li key={`${i}-${step.title}`} className={styles.step} style={{ "--i": i } as CSSProperties}>
                  <div className={styles.stepHead}>
                    <span className={styles.icon} aria-hidden>
                      <Icon strokeWidth={1.8} />
                    </span>
                    <span className={styles.stepNumber}>
                      {process.stepLabelPrefix} {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>

                  {deliverables.length > 0 && (
                    <div className={styles.gets}>
                      {process.deliverablesLabel ? (
                        <p className={styles.getsLabel}>{process.deliverablesLabel}</p>
                      ) : null}
                      <ul className={styles.getsList}>
                        {deliverables.map((d, j) => (
                          <li key={`${j}-${d}`}>
                            <Check className={styles.check} strokeWidth={2.4} aria-hidden />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {i < steps.length - 1 ? (
                    <span className={styles.joint} aria-hidden>
                      <ChevronRight />
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>

          {process.ctaLabel ? (
            <div className={styles.foot}>
              {process.ctaText ? <p className={styles.footText}>{process.ctaText}</p> : null}
              <Link href={process.ctaHref || "/contact"} className={styles.footLink}>
                {process.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
