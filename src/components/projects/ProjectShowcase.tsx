"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import { projectFacts, projectHref, projectIntro, projectLiveUrl } from "@/lib/project-display";
import { ProjectSlab } from "./ProjectSlab";
import styles from "./ProjectShowcase.module.css";

type Props = {
  projects: Project[];
  viewLabel: string;
  visitLabel: string;
};

/** How long each project stays in front. */
const AUTOPLAY_MS = 2000;

/** Where a slab stands: 0 in front, negative to the left, positive to the right. */
function place(i: number, active: number, n: number): number {
  let d = i - active;
  if (n > 2) {
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
  }
  return d;
}

/**
 * Home page portfolio: the projects' websites standing on a 3D stage, one in
 * front. A single project stands beside its description instead.
 */
export function ProjectShowcase({ projects, viewLabel, visitLabel }: Props) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false); // mouse over it or keyboard inside it
  const [seen, setSeen] = useState(false); // on screen and the tab is open
  const [still, setStill] = useState(false); // visitor prefers no motion
  const n = projects.length;
  const active = Math.min(index, Math.max(n - 1, 0));
  const playing = n > 1 && seen && !held && !still;

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = root.current;
    if (!el) return;
    let onScreen = false;
    const update = () => setSeen(onScreen && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      update();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [n]);

  // Next project after a pause; choosing one by hand restarts the wait.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (Math.min(i, n - 1) + 1) % n), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [playing, active, n]);

  if (n === 0) return null;
  const current = projects[active]!;
  const go = (step: number) => setIndex((active + step + n) % n);

  if (n === 1) {
    return (
      <div className={styles.solo}>
        <ProjectSlab project={current} angled="left">
          <Link href={projectHref(current)} className={styles.hit} tabIndex={-1} aria-hidden />
        </ProjectSlab>
        <ProjectInfo project={current} viewLabel={viewLabel} visitLabel={visitLabel} />
      </div>
    );
  }

  return (
    <div
      ref={root}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      <div
        className={styles.stage}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const from = touchX.current;
          const to = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (from === null || to === undefined || Math.abs(to - from) < 45) return;
          go(to < from ? 1 : -1);
        }}
      >
        {projects.map((p, i) => {
          const d = place(i, active, n);
          const front = d === 0;
          return (
            <div
              key={p.id}
              className={cn(
                styles.spot,
                d === -1 && styles.left,
                d === 1 && styles.right,
                d < -1 && styles.farLeft,
                d > 1 && styles.farRight
              )}
              style={{ zIndex: 10 - Math.abs(d) }}
            >
              <ProjectSlab project={p} interactive={front}>
                {front ? (
                  <Link href={projectHref(p)} className={styles.hit} tabIndex={-1} aria-hidden />
                ) : (
                  <button
                    type="button"
                    className={styles.hit}
                    onClick={() => setIndex(i)}
                    tabIndex={-1}
                    aria-hidden
                  />
                )}
              </ProjectSlab>
            </div>
          );
        })}
      </div>

      <div className={styles.controls} role="group" aria-label="Choose a project">
        {/* Fills up while the current project is in front. */}
        <span
          key={active}
          className={cn(styles.timer, playing && styles.timerRunning)}
          style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
          aria-hidden
        />
        <button type="button" className={styles.step} onClick={() => go(-1)} aria-label="Previous project">
          <ArrowLeft aria-hidden />
        </button>
        <span className={styles.position}>
          {active + 1} / {n}
        </span>
        <div className={styles.names}>
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={cn(styles.pick, i === active && styles.pickActive)}
              aria-pressed={i === active}
              onClick={() => setIndex(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
        <button type="button" className={styles.step} onClick={() => go(1)} aria-label="Next project">
          <ArrowRight aria-hidden />
        </button>
      </div>

      <div className={styles.below} aria-live={playing ? "off" : "polite"}>
        <ProjectInfo key={current.id} project={current} viewLabel={viewLabel} visitLabel={visitLabel} />
      </div>
    </div>
  );
}

function ProjectInfo({
  project,
  viewLabel,
  visitLabel,
}: {
  project: Project;
  viewLabel: string;
  visitLabel: string;
}) {
  const live = projectLiveUrl(project);
  const facts = projectFacts(project);
  const intro = projectIntro(project);
  return (
    <div className={styles.info}>
      <div>
        <h3 className={styles.name}>{project.name}</h3>
        {facts.length > 0 && (
          <ul className={styles.facts}>
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
      </div>
      <div>
        {intro ? <p className={styles.desc}>{intro}</p> : null}
        <div className={styles.actions}>
          {live ? (
            <a href={live} target="_blank" rel="noreferrer" className={styles.visit}>
              {visitLabel}
              <ArrowUpRight aria-hidden />
            </a>
          ) : null}
          <Link href={projectHref(project)} className={styles.view}>
            {viewLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
