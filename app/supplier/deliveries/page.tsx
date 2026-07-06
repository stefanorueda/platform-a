import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getSupplierDeliveries } from "@/server/actions/procurement";
import { formatDate } from "@/lib/utils";

export default async function SupplierDeliveriesPage() {
  const deliveries = await getSupplierDeliveries();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Deliveries</h1>
      {!deliveries.length ? (
        <EmptyState title="No deliveries scheduled" description="Delivery records are created from accepted purchase orders." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-pa-text-sec">
                <th className="p-4">PO</th>
                <th className="p-4">Project</th>
                <th className="p-4">Scheduled</th>
                <th className="p-4">Delivered</th>
                <th className="p-4">Status</th>
                <th className="p-4">Tracking</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map((d) => (
                <tr key={d.id} className="border-b border-pa-border">
                  <td className="p-4 font-mono">{d.purchase_orders?.po_number}</td>
                  <td className="p-4">{d.purchase_orders?.projects?.title}</td>
                  <td className="p-4">{formatDate(d.scheduled_date)}</td>
                  <td className="p-4">{formatDate(d.actual_delivery_date)}</td>
                  <td className="p-4"><Badge>{d.status}</Badge></td>
                  <td className="p-4 text-pa-text-sec">{d.tracking_number ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
