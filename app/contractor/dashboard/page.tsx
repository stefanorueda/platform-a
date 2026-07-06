import Link from "next/link";
import { Search, FileText, Trophy, ArrowRight } from "lucide-react";
import { ActivityFeed } from "@/components/marketplace/activity-feed";
import { ProjectCard } from "@/components/marketplace/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getPublishedProjectsWithStats,
  getMarketplaceActivity,
} from "@/server/actions/projects";
import { getContractorBids } from "@/server/actions/bids";
import { getAwardedProjects } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function ContractorDashboardPage() {
  const [projects, bids, awarded, activity] = await Promise.all([
    getPublishedProjectsWithStats(),
    getContractorBids(),
    getAwardedProjects(),
    getMarketplaceActivity(4),
  ]);

  const activeBids = bids.filter(
    (b) => !["withdrawn", "rejected", "expired"].includes(b.status)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Contractor dashboard</h1>
        <p className="text-pa-text-sec">
          Discover projects, manage bids, and procure materials.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Open projects</p>
            <p className="text-3xl font-bold">{projects.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Active bids</p>
            <p className="text-3xl font-bold">{activeBids.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Awarded</p>
            <p className="text-3xl font-bold">{awarded.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Bid pipeline value</p>
            <p className="text-3xl font-bold">
              {formatCurrency(
                activeBids.reduce((s, b) => s + (b.total_price ?? 0), 0)
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recommended open projects</h2>
          <Button variant="link" asChild>
            <Link href="/contractor/projects">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              href={`/contractor/projects/${project.id}`}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your bid pipeline</h2>
            <Button variant="link" size="sm" asChild>
              <Link href="/contractor/bids">All bids</Link>
            </Button>
          </div>
          <div className="divide-y divide-pa-border rounded-2xl border border-pa-border bg-pa-card">
            {activeBids.slice(0, 5).map((bid) => (
              <Link
                key={bid.id}
                href={`/contractor/bids/${bid.id}`}
                className="flex items-center justify-between gap-4 p-4 hover:bg-pa-surface-0 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-medium truncate">
                    {(bid as { projects?: { title?: string } }).projects?.title?.replace(
                      "[DEMO] ",
                      ""
                    ) ?? "Project bid"}
                  </p>
                  <p className="text-sm text-pa-text-sec">
                    {formatCurrency(bid.total_price)} · {bid.timeline_days} days
                  </p>
                </div>
                <Badge>{bid.status}</Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent awards</h2>
            <Button variant="link" size="sm" asChild>
              <Link href="/contractor/awarded">View all</Link>
            </Button>
          </div>
          {awarded.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-sm text-pa-text-sec">
                No awarded projects yet. Keep bidding on open listings.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {awarded.slice(0, 3).map((a) => (
                <Link
                  key={a.id}
                  href={`/contractor/awarded/${a.id}`}
                  className="flex items-center justify-between rounded-xl border border-pa-border bg-pa-card p-4 hover:shadow-pa transition-shadow"
                >
                  <div>
                    <p className="font-medium">
                      {(a as { projects?: { title?: string } }).projects?.title?.replace(
                        "[DEMO] ",
                        ""
                      ) ?? "Awarded project"}
                    </p>
                    <p className="text-sm text-pa-text-sec">
                      {formatCurrency(a.contract_value)} ·{" "}
                      {formatDate(a.awarded_at)}
                    </p>
                  </div>
                  <Trophy className="h-5 w-5 text-pa-success" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <ActivityFeed items={activity} title="Marketplace pulse" compact />

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/contractor/projects">
          <Card className="hover:shadow-pa-lg transition-shadow">
            <CardContent className="flex items-center gap-3 p-6">
              <Search className="h-8 w-8 text-pa-accent" />
              <div>
                <p className="font-semibold">Discover projects</p>
                <p className="text-sm text-pa-text-sec">{projects.length} open</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/contractor/bids">
          <Card className="hover:shadow-pa-lg transition-shadow">
            <CardContent className="flex items-center gap-3 p-6">
              <FileText className="h-8 w-8 text-pa-warm" />
              <div>
                <p className="font-semibold">My bids</p>
                <p className="text-sm text-pa-text-sec">{activeBids.length} active</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/contractor/awarded">
          <Card className="hover:shadow-pa-lg transition-shadow">
            <CardContent className="flex items-center gap-3 p-6">
              <Trophy className="h-8 w-8 text-pa-success" />
              <div>
                <p className="font-semibold">Awarded projects</p>
                <p className="text-sm text-pa-text-sec">{awarded.length} won</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
