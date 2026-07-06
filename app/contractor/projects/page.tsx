import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { getPublishedProjects } from "@/server/actions/projects";
import { projectCover } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ProjectFilters } from "@/components/forms/project-filters";

export default async function ContractorProjectsPage({
  searchParams,
}: {
  searchParams: { city?: string; project_type?: string; budget_min?: string };
}) {
  const projects = await getPublishedProjects({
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
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <Link key={p.id} href={`/contractor/projects/${p.id}`}>
              <Card className="h-full overflow-hidden transition-shadow hover:shadow-pa-lg">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={projectCover(p)}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between gap-2">
                    <CardTitle className="text-base">{p.title}</CardTitle>
                    <Badge>{p.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-pa-text-sec space-y-1">
                  <p>{p.city}, {p.state} · {p.project_type?.replace(/_/g, " ")}</p>
                  <p>{formatCurrency(p.budget_min)} – {formatCurrency(p.budget_max)}</p>
                  <p>Bids due {formatDate(p.bidding_deadline)}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
