import Image from "next/image";
import Link from "next/link";
import { Plus, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getHomeownerProjects } from "@/server/actions/projects";
import { projectCover } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function HomeownerDashboardPage() {
  const projects = await getHomeownerProjects();
  const active = projects.filter((p) => !["archived", "cancelled", "completed"].includes(p.status));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-pa-text">Your projects</h1>
          <p className="text-pa-text-sec">Manage bids, awards, and your construction journey.</p>
        </div>
        <Button asChild>
          <Link href="/homeowner/projects/new"><Plus className="h-4 w-4" /> Post a project</Link>
        </Button>
      </div>

      {active.length === 0 ? (
        <EmptyState
          icon={<FolderOpen className="h-10 w-10" />}
          title="No projects yet"
          description="Post your first residential project to start receiving bids from verified contractors."
          action={<Button asChild><Link href="/homeowner/projects/new">Post a project</Link></Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {active.slice(0, 6).map((project) => (
            <Link key={project.id} href={`/homeowner/projects/${project.id}`}>
              <Card className="h-full overflow-hidden transition-shadow hover:shadow-pa-lg">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={projectCover(project)}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base line-clamp-1">{project.title}</CardTitle>
                    <Badge variant={project.status === "awarded" ? "success" : "accent"}>{project.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-pa-text-sec space-y-1">
                  <p>{project.city}, {project.state}</p>
                  <p>{formatCurrency(project.budget_min)} – {formatCurrency(project.budget_max)}</p>
                  {project.bidding_deadline && <p>Bids due {formatDate(project.bidding_deadline)}</p>}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
