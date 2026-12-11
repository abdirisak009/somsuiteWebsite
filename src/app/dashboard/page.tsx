"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  Briefcase,
  Building2,
  ChevronRight,
  CircleDollarSign,
  FileText,
  Layers3,
  ListTodo,
  ScrollText,
  Users,
} from "lucide-react";
import { cmsApi, getCmsUser } from "@/lib/cms-api";
import { BarList } from "@/components/dashboard/BarList";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const EDIT_LINKS = [
  { href: "/dashboard/content/header", label: "Logo and menu" },
  { href: "/dashboard/content/home", label: "Home page" },
  { href: "/dashboard/content/footer", label: "Footer and contact details" },
  { href: "/dashboard/content/site", label: "Browser title and icon" },
  { href: "/dashboard/projects", label: "Projects" },
];

function countBy<T>(rows: T[], key: (row: T) => string) {
  const counts = new Map<string, number>();
  for (const row of rows) counts.set(key(row), (counts.get(key(row)) ?? 0) + 1);
  return [...counts].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

function Panel({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-5 md:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default function DashboardOverviewPage() {
  const user = getCmsUser();
  const projects = useQuery({ queryKey: ["cms", "projects"], queryFn: () => cmsApi.listProjects() });
  const requests = useQuery({ queryKey: ["cms", "requests"], queryFn: () => cmsApi.listRequests() });
  const services = useQuery({
    queryKey: ["cms", "offered-services"],
    queryFn: () => cmsApi.listOfferedServices(),
  });
  const customers = useQuery({ queryKey: ["cms", "customers"], queryFn: () => cmsApi.listCustomers() });
  const employees = useQuery({ queryKey: ["cms", "employees"], queryFn: () => cmsApi.listEmployees() });
  const contracts = useQuery({
    queryKey: ["cms", "digital-contracts"],
    queryFn: () => cmsApi.listDigitalContracts(),
  });
  const salaries = useQuery({
    queryKey: ["cms", "salaries", "all"],
    queryFn: () => cmsApi.listSalaries(),
  });
  const quotations = useQuery({
    queryKey: ["cms", "quotations"],
    queryFn: () => cmsApi.listQuotations(),
  });

  const stats = [
    { label: "Requests", slug: "requests", icon: ListTodo, query: requests },
    { label: "Projects", slug: "projects", icon: Layers3, query: projects },
    { label: "Customers", slug: "customers", icon: Building2, query: customers },
    { label: "Services", slug: "services", icon: Briefcase, query: services },
    { label: "Quotations", slug: "quotations", icon: FileText, query: quotations },
    { label: "Contracts", slug: "digital-contracts", icon: ScrollText, query: contracts },
    { label: "Employees", slug: "employees", icon: Users, query: employees },
    { label: "Salaries", slug: "salaries", icon: CircleDollarSign, query: salaries },
  ];
  const error = stats.find((s) => s.query.error)?.query.error;
  const latest = (requests.data ?? []).slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-[#25362c] p-6 text-white md:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Welcome{user?.name ? `, ${user.name}` : ""}
          </h1>
          <p className="mt-1.5 text-white/75">
            {new Date().toLocaleDateString(undefined, {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/dashboard/content">Edit website</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/dashboard/projects">Manage projects</Link>
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Some records could not be loaded</AlertTitle>
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
        {stats.map(({ label, slug, icon: Icon, query }) => (
          <Link
            key={slug}
            href={`/dashboard/${slug}`}
            className="flex items-center justify-between gap-3 bg-card p-5 outline-none transition-colors hover:bg-[#eef7ea] focus-visible:bg-[#eef7ea]"
          >
            <span>
              <span className="block text-3xl font-bold tabular-nums tracking-tight">
                {query.isPending ? (
                  <span className="block h-9 w-10 animate-pulse rounded bg-muted" />
                ) : (
                  (query.data?.length ?? "–")
                )}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{label}</span>
            </span>
            <Icon className="h-6 w-6 shrink-0 text-[#3f8f2c]" strokeWidth={1.75} />
          </Link>
        ))}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel
            title="Latest requests"
            action={
              <Link href="/dashboard/requests" className="text-sm font-medium text-accent hover:underline">
                See all
              </Link>
            }
          >
            {latest.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {requests.isPending
                  ? "Loading…"
                  : "No requests yet. Messages from the website's contact form appear here."}
              </p>
            ) : (
              <ul className="-my-3 divide-y divide-border">
                {latest.map((r) => (
                  <li key={r.id} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{r.name}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {[r.service, r.email || r.phone].filter(Boolean).join(", ")}
                      </p>
                    </div>
                    {r.createdAt && (
                      <time dateTime={r.createdAt} className="shrink-0 text-sm text-muted-foreground">
                        {new Date(r.createdAt).toLocaleDateString(undefined, {
                          day: "numeric",
                          month: "short",
                        })}
                      </time>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <div className="grid gap-6 md:grid-cols-2">
            <Panel title="Projects by category">
              <BarList
                items={countBy(projects.data ?? [], (p) => p.category?.name || "No category")}
                empty={projects.isPending ? "Loading…" : "No projects yet."}
              />
            </Panel>
            <Panel title="Requests by service">
              <BarList
                items={countBy(requests.data ?? [], (r) => r.service)}
                empty={requests.isPending ? "Loading…" : "No requests yet."}
              />
            </Panel>
          </div>
        </div>

        <Panel title="Edit the website">
          <ul className="-my-2 divide-y divide-border">
            {EDIT_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between rounded py-2.5 text-sm font-medium outline-none hover:text-accent focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {l.label}
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
