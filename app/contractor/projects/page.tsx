import { ProjectCard } from "@/components/marketplace/project-card";
import { EmptyState } from "@/components/ui/states";
import { getPublishedProjectsWithStats } from "@/server/actions/projects";
import { ProjectFilters } from "@/components/forms/project-filters";

export default async function ContractorProjectsPage({
  searchParams,
}: {
  searchParams: { city?: string; project_type?: string; budget_min?: string };
}) {
  const projects = await getPublishedProjectsWithStats({
    city: searchParams.city,
    project_type: searchParams.project_type,
    budget_min: searchParams.budget_min ? Number(searchParams.budget_min) : undefined,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Discover projects</h1>
      <ProjectFilters />
      {projects.length === 0 ? (
        <EmptyState title="No matching projects" description="Try adjusting your filters or check back later." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} href={`/contractor/projects/${p.id}`} />
          ))}
        </div>
      )}
    </div>
  );
}
