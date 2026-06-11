"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { HomeProjectCard } from "@/components/home/HomeProjectCard";
import { featuredProjects } from "@/lib/featured-projects";

const Projects = () => {
  const router = useRouter();

  return (
    <div className="bg-[#25362c] text-white light:bg-background light:text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(120,214,85,0.20), transparent 70%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(120,214,85,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(120,214,85,0.4) 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-40 pb-24 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#78d655]/25 bg-[#78d655]/[0.06] px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#78d655]" />
            <span className="text-sm font-medium text-[#a8ef85] light:text-[#4e9e2f]">Portfolio</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Platforms we&apos;ve shipped.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 light:text-foreground-muted md:text-xl">
            From enterprise ERP to learning platforms and consulting portals —
            real products serving real organizations across the region.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <HomeProjectCard
              key={project.title}
              project={project}
              onExploreErp={() => router.push(project.href)}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Ready to build yours?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 light:text-foreground-muted">
            Let&apos;s turn your idea into a production-grade platform — designed,
            built and supported by senior teams.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#78d655] px-8 text-base font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.45)] hover:bg-[#65c247]"
            >
              <Link href="/contact">
                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/5 light:border-border light:text-foreground light:hover:bg-black/5"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
