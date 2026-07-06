import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getAwardedProjects } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function AwardedProjectsPage() {
  const awarded = await getAwardedProjects();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Awarded projects</h1>
      {!awarded?.length ? (
        <EmptyState title="No awarded projects" description="Win bids to unlock procurement and SiteProof handoff." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {awarded.map((a) => (
            <Link key={a.id} href={`/contractor/awarded/${a.id}`} className="rounded-2xl border border-pa-border bg-pa-card p-6 hover:shadow-pa-lg transition-shadow">
              <div className="flex justify-between gap-2">
                <h3 className="font-semibold">{a.projects?.title}</h3>
                <Badge variant="success">Awarded</Badge>
              </div>
              <p className="mt-2 text-sm text-pa-text-sec">{a.projects?.city}, {a.projects?.state}</p>
              <p className="mt-1 text-sm">{formatCurrency(a.contract_value)} · {formatDate(a.awarded_at)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
