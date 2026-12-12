"use client";

import Link from "next/link";
import { useId, type ReactNode } from "react";
import { usePageContent } from "@/components/SiteContentProvider";
import solutionsContent from "@/content/pages/solutions";
import { displayFont } from "@/components/home/homeFonts";
import { cn } from "@/lib/utils";
import {
  Users,
  Package,
  Boxes,
  UserCog,
  Truck,
  Layers,
  Check,
  ArrowRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import styles from "./Solutions.module.css";

const productIcons: LucideIcon[] = [Users, Package, Boxes, UserCog, Truck, Layers];

/* ——— Small product screens: sample visuals only, one per product, by position ——— */

function CrmScreen() {
  const cols = [
    { name: "Lead", cards: [72, 54, 64] },
    { name: "Qualified", cards: [60, 80] },
    { name: "Won", cards: [68] },
  ];
  return (
    <div className={styles.kanban}>
      {cols.map((col, i) => (
        <div key={col.name} className={styles.kanCol}>
          <span className={styles.kanHead}>
            {col.name}
            <em>{col.cards.length}</em>
          </span>
          {col.cards.map((w, j) => (
            <span key={j} className={cn(styles.kanCard, i === 2 && styles.kanWon)} style={{ animationDelay: `${(i * 3 + j) * 70}ms` }}>
              <i style={{ width: `${w}%` }} />
              <i style={{ width: `${w - 24}%` }} />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function ErpScreen() {
  const bars = [38, 52, 46, 64, 58, 76, 70, 88];
  return (
    <div className={styles.ledger}>
      <div className={styles.ledgerTop}>
        <span>
          Revenue <b>$184,250</b>
        </span>
        <span className={styles.up}>+12.4%</span>
      </div>
      <div className={styles.bars}>
        {bars.map((h, i) => (
          <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} className={i === bars.length - 1 ? styles.barOn : undefined} />
        ))}
      </div>
    </div>
  );
}

function InventoryScreen() {
  const rows = [
    { name: "Main warehouse", v: 82 },
    { name: "Store A", v: 46 },
    { name: "Store B", v: 18, low: true },
  ];
  return (
    <div className={styles.meters}>
      {rows.map((r, i) => (
        <div key={r.name} className={styles.meterRow}>
          <span>{r.name}</span>
          <span className={styles.meter}>
            <i style={{ width: `${r.v}%`, animationDelay: `${i * 90}ms` }} className={r.low ? styles.low : undefined} />
          </span>
          <b className={r.low ? styles.lowText : undefined}>{r.low ? "Reorder" : `${r.v}%`}</b>
        </div>
      ))}
    </div>
  );
}

function HrScreen() {
  const people = ["AH", "FM", "SY", "IO"];
  return (
    <div className={styles.hr}>
      <div className={styles.avatars}>
        {people.map((p) => (
          <span key={p}>{p}</span>
        ))}
        <em>+24</em>
      </div>
      <div className={styles.payroll}>
        <span>
          Payroll · December <b>Ready</b>
        </span>
        <span className={styles.meter}>
          <i style={{ width: "100%" }} />
        </span>
      </div>
    </div>
  );
}

function FleetScreen() {
  const id = `fleet-${useId().replace(/:/g, "")}`;
  return (
    <svg className={styles.route} viewBox="0 0 320 120" aria-hidden>
      <path id={id} d="M20 96 C70 96 70 30 130 34 S 200 92 250 70 S 290 26 302 24" className={styles.routeLine} />
      <circle cx="20" cy="96" r="5" className={styles.routeStop} />
      <circle cx="302" cy="24" r="5" className={styles.routeStop} />
      <circle r="7" className={styles.routeTruck}>
        <animateMotion dur="6s" repeatCount="indefinite">
          <mpath href={`#${id}`} />
        </animateMotion>
      </circle>
    </svg>
  );
}

function SaasScreen() {
  const tenants = [
    { name: "acme", plan: "Pro" },
    { name: "hodan", plan: "Team" },
    { name: "horn", plan: "Pro" },
  ];
  return (
    <div className={styles.tenants}>
      {tenants.map((t, i) => (
        <div key={t.name} className={styles.tenant} style={{ animationDelay: `${i * 90}ms` }}>
          <span className={styles.tenantDot} />
          <span>{t.name}.app</span>
          <em>{t.plan}</em>
        </div>
      ))}
    </div>
  );
}

const screens: (() => ReactNode)[] = [CrmScreen, ErpScreen, InventoryScreen, HrScreen, FleetScreen, SaasScreen];

const Solutions = () => {
  const c = usePageContent("solutions", solutionsContent);

  return (
    <div className={cn(styles.page, displayFont.variable)}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.badge}>
            <span aria-hidden />
            {c.hero.badge}
          </p>
          <h1 className={styles.title}>{c.hero.title}</h1>
          <p className={styles.lead}>{c.hero.subtitle}</p>
        </div>
      </section>

      {/* Product cards */}
      <section className={styles.products}>
        <div className={cn(styles.wrap, styles.grid)}>
          {c.products.items.map((product, i) => {
            const Icon = productIcons[i % productIcons.length]!;
            const Screen = screens[i % screens.length]!;
            return (
              <article key={`${i}-${product.name}`} className={styles.card}>
                <div className={styles.screen} aria-hidden>
                  <div className={styles.screenBar}>
                    <span className={styles.screenIcon}>
                      <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    {product.name}
                    <span className={styles.screenNote}>Sample</span>
                  </div>
                  <div className={styles.screenBody}>
                    <Screen />
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h2 className={styles.name}>{product.name}</h2>
                  <p className={styles.desc}>{product.description}</p>

                  <ul className={styles.features}>
                    {product.features.map((f, j) => (
                      <li key={j}>
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardFoot}>
                    {product.integrations.length > 0 ? (
                      <p className={styles.integrations}>
                        <span>{c.products.integrationsLabel}</span> {product.integrations.join(", ")}
                      </p>
                    ) : (
                      <span />
                    )}
                    <Link
                      href={c.products.ctaHref || "/contact"}
                      className={styles.demo}
                      aria-label={`${c.products.ctaLabel}: ${product.name}`}
                    >
                      {c.products.ctaLabel}
                      <span className={styles.demoArrow}>
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.wrap}>
          <div className={styles.cta}>
            <div>
              <h2 className={styles.ctaTitle}>{c.cta.title}</h2>
              <p className={styles.ctaText}>{c.cta.description}</p>
            </div>
            <div className={styles.ctaActions}>
              <Link href={c.cta.primaryHref || "/contact"} className={styles.primary}>
                {c.cta.primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href={c.cta.secondaryHref || "/services"} className={styles.secondary}>
                {c.cta.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
