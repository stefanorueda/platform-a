import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getContractorRfqs } from "@/server/actions/procurement";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";

export default async function ContractorRfqsPage() {
  const rfqs = await getContractorRfqs();

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">RFQs</h1>
        <Button asChild><Link href="/contractor/rfqs/new">New RFQ</Link></Button>
      </div>
      {!rfqs.length ? (
        <EmptyState title="No RFQs" description="Create an RFQ from an awarded project to invite suppliers." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left text-pa-text-sec"><th className="p-4">Title</th><th className="p-4">Status</th><th className="p-4">Quotes</th><th className="p-4"></th></tr></thead>
            <tbody>
              {rfqs.map((r) => (
                <tr key={r.id} className="border-b border-pa-border">
                  <td className="p-4 font-medium">{r.title}</td>
                  <td className="p-4"><Badge>{r.status}</Badge></td>
                  <td className="p-4">{r.supplier_quotes?.[0]?.count ?? 0}</td>
                  <td className="p-4"><Link href={`/contractor/rfqs/${r.id}`} className="text-pa-accent">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
