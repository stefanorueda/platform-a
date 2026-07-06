import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { getProjectById } from "@/server/actions/projects";
import { projectGallery } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function ContractorProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  if (!project || !["published", "bidding"].includes(project.status)) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{project.title}</h1>
          <p className="text-pa-text-sec">{project.city}, {project.state}</p>
        </div>
        <Button asChild><Link href={`/contractor/bids/new?project=${params.id}`}>Create bid</Link></Button>
      </div>
      <PhotoGallery images={projectGallery(project)} alt={project.title} />

      <Card>
        <CardHeader><CardTitle>Project details</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm text-pa-text-sec">
          <p className="whitespace-pre-wrap">{project.description}</p>
          <p>Budget: {formatCurrency(project.budget_min)} – {formatCurrency(project.budget_max)}</p>
          <p>Bidding deadline: {formatDate(project.bidding_deadline)}</p>
          <p>Site visit required: {project.requires_site_visit ? "Yes" : "No"}</p>
        </CardContent>
      </Card>
    </div>
  );
}
