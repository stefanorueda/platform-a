import Link from "next/link";
import { Suspense } from "react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { ProjectFilters } from "@/components/forms/project-filters";
import { ProjectCard } from "@/components/marketplace/project-card";
import { StatBar } from "@/components/marketplace/stat-bar";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";
import {
  getMarketplaceStats,
  getPublishedProjectsWithStats,
} from "@/server/actions/projects";

export default async function PublicProjectsPage({
  searchParams,
}: {
  searchParams: { city?: string; project_type?: string; budget_min?: string };
}) {
  const [stats, projects] = await Promise.all([
    getMarketplaceStats(),
    getPublishedProjectsWithStats({
      city: searchParams.city,
      project_type: searchParams.project_type,
      budget_min: searchParams.budget_min
        ? Number(searchParams.budget_min)
        : undefined,
    }),
  ]);

  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">
            Browse open projects
          </h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Discover residential remodels and builds accepting bids. Log in as a contractor to submit proposals.
          </p>
        </div>

        <div className="mt-8">
          <StatBar stats={stats} />
        </div>

        <div className="mt-8">
          <Suspense fallback={<div className="h-16 animate-pulse rounded-2xl bg-pa-surface-0" />}>
            <ProjectFilters basePath="/projects" />
          </Suspense>
        </div>

        {projects.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="No matching projects"
              description="Try adjusting your filters or check back later for new listings."
              action={
                <Button variant="secondary" asChild>
                  <Link href="/projects">Clear filters</Link>
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <p className="mt-8 text-sm text-pa-text-sec">
              Showing {projects.length} open project{projects.length !== 1 ? "s" : ""}
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="border-t border-pa-border bg-pa-surface-0 py-12">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-xl font-bold text-pa-text">Ready to bid on projects?</h2>
          <p className="mx-auto mt-2 max-w-lg text-pa-text-sec">
            Create a contractor account to submit bids, manage proposals, and win residential work.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/register">Get started</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/for-contractors">Learn more</Link>
            </Button>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
