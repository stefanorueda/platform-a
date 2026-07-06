import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getPurchaseOrders } from "@/server/actions/procurement";
import { formatCurrency } from "@/lib/utils";

export default async function PurchaseOrdersPage() {
  const pos = await getPurchaseOrders();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Purchase orders</h1>
      {!pos?.length ? (
        <EmptyState title="No purchase orders" description="Accept a supplier quote to generate a PO." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left text-pa-text-sec"><th className="p-4">PO #</th><th className="p-4">Total</th><th className="p-4">Status</th><th className="p-4"></th></tr></thead>
            <tbody>
              {pos.map((po) => (
                <tr key={po.id} className="border-b">
                  <td className="p-4 font-mono">{po.po_number}</td>
                  <td className="p-4">{formatCurrency(po.total_amount)}</td>
                  <td className="p-4"><Badge>{po.status}</Badge></td>
                  <td className="p-4"><Link href={`/contractor/purchase-orders/${po.id}`} className="text-pa-accent">Print</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
