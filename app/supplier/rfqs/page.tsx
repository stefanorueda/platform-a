import Link from "next/link";
import { getSupplierRfqs } from "@/server/actions/procurement";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";

export default async function SupplierRfqsPage() {
  const invites = await getSupplierRfqs();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">RFQ invitations</h1>
      {!invites.length ? <EmptyState title="No invitations" description="Check back when contractors send RFQs." /> : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left text-pa-text-sec"><th className="p-4">RFQ</th><th className="p-4">Project</th><th className="p-4">Status</th><th className="p-4"></th></tr></thead>
            <tbody>
              {invites.map((inv) => (
                <tr key={inv.id} className="border-b">
                  <td className="p-4">{inv.rfqs?.title}</td>
                  <td className="p-4">{inv.rfqs?.projects?.title}</td>
                  <td className="p-4"><Badge>{inv.status}</Badge></td>
                  <td className="p-4"><Link href={`/supplier/rfqs/${inv.rfq_id}`} className="text-pa-accent">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
