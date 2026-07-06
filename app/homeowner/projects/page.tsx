import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getHomeownerProjects } from "@/server/actions/projects";
import { projectCover } from "@/lib/images";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function HomeownerProjectsPage() {
  const projects = await getHomeownerProjects();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button asChild><Link href="/homeowner/projects/new"><Plus className="h-4 w-4" /> New project</Link></Button>
      </div>

      {projects.length === 0 ? (
        <EmptyState title="No projects" description="Create your first project to get started." action={<Button asChild><Link href="/homeowner/projects/new">Post a project</Link></Button>} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pa-border text-left text-pa-text-sec">
                <th className="p-4 font-medium w-16"></th>
                <th className="p-4 font-medium">Title</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Budget</th>
                <th className="p-4 font-medium">Deadline</th>
                <th className="p-4 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id} className="border-b border-pa-border last:border-0">
                  <td className="p-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-lg">
                      <Image
                        src={projectCover(p)}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  </td>
                  <td className="p-4 font-medium">{p.title}</td>
                  <td className="p-4"><Badge>{p.status}</Badge></td>
                  <td className="p-4">{formatCurrency(p.budget_min)} – {formatCurrency(p.budget_max)}</td>
                  <td className="p-4">{formatDate(p.bidding_deadline)}</td>
                  <td className="p-4"><Link href={`/homeowner/projects/${p.id}`} className="text-pa-accent hover:underline">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
