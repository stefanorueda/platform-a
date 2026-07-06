import Link from "next/link";
import { Plus, FolderOpen } from "lucide-react";
import { ActivityFeed } from "@/components/marketplace/activity-feed";
import { ProjectCard } from "@/components/marketplace/project-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import type { MarketplaceActivity } from "@/lib/demo/repository";
import {
  getHomeownerProjects,
  getProjectBids,
  getPublishedProjectsWithStats,
} from "@/server/actions/projects";
import { formatCurrency } from "@/lib/utils";

export default async function HomeownerDashboardPage() {
  const projects = await getHomeownerProjects();
  const active = projects.filter(
    (p) => !["archived", "cancelled", "completed"].includes(p.status)
  );

  const bidsByProject = await Promise.all(
    projects.map(async (p) => ({
      project: p,
      bids: await getProjectBids(p.id),
    }))
  );

  const totalBids = bidsByProject.reduce((sum, { bids }) => sum + bids.length, 0);
  const awarded = projects.filter((p) => p.status === "awarded").length;
  const avgBids =
    active.length > 0 ? (totalBids / active.length).toFixed(1) : "0";

  const recentBidActivity: MarketplaceActivity[] = bidsByProject
    .flatMap(({ project, bids }) =>
      bids.map((bid) => ({
        id: `home-bid-${bid.id}`,
        type: "bid" as const,
        title: `Bid on ${project.title.replace("[DEMO] ", "")}`,
        subtitle: `${bid.profiles?.full_name ?? "Contractor"} — ${formatCurrency(bid.total_price)}`,
        timestamp: bid.submitted_at ?? bid.updated_at,
        href: `/homeowner/projects/${project.id}/bids`,
      }))
    )
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 5);

  const publishedWithStats = await getPublishedProjectsWithStats();
  const activeWithStats = active.map((p) => {
    const found = publishedWithStats.find((x) => x.id === p.id);
    const bids = bidsByProject.find((b) => b.project.id === p.id)?.bids ?? [];
    const bidCount = bids.length;
    const prices = bids
      .map((b) => b.total_price)
      .filter((x): x is number => x != null);
    return (
      found ?? {
        ...p,
        bid_count: bidCount,
        lowest_bid: prices.length ? Math.min(...prices) : null,
      }
    );
  });

  const stats = [
    { label: "Active projects", value: active.length },
    { label: "Bids received", value: totalBids },
    { label: "Avg bids / project", value: avgBids },
    { label: "Awarded", value: awarded },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-pa-text">Your projects</h1>
          <p className="text-pa-text-sec">
            Manage bids, awards, and your construction journey.
          </p>
        </div>
        <Button asChild>
          <Link href="/homeowner/projects/new">
            <Plus className="h-4 w-4" /> Post a project
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-6">
              <p className="text-sm text-pa-text-sec">{s.label}</p>
              <p className="text-3xl font-bold">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {recentBidActivity.length > 0 && (
        <ActivityFeed
          items={recentBidActivity}
          title="Recent bids on your projects"
          compact
        />
      )}

      {active.length === 0 ? (
        <EmptyState
          icon={<FolderOpen className="h-10 w-10" />}
          title="No projects yet"
          description="Post your first residential project to start receiving bids from verified contractors."
          action={
            <Button asChild>
              <Link href="/homeowner/projects/new">Post a project</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Your active projects</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeWithStats.slice(0, 6).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                href={`/homeowner/projects/${project.id}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
