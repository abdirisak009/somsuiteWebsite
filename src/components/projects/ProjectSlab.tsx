"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/cms-api";
import { projectAccent, projectSite } from "@/lib/project-display";
import styles from "./ProjectSlab.module.css";

type Props = {
  project: Project;
  className?: string;
  /** Turned away when nobody is pointing at it. */
  angled?: "left" | "right";
  /** Off for slabs standing in the background. */
  interactive?: boolean;
  /** Link or button laid over the face. */
  children?: ReactNode;
};

/**
 * A project's website as a solid 3D screen: the cover image on the front, its
 * accent colour on the edges. Leans towards the mouse.
 */
export function ProjectSlab({ project, className, angled, interactive = true, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !interactive || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    const y = Math.min(1, Math.max(0, (e.clientY - box.top) / box.height));
    el.style.setProperty("--px", (x * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (y * 2 - 1).toFixed(3));
    el.dataset.live = "";
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--px");
    el.style.removeProperty("--py");
    delete el.dataset.live;
  };

  return (
    <div
      className={cn(styles.scene, angled === "left" && styles.angled, angled === "right" && styles.angledBack, className)}
      style={{ "--accent": projectAccent(project) } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div ref={ref} className={styles.slab}>
        <span className={cn(styles.layer, styles.layer3)} aria-hidden />
        <span className={cn(styles.layer, styles.layer2)} aria-hidden />
        <span className={cn(styles.layer, styles.layer1)} aria-hidden />
        <div className={styles.face}>
          <div className={styles.bar} aria-hidden>
            <span className={styles.dots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.address}>{projectSite(project) || project.name}</span>
          </div>
          <div className={styles.screen}>
            {project.coverImage ? (
              <img src={project.coverImage} alt="" className={styles.cover} draggable={false} />
            ) : (
              <div className={styles.poster} aria-hidden>
                <span className={styles.posterName}>{project.name}</span>
              </div>
            )}
          </div>
          <span className={styles.sheen} aria-hidden />
          {children}
        </div>
      </div>
      <span className={styles.floor} aria-hidden />
    </div>
  );
}
