import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getSupplierPurchaseOrders } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function SupplierPurchaseOrdersPage() {
  const pos = await getSupplierPurchaseOrders();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Purchase orders</h1>
      {!pos.length ? (
        <EmptyState title="No purchase orders" description="POs are created when contractors accept your quotes." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-pa-text-sec">
                <th className="p-4">PO #</th>
                <th className="p-4">Project</th>
                <th className="p-4">Total</th>
                <th className="p-4">Created</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {pos.map((po) => (
                <tr key={po.id} className="border-b border-pa-border">
                  <td className="p-4 font-mono">{po.po_number}</td>
                  <td className="p-4">{po.projects?.title}</td>
                  <td className="p-4">{formatCurrency(po.total_amount)}</td>
                  <td className="p-4">{formatDate(po.created_at)}</td>
                  <td className="p-4"><Badge>{po.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
