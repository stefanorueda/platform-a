import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { getProjectById, getProjectBids } from "@/server/actions/projects";
import { formatCurrency } from "@/lib/utils";
import { BidComparisonAi } from "@/components/forms/bid-comparison-ai";

export default async function CompareBidsPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  if (!project) notFound();
  const bids = await getProjectBids(params.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Compare bids</h1>
        <Button variant="secondary" asChild><Link href={`/homeowner/projects/${params.id}/bids`}>Back to bids</Link></Button>
      </div>

      <BidComparisonAi projectId={params.id} />

      <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pa-border text-left text-pa-text-sec">
              <th className="p-3">Contractor</th>
              <th className="p-3">Total</th>
              <th className="p-3">Timeline</th>
              <th className="p-3">Warranty</th>
              <th className="p-3">Payment terms</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {bids.map((bid) => (
              <tr key={bid.id} className="border-b border-pa-border align-top">
                <td className="p-3 font-medium">
                  <div className="flex items-center gap-2">
                    <Avatar
                      name={bid.profiles?.full_name ?? "Contractor"}
                      src={bid.profiles?.avatar_url}
                      kind="company"
                      size="sm"
                    />
                    {bid.profiles?.full_name ?? "Contractor"}
                  </div>
                </td>
                <td className="p-3">{formatCurrency(bid.total_price)}</td>
                <td className="p-3">{bid.timeline_days} days</td>
                <td className="p-3 max-w-xs truncate">{bid.warranty ?? "—"}</td>
                <td className="p-3 max-w-xs truncate">{bid.payment_terms}</td>
                <td className="p-3"><Badge>{bid.status}</Badge></td>
                <td className="p-3">
                  <Button size="sm" asChild><Link href={`/homeowner/projects/${params.id}/award?bid=${bid.id}`}>Award</Link></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
