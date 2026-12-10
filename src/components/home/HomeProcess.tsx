"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeProcess.module.css";
import { displayFont } from "./homeFonts";

type Props = { process: HomeContent["process"] };

/**
 * "How we work with you" — the engagement as a timeline. The track fills once
 * when the section scrolls into view, lighting each step in order.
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
      { threshold: 0.35 }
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

        <ol className={styles.timeline}>
          <span className={styles.track} aria-hidden>
            <span className={styles.trackFill} />
          </span>
          {steps.map((step, i) => (
            <li
              key={`${i}-${step.title}`}
              className={styles.step}
              style={{ "--i": i } as CSSProperties}
              aria-label={`${process.stepLabelPrefix} ${i + 1}: ${step.title}`}
            >
              <span className={styles.marker} aria-hidden>
                <span className={styles.dot} />
                <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
