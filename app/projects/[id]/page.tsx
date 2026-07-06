import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Users } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { Avatar } from "@/components/ui/avatar";
import {
  getProjectById,
  getProjectBids,
  getPublishedProjectsWithStats,
} from "@/server/actions/projects";
import { projectGallery } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function PublicProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const project = await getProjectById(params.id);
  if (!project) notFound();

  const [bids, allOpen] = await Promise.all([
    getProjectBids(params.id),
    getPublishedProjectsWithStats(),
  ]);

  const withStats = allOpen.find((p) => p.id === params.id);
  const bidCount = withStats?.bid_count ?? bids.length;
  const lowestBid = withStats?.lowest_bid ?? null;

  const isOpen = ["published", "bidding", "shortlisted"].includes(project.status);

  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge className="mb-2" variant={isOpen ? "accent" : "default"}>
              {project.status}
            </Badge>
            <h1 className="text-3xl font-bold text-pa-text">
              {project.title.replace("[DEMO] ", "")}
            </h1>
            <p className="mt-1 text-pa-text-sec">
              {project.city}, {project.state}
              {project.project_type && (
                <> · {project.project_type.replace(/_/g, " ")}</>
              )}
            </p>
          </div>
          {isOpen && (
            <Button asChild>
              <Link href="/login">
                Log in to bid <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>

        <PhotoGallery images={projectGallery(project)} alt={project.title} />

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Project scope</CardTitle>
            </CardHeader>
            <CardContent className="whitespace-pre-wrap text-pa-text-sec">
              {project.description}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>
                  <span className="text-pa-muted">Budget:</span>{" "}
                  {formatCurrency(project.budget_min)} – {formatCurrency(project.budget_max)}
                </p>
                <p>
                  <span className="text-pa-muted">Start:</span>{" "}
                  {formatDate(project.target_start_date)}
                </p>
                <p>
                  <span className="text-pa-muted">Bids due:</span>{" "}
                  {formatDate(project.bidding_deadline)}
                </p>
                <p>
                  <span className="text-pa-muted">Site visit:</span>{" "}
                  {project.requires_site_visit ? "Required" : "Not required"}
                </p>
              </CardContent>
            </Card>

            {isOpen && (
              <Card className="border-pa-accent/30 bg-pa-accent-muted/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Users className="h-4 w-4" />
                    Bidding activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>
                    <strong className="text-lg text-pa-text">{bidCount}</strong>{" "}
                    contractor{bidCount !== 1 ? "s have" : " has"} submitted bids
                  </p>
                  {lowestBid != null && (
                    <p className="text-pa-accent">
                      Lowest bid so far: {formatCurrency(lowestBid)}
                    </p>
                  )}
                  <Button className="mt-2 w-full" asChild>
                    <Link href="/login">Log in to submit your bid</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {bids.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-pa-text">
              Contractor proposals ({bids.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {bids.slice(0, 4).map((bid) => (
                <Card key={bid.id}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <Avatar
                      name={bid.profiles?.full_name ?? "Contractor"}
                      kind="company"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">
                        {bid.profiles?.full_name ?? "Contractor"}
                      </p>
                      <p className="text-sm text-pa-text-sec">
                        {formatCurrency(bid.total_price)} · {bid.timeline_days} days
                      </p>
                    </div>
                    <Badge>{bid.status}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
            {bids.length > 4 && (
              <p className="text-sm text-pa-text-sec">
                Log in to view all {bids.length} proposals and compare details.
              </p>
            )}
          </div>
        )}
      </div>

      <MarketingFooter />
    </div>
  );
}
