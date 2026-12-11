import Home from "@/views/Home";
import { fetchPublicProjects } from "@/lib/public-projects";
import { fallbackPublicProjects } from "@/lib/featured-projects";

/** Home shows up to this many projects, featured ones first; the rest are on /projects. */
const HOME_PROJECT_LIMIT = 5;

export default async function Page() {
  const all = (await fetchPublicProjects()) ?? fallbackPublicProjects();
  const shown = [...all]
    .sort((a, b) => Number(b.featured !== false) - Number(a.featured !== false))
    .slice(0, HOME_PROJECT_LIMIT);
  return <Home portfolio={shown} totalProjects={all.length} />;
}
