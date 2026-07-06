import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getContractorBids } from "@/server/actions/bids";
import { formatCurrency } from "@/lib/utils";

export default async function ContractorBidsPage() {
  const bids = await getContractorBids();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My bids</h1>
      {bids.length === 0 ? (
        <EmptyState title="No bids yet" description="Discover projects and submit your first bid." action={<Button asChild><Link href="/contractor/projects">Browse projects</Link></Button>} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-pa-border text-left text-pa-text-sec"><th className="p-4">Project</th><th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4"></th></tr></thead>
            <tbody>
              {bids.map((b) => (
                <tr key={b.id} className="border-b border-pa-border">
                  <td className="p-4">{b.projects?.title}</td>
                  <td className="p-4">{formatCurrency(b.total_price)}</td>
                  <td className="p-4"><Badge>{b.status}</Badge></td>
                  <td className="p-4"><Link href={`/contractor/bids/${b.id}`} className="text-pa-accent">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
