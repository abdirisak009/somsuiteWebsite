import Home from "@/views/Home";
import { fetchPublicProjects } from "@/lib/public-projects";
import { fallbackPublicProjects } from "@/lib/featured-projects";

/** Home shows up to this many featured projects; the rest are on /projects. */
const HOME_PROJECT_LIMIT = 5;

export default async function Page() {
  const all = (await fetchPublicProjects()) ?? fallbackPublicProjects();
  const featured = all.filter((p) => p.featured !== false).slice(0, HOME_PROJECT_LIMIT);
  return <Home portfolio={featured} totalProjects={all.length} />;
}
