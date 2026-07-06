import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/states";
import { getProjectById, getProjectBids } from "@/server/actions/projects";
import { formatCurrency } from "@/lib/utils";

export default async function BidsPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  if (!project) notFound();
  const bids = await getProjectBids(params.id);

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Bids for {project.title}</h1>
        {bids.length > 1 && (
          <Button asChild><Link href={`/homeowner/projects/${params.id}/compare`}>Compare</Link></Button>
        )}
      </div>
      {!bids.length ? (
        <EmptyState title="No bids yet" description="Contractors will appear here once they submit proposals." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bids.map((b) => (
            <div key={b.id} className="rounded-2xl border border-pa-border bg-pa-card p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar
                    name={b.profiles?.full_name ?? "Contractor"}
                    src={b.profiles?.avatar_url}
                    kind="company"
                    size="md"
                  />
                  <p className="font-semibold">{b.profiles?.full_name}</p>
                </div>
                <Badge>{b.status}</Badge>
              </div>
              <p className="mt-2 text-2xl font-bold">{formatCurrency(b.total_price)}</p>
              <p className="text-sm text-pa-text-sec">{b.timeline_days} days</p>
              <Button className="mt-4" size="sm" asChild>
                <Link href={`/homeowner/projects/${params.id}/award?bid=${b.id}`}>Award</Link>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
