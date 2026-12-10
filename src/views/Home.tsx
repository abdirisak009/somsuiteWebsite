"use client";

import { HomeLanding } from "@/components/home/HomeLanding";
import type { Project } from "@/lib/cms-api";

export default function Home({ portfolio, totalProjects }: { portfolio: Project[]; totalProjects: number }) {
  return <HomeLanding portfolio={portfolio} totalProjects={totalProjects} />;
}
