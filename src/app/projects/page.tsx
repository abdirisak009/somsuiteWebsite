import Projects from "@/views/Projects";
import { fetchPublicProjects } from "@/lib/public-projects";
import { fallbackPublicProjects } from "@/lib/featured-projects";

export default async function Page() {
  const portfolio = (await fetchPublicProjects()) ?? fallbackPublicProjects();
  return <Projects portfolio={portfolio} />;
}
