"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Cable,
  Check,
  Compass,
  Gauge,
  Globe,
  LifeBuoy,
  Monitor,
  Router,
  Server,
  ShieldCheck,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePageContent } from "@/components/SiteContentProvider";
import servicesNetworkingContent from "@/content/pages/services-networking";
import { displayFont } from "@/components/home/homeFonts";
import styles from "./Networking.module.css";

/** Icons for the service list, by position (cycled if more items are added). */
const serviceIcons: LucideIcon[] = [Compass, Cable, ShieldCheck, Activity, Gauge, LifeBuoy];

/** Diagram nodes, in the order of `diagram.nodes`; x/y are percentages of the 480×400 drawing. */
const nodes: { icon: LucideIcon; x: number; y: number; core?: boolean }[] = [
  { icon: Globe, x: 50, y: 11 },
  { icon: ShieldCheck, x: 50, y: 34 },
  { icon: Router, x: 50, y: 57, core: true },
  { icon: Monitor, x: 17.08, y: 84 },
  { icon: Wifi, x: 50, y: 84 },
  { icon: Server, x: 82.92, y: 84 },
];

/** Links between the nodes, in drawing coordinates; packets travel along them. */
const links = [
  { d: "M240 44 V136", up: false },
  { d: "M240 136 V228", up: false },
  { d: "M240 228 C240 296 82 268 82 336", up: false },
  { d: "M240 228 V336", up: true },
  { d: "M240 228 C240 296 398 268 398 336", up: true },
];

const Networking = () => {
  const c = usePageContent("services-networking", servicesNetworkingContent);
  const nodeNames = c.diagram?.nodes ?? [];

  return (
    <div className={cn(styles.page, displayFont.variable)}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={cn(styles.wrap, styles.heroGrid)}>
          <div className={styles.heroCopy}>
            {c.hero.eyebrow ? <p className={styles.eyebrow}>{c.hero.eyebrow}</p> : null}
            <h1 className={styles.title}>
              {c.hero.titleStart} <span className={styles.titleAccent}>{c.hero.titleHighlight}</span>
            </h1>
            <p className={styles.lead}>{c.hero.subtitle}</p>
            <div className={styles.actions}>
              <Link href={c.hero.ctaHref || "/contact"} className={styles.primary}>
                {c.hero.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {c.hero.secondaryCtaLabel ? (
                <Link href={c.hero.secondaryCtaHref || "#approach"} className={styles.secondary}>
                  {c.hero.secondaryCtaLabel}
                </Link>
              ) : null}
            </div>
          </div>

          <figure className={styles.panel} aria-label={c.diagram?.title}>
            <figcaption className={styles.panelHead}>
              <span className={styles.panelTitle}>{c.diagram?.title}</span>
              {c.diagram?.note ? <span className={styles.panelNote}>{c.diagram.note}</span> : null}
              {c.diagram?.status ? (
                <span className={styles.panelStatus}>
                  <span className={styles.statusDot} aria-hidden />
                  {c.diagram.status}
                </span>
              ) : null}
            </figcaption>

            <div className={styles.map}>
              <svg className={styles.links} viewBox="0 0 480 400" aria-hidden>
                {links.map((l, i) => (
                  <path key={i} id={`net-link-${i}`} d={l.d} className={styles.link} />
                ))}
                {links.map((l, i) =>
                  [0, 1].map((k) => (
                    <circle key={`${i}-${k}`} r="3.5" className={styles.packet}>
                      <animateMotion
                        dur="2.4s"
                        begin={`-${(i * 0.35 + k * 1.2).toFixed(2)}s`}
                        repeatCount="indefinite"
                        keyPoints={l.up ? "1;0" : "0;1"}
                        keyTimes="0;1"
                        calcMode="linear"
                      >
                        <mpath href={`#net-link-${i}`} />
                      </animateMotion>
                    </circle>
                  )),
                )}
              </svg>

              {nodes.map((n, i) => {
                const Icon = n.icon;
                const name = nodeNames[i];
                if (!name) return null;
                return (
                  <div
                    key={i}
                    className={cn(styles.node, n.core && styles.nodeCore, n.y > 80 && styles.nodeLeaf)}
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  >
                    <span className={styles.nodeIcon}>
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className={styles.nodeName}>{name}</span>
                  </div>
                );
              })}
            </div>
          </figure>
        </div>
      </section>

      {/* Services */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.head}>
            <h2 className={styles.h2}>
              {c.services.titleStart} <span className={styles.titleAccent}>{c.services.titleHighlight}</span>
            </h2>
            <p className={styles.headText}>{c.services.subtitle}</p>
          </header>

          <ul className={styles.services}>
            {c.services.items.map((s, i) => {
              const Icon = serviceIcons[i % serviceIcons.length]!;
              return (
                <li key={`${i}-${s.title}`} className={styles.service}>
                  <span className={styles.serviceIcon}>
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className={styles.serviceTitle}>{s.title}</h3>
                  <p className={styles.serviceText}>{s.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Approach: a real sequence, so it is numbered */}
      <section id="approach" className={cn(styles.section, styles.sectionRule)}>
        <div className={styles.wrap}>
          <header className={styles.head}>
            <h2 className={styles.h2}>{c.approach.title}</h2>
            {c.approach.subtitle ? <p className={styles.headText}>{c.approach.subtitle}</p> : null}
          </header>

          <ol className={styles.steps}>
            {c.approach.steps.map((step, i) => (
              <li key={`${i}-${step.title}`} className={styles.step}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className={cn(styles.section, styles.sectionRule)}>
        <div className={cn(styles.wrap, styles.why)}>
          <h2 className={styles.h2}>
            {c.whyChooseUs.titleStart} <span className={styles.titleAccent}>{c.whyChooseUs.titleHighlight}</span>
          </h2>
          <ul className={styles.checks}>
            {c.whyChooseUs.items.map((item, i) => (
              <li key={`${i}-${item}`} className={styles.check}>
                <span className={styles.checkMark}>
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.wrap}>
          <div className={styles.cta}>
            <div>
              <h2 className={styles.ctaTitle}>{c.cta.title}</h2>
              <p className={styles.ctaText}>{c.cta.subtitle}</p>
            </div>
            <Link href={c.cta.buttonHref || "/contact"} className={styles.primary}>
              {c.cta.buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Networking;
