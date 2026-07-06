import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { getProjectById, getProjectBids } from "@/server/actions/projects";
import { projectGallery } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  if (!project) notFound();

  const bids = await getProjectBids(params.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge className="mb-2">{project.status}</Badge>
          <h1 className="text-2xl font-bold">{project.title}</h1>
          <p className="text-pa-text-sec">{project.city}, {project.state}</p>
        </div>
        <div className="flex gap-2">
          {project.status !== "draft" && (
            <>
              <Button variant="secondary" asChild><Link href={`/homeowner/projects/${params.id}/bids`}>View bids ({bids.length})</Link></Button>
              {bids.length > 1 && (
                <Button asChild><Link href={`/homeowner/projects/${params.id}/compare`}>Compare bids</Link></Button>
              )}
            </>
          )}
        </div>
      </div>

      <PhotoGallery images={projectGallery(project)} alt={project.title} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Description</CardTitle></CardHeader>
          <CardContent className="text-pa-text-sec whitespace-pre-wrap">{project.description}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Details</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p><span className="text-pa-muted">Budget:</span> {formatCurrency(project.budget_min)} – {formatCurrency(project.budget_max)}</p>
            <p><span className="text-pa-muted">Start:</span> {formatDate(project.target_start_date)}</p>
            <p><span className="text-pa-muted">Bids due:</span> {formatDate(project.bidding_deadline)}</p>
            <p><span className="text-pa-muted">Site visit:</span> {project.requires_site_visit ? "Yes" : "No"}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
