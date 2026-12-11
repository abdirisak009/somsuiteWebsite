"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Calculator,
  Check,
  Factory,
  FileText,
  Handshake,
  LayoutDashboard,
  ShoppingCart,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/content/pages/home";
import styles from "./HomeErpDemo.module.css";

type Props = { demo: HomeContent["about"]["erpDemo"] };

/** How long each module stays open before the next one. */
const CYCLE_MS = 5000;

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/* ——— Small building blocks ——— */

function Kpi({ label, value, delta, down }: { label: string; value: string; delta?: string; down?: boolean }) {
  return (
    <div className={styles.kpi}>
      <span className={styles.kpiLabel}>{label}</span>
      <span className={styles.kpiValue}>{value}</span>
      {delta ? (
        <span className={cn(styles.delta, down && styles.deltaDown)}>
          {down ? <ArrowDownRight aria-hidden /> : <ArrowUpRight aria-hidden />}
          {delta}
        </span>
      ) : null}
    </div>
  );
}

function Card({ title, aside, children, className }: { title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.cardHead}>
        <span>{title}</span>
        {aside ? <span className={styles.cardAside}>{aside}</span> : null}
      </div>
      {children}
    </div>
  );
}

type Tone = "good" | "wait" | "late";
function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={cn(styles.status, styles[tone])}>{children}</span>;
}

/** Column chart; `b` draws a second, quieter series beside `a`. */
function Columns({ labels, a, b, unit = "" }: { labels: string[]; a: number[]; b?: number[]; unit?: string }) {
  const max = Math.max(...a, ...(b ?? [])) * 1.08;
  return (
    <div className={styles.columns} role="img" aria-label={labels.map((l, i) => `${l}: ${a[i]}${unit}`).join(", ")}>
      {labels.map((label, i) => (
        <div key={label} className={styles.colGroup} style={{ "--i": i } as CSSProperties}>
          <div className={styles.colBars}>
            <span
              className={styles.colA}
              style={{ height: `${(a[i]! / max) * 100}%` }}
              data-tip={`${label} · ${a[i]}${unit}`}
            />
            {b ? (
              <span
                className={styles.colB}
                style={{ height: `${(b[i]! / max) * 100}%` }}
                data-tip={`${label} · ${b[i]}${unit}`}
              />
            ) : null}
          </div>
          <span className={styles.colLabel}>{label}</span>
        </div>
      ))}
    </div>
  );
}

/** Horizontal bars with a value at the end. */
function Meter({ rows }: { rows: { label: string; value: number; text: string; warn?: boolean }[] }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className={styles.meter}>
      {rows.map((r, i) => (
        <li key={r.label} style={{ "--i": i } as CSSProperties}>
          <span className={styles.meterLabel}>{r.label}</span>
          <span className={styles.meterTrack}>
            <span className={cn(styles.meterFill, r.warn && styles.meterWarn)} style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
          <span className={styles.meterText}>{r.text}</span>
        </li>
      ))}
    </ul>
  );
}

/* ——— The modules (sample figures; they add up) ——— */

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenue = [24.1, 26.8, 28.3, 30.2, 33.5, 41.3]; // = 184.2k
const expenses = [18.2, 19.4, 19.9, 20.6, 21.1, 22.6]; // = 121.8k

const views: { icon: LucideIcon; render: () => ReactNode }[] = [
  {
    icon: LayoutDashboard,
    render: () => (
      <>
        <div className={styles.kpis}>
          <Kpi label="Revenue" value="$184,250" delta="12.4%" />
          <Kpi label="Expenses" value="$121,830" delta="4.1%" down />
          <Kpi label="Net profit" value="$62,420" delta="31.0%" />
        </div>
        <Card
          title="Revenue and expenses, last 6 months"
          aside={
            <span className={styles.legend}>
              <i className={styles.swatchA} /> Revenue <i className={styles.swatchB} /> Expenses
            </span>
          }
        >
          <Columns labels={months} a={revenue} b={expenses} unit="k" />
        </Card>
        <Card title="Latest activity">
          <ul className={styles.list}>
            <li>
              <span>Invoice INV-2291 paid · Hodan Trading</span>
              <span className={styles.num}>$1,250</span>
              <Status tone="good">Paid</Status>
            </li>
            <li>
              <span>Purchase order PO-0816 · Horn Steel</span>
              <span className={styles.num}>$8,950</span>
              <Status tone="wait">Approval</Status>
            </li>
          </ul>
        </Card>
      </>
    ),
  },
  {
    icon: Calculator,
    render: () => (
      <>
        <Card title="Journal entries · Dec 11" aside={<Status tone="good">Balanced</Status>}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Account</th>
                <th className={styles.num}>Debit</th>
                <th className={styles.num}>Credit</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Cash", 4120, 0],
                ["  Sales revenue", 0, 4120],
                ["Rent expense", 2500, 0],
                ["  Bank", 0, 2500],
                ["Accounts payable", 1860, 0],
                ["  Bank", 0, 1860],
              ].map(([acc, dr, cr], i) => (
                <tr key={i} style={{ "--i": i } as CSSProperties}>
                  <td className={String(acc).startsWith("  ") ? styles.indent : undefined}>{String(acc).trim()}</td>
                  <td className={styles.num}>{dr ? money(dr as number) : "—"}</td>
                  <td className={styles.num}>{cr ? money(cr as number) : "—"}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>Total</td>
                <td className={styles.num}>$8,480</td>
                <td className={styles.num}>$8,480</td>
              </tr>
            </tfoot>
          </table>
        </Card>
        <Card title="Money owed to you" aside="$30,170">
          <Meter
            rows={[
              { label: "Not yet due", value: 18400, text: "$18,400" },
              { label: "1–30 days", value: 7250, text: "$7,250" },
              { label: "31–60 days", value: 3100, text: "$3,100", warn: true },
              { label: "Over 60 days", value: 1420, text: "$1,420", warn: true },
            ]}
          />
        </Card>
      </>
    ),
  },
  {
    icon: ShoppingCart,
    render: () => (
      <>
        <div className={styles.kpis}>
          <Kpi label="Sales today" value="$8,240" delta="6.2%" />
          <Kpi label="Receipts" value="386" />
          <Kpi label="Average sale" value="$21.35" />
        </div>
        <Card title="Sales by hour">
          <Columns
            labels={["8", "9", "10", "11", "12", "1", "2", "3", "4", "5"]}
            a={[310, 520, 680, 940, 1210, 1080, 870, 920, 1000, 710]}
            unit=""
          />
        </Card>
        <Card title="Latest invoices">
          <ul className={styles.list}>
            <li>
              <span>INV-2291 · Hodan Trading</span>
              <span className={styles.num}>$1,250</span>
              <Status tone="good">Paid</Status>
            </li>
            <li>
              <span>INV-2290 · Bluewave Ltd</span>
              <span className={styles.num}>$3,480</span>
              <Status tone="wait">Due</Status>
            </li>
            <li>
              <span>INV-2289 · Nur Pharmacy</span>
              <span className={styles.num}>$640</span>
              <Status tone="late">Overdue</Status>
            </li>
          </ul>
        </Card>
      </>
    ),
  },
  {
    icon: Boxes,
    render: () => (
      <>
        <div className={styles.kpis}>
          <Kpi label="Stock value" value="$214,600" />
          <Kpi label="Items" value="1,284" />
          <Kpi label="Low stock" value="2" />
        </div>
        <Card title="Stock on hand">
          <Meter
            rows={[
              { label: "Cement 50kg", value: 1240, text: "1,240 bags" },
              { label: "Paint 20L", value: 312, text: "312 tins" },
              { label: "Steel rods 12mm", value: 86, text: "86 · reorder", warn: true },
              { label: "Cable 2.5mm", value: 42, text: "42 · reorder", warn: true },
            ]}
          />
        </Card>
        <Card title="Warehouses">
          <Meter
            rows={[
              { label: "Main store", value: 78, text: "78% full" },
              { label: "Branch store", value: 54, text: "54% full" },
            ]}
          />
        </Card>
      </>
    ),
  },
  {
    icon: Truck,
    render: () => (
      <>
        <div className={styles.kpis}>
          <Kpi label="Spent this month" value="$41,280" />
          <Kpi label="Open orders" value="14" />
          <Kpi label="Need approval" value="3" />
        </div>
        <Card title="Purchase orders">
          <ul className={styles.list}>
            <li>
              <span>PO-0817 · Kaah Electric</span>
              <span className={styles.num}>$2,310</span>
              <Status tone="good">Received</Status>
            </li>
            <li>
              <span>PO-0816 · Horn Steel</span>
              <span className={styles.num}>$8,950</span>
              <Status tone="wait">Approval</Status>
            </li>
            <li>
              <span>PO-0815 · Gulf Supplies</span>
              <span className={styles.num}>$12,400</span>
              <Status tone="good">Approved</Status>
            </li>
          </ul>
        </Card>
      </>
    ),
  },
  {
    icon: Users,
    render: () => (
      <>
        <div className={styles.kpis}>
          <Kpi label="Employees" value="48" />
          <Kpi label="December payroll" value="$36,900" />
          <Kpi label="At work today" value="45 / 48" />
        </div>
        <Card title="December payroll run">
          <ol className={styles.steps}>
            {[
              ["Attendance imported", "done"],
              ["Salaries and deductions calculated", "done"],
              ["Manager approval", "now"],
              ["Payslips sent to staff", "next"],
            ].map(([label, state], i) => (
              <li key={label} className={styles[state as "done" | "now" | "next"]} style={{ "--i": i } as CSSProperties}>
                <span className={styles.stepDot}>{state === "done" ? <Check aria-hidden /> : i + 1}</span>
                {label}
              </li>
            ))}
          </ol>
        </Card>
      </>
    ),
  },
  {
    icon: Handshake,
    render: () => (
      <Card title="Sales pipeline" aside="$512,000">
        <ul className={styles.funnel}>
          {[
            ["New leads", 64, "$210,000"],
            ["Qualified", 28, "$148,000"],
            ["Proposal sent", 12, "$96,000"],
            ["Won", 7, "$58,000"],
          ].map(([stage, count, value], i) => (
            <li key={stage} style={{ "--i": i, "--w": `${((count as number) / 64) * 100}%` } as CSSProperties}>
              <span className={styles.funnelBar}>
                <strong>{count}</strong> {stage}
              </span>
              <span className={styles.num}>{value}</span>
            </li>
          ))}
        </ul>
      </Card>
    ),
  },
  {
    icon: Factory,
    render: () => (
      <>
        <div className={styles.kpis}>
          <Kpi label="Made this week" value="126 units" />
          <Kpi label="Work orders" value="3" />
          <Kpi label="On schedule" value="2 of 3" />
        </div>
        <Card title="Work orders">
          <Meter
            rows={[
              { label: "WO-311 Steel doors", value: 80, text: "80%" },
              { label: "WO-312 Window frames", value: 45, text: "45%" },
              { label: "WO-313 Gates", value: 15, text: "15% · late", warn: true },
            ]}
          />
        </Card>
      </>
    ),
  },
  {
    icon: BarChart3,
    render: () => (
      <Card title="Reports · December">
        <ul className={styles.reports}>
          {["Income statement", "Balance sheet", "Cash flow", "Trial balance", "Tax summary"].map((r, i) => (
            <li key={r} style={{ "--i": i } as CSSProperties}>
              <FileText aria-hidden />
              <span>{r}</span>
              <span className={styles.fileTag}>PDF</span>
              <span className={styles.fileTag}>Excel</span>
            </li>
          ))}
        </ul>
      </Card>
    ),
  },
];

/**
 * A working-looking AsuiteERP: module menu on the left, the open module on the
 * right. Moves to the next module by itself until the visitor takes over.
 */
export function HomeErpDemo({ demo }: Props) {
  const names = demo.modules.slice(0, views.length);
  const n = names.length;
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = Math.min(index, Math.max(n - 1, 0));
  const playing = n > 1 && seen && !held && !still;

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = root.current;
    if (!el) return;
    let onScreen = false;
    const update = () => setSeen(onScreen && document.visibilityState === "visible");
    const io = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (Math.min(i, n - 1) + 1) % n), CYCLE_MS);
    return () => clearTimeout(t);
  }, [playing, active, n]);

  // Phones show the menu as a sideways row: keep the open module in view.
  useEffect(() => {
    const tab = tabs.current[active];
    const list = tab?.parentElement;
    if (!tab || !list || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 10, behavior: still ? "auto" : "smooth" });
  }, [active, still]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const next = (active + step + n) % n;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  if (n === 0) return null;

  return (
    <div
      ref={root}
      className={styles.app}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      <div className={styles.bar}>
        <span className={styles.logo} aria-hidden>
          <Boxes />
        </span>
        <span className={styles.title}>{demo.title}</span>
        {demo.sampleNote ? <span className={styles.note}>{demo.sampleNote}</span> : null}
        <span className={styles.live} aria-hidden>
          <i /> Live
        </span>
      </div>

      <div className={styles.body}>
        <div className={styles.menu} role="tablist" aria-label={demo.title} aria-orientation="vertical">
          {names.map((name, i) => {
            const Icon = views[i]!.icon;
            const on = i === active;
            return (
              <button
                key={`${i}-${name}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`erp-tab-${i}`}
                aria-selected={on}
                aria-controls="erp-view"
                tabIndex={on ? 0 : -1}
                className={cn(styles.item, on && styles.itemOn)}
                onClick={() => setIndex(i)}
                onKeyDown={onKey}
              >
                <Icon aria-hidden />
                <span>{name}</span>
                {on ? (
                  <span
                    key={`${active}-${playing}`}
                    className={cn(styles.timer, playing && styles.timerRun)}
                    style={{ "--cycle": `${CYCLE_MS}ms` } as CSSProperties}
                    aria-hidden
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div key={active} id="erp-view" role="tabpanel" aria-labelledby={`erp-tab-${active}`} className={styles.view}>
          <h3 className={styles.viewTitle}>{names[active]}</h3>
          {views[active]!.render()}
        </div>
      </div>

      {demo.linkLabel ? (
        <Link href={demo.linkHref || "/products/flowerp"} className={styles.link}>
          {demo.linkLabel}
          <ArrowUpRight aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}
