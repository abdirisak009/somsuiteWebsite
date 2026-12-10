import type { LucideIcon } from "lucide-react";
import {
  Building2,
  GraduationCap,
  Sparkles,
  Users,
  Lightbulb,
  HardHat,
  Database,
} from "lucide-react";

export type FeaturedProject = {
  title: string;
  tag: string;
  href: string;
  domain: string;
  description: string;
  icon: LucideIcon;
  internal?: boolean;
  preview: {
    gradient: string;
    accent: string;
    headline: string;
    subline?: string;
    chips: string[];
  };
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "AsuiteERP",
    tag: "ERP Platform",
    href: "/products/flowerp",
    domain: "somsuite.tech",
    description: "All-in-one ERP for finance, inventory, CRM, manufacturing, and operations.",
    icon: Database,
    internal: true,
    preview: {
      gradient: "from-[#1a2820] via-[#25362c] to-[#0f1412]",
      accent: "#78d655",
      headline: "Operations dashboard",
      subline: "14+ integrated modules",
      chips: ["Finance", "Inventory", "CRM", "POS"],
    },
  },
  {
    title: "Baraarug Consulting",
    tag: "Consulting & Web",
    href: "https://bcf.so/",
    domain: "bcf.so",
    description: "Corporate platform for policy, audit, training, and business development in Somalia.",
    icon: Building2,
    preview: {
      gradient: "from-emerald-950 via-teal-950 to-slate-950",
      accent: "#34d399",
      headline: "Expertise beyond boundaries",
      subline: "Baraarug Consulting Firm",
      chips: ["Services", "Training", "Publications"],
    },
  },
  {
    title: "SkillSo",
    tag: "E-Learning & Web3",
    href: "https://skillso.so/",
    domain: "skillso.so",
    description: "Enterprise learning platform with courses, crypto insights, and AI tools.",
    icon: Sparkles,
    preview: {
      gradient: "from-violet-950 via-indigo-950 to-slate-950",
      accent: "#a78bfa",
      headline: "Earn skills. Build wealth.",
      subline: "Courses · Markets · AI tools",
      chips: ["Courses", "Crypto", "Community"],
    },
  },
  {
    title: "Yahan Institute",
    tag: "Education Platform",
    href: "https://yahan.so/",
    domain: "yahan.so",
    description: "Economics, business, finance, and research programmes with certificates.",
    icon: GraduationCap,
    preview: {
      gradient: "from-blue-950 via-slate-900 to-slate-950",
      accent: "#60a5fa",
      headline: "Master ideas that move markets",
      subline: "10K+ learners · 400+ courses",
      chips: ["Economics", "Finance", "Research"],
    },
  },
  {
    title: "SIU Alumni Association",
    tag: "University & Community",
    href: "https://alumni.siu.edu.so/",
    domain: "alumni.siu.edu.so",
    description: "Alumni network portal for events, engagement, and university community.",
    icon: Users,
    preview: {
      gradient: "from-sky-950 via-blue-950 to-slate-950",
      accent: "#38bdf8",
      headline: "SIU Alumni Association",
      subline: "Connect · Engage · Grow",
      chips: ["Events", "Network", "Members"],
    },
  },
  {
    title: "SIU Innovation Center",
    tag: "Innovation Hub",
    href: "https://innovation.siu.edu.so/",
    domain: "innovation.siu.edu.so",
    description: "Innovation & skills center for programs, mentorship, and entrepreneurship.",
    icon: Lightbulb,
    preview: {
      gradient: "from-orange-950 via-amber-950 to-slate-950",
      accent: "#fb923c",
      headline: "Boosting innovation",
      subline: "Programs · Mentorship · Community",
      chips: ["Workshops", "Startups", "SIU"],
    },
  },
  {
    title: "Portal Engineering",
    tag: "Engineering & Construction",
    href: "https://portalengineering.so/",
    domain: "portalengineering.so",
    description: "Engineering and construction consulting for buildings, roads, and civil works.",
    icon: HardHat,
    preview: {
      gradient: "from-stone-900 via-zinc-900 to-slate-950",
      accent: "#fbbf24",
      headline: "Construction excellence",
      subline: "Design · Supervision · Somalia",
      chips: ["Structural", "Civil", "MEP"],
    },
  },
];

/**
 * The built-in portfolio in the backend's project shape. Used only when the
 * backend is unreachable, so the site never shows an empty portfolio.
 * (The same list seeds the database: backend/apps/cms/migrations/0004.)
 */
export function fallbackPublicProjects(): import("@/lib/cms-api").Project[] {
  return featuredProjects.map((p, i) => ({
    id: `builtin-${i}`,
    name: p.title,
    description: p.description,
    coverImage: "",
    galleryImages: [],
    tags: p.preview.chips,
    categoryId: null,
    projectLink: p.href,
    badge: p.tag,
    iconUrl: "",
    displayType: "",
    accentColor: p.preview.accent,
    details: [{ label: "Website", value: p.domain }],
  }));
}
