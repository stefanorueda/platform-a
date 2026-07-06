import { notFound } from "next/navigation";
import { getPurchaseOrderById } from "@/server/actions/procurement";
import { requireRole } from "@/lib/auth/server";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PrintButton } from "@/components/shared/print-button";

export default async function PrintablePoPage({ params }: { params: { id: string } }) {
  await requireRole(["contractor", "subcontractor"]);
  const po = await getPurchaseOrderById(params.id);
  if (!po) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-8 print:max-w-none">
      <div className="flex justify-between print-hide">
        <h1 className="text-2xl font-bold">Purchase order</h1>
        <PrintButton />
      </div>
      <div className="rounded-2xl border border-pa-border bg-pa-card p-8">
        <div className="flex justify-between border-b border-pa-border pb-6">
          <div>
            <p className="text-sm text-pa-muted">Purchase Order</p>
            <p className="text-2xl font-bold font-mono">{po.po_number}</p>
          </div>
          <div className="text-right text-sm">
            <p>Status: {po.status}</p>
            <p>{formatDate(po.created_at)}</p>
          </div>
        </div>
        <div className="grid gap-6 py-6 sm:grid-cols-2 text-sm">
          <div><p className="font-medium">Project</p><p className="text-pa-text-sec">{po.projects?.title}</p></div>
          <div><p className="font-medium">Supplier</p><p className="text-pa-text-sec">{po.supplier?.full_name}</p></div>
        </div>
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left text-pa-text-sec"><th className="py-2">Item</th><th className="py-2">Qty</th><th className="py-2">Unit price</th><th className="py-2 text-right">Total</th></tr></thead>
          <tbody>
            {po.purchase_order_line_items?.map((li: { id: string; item_name: string; quantity: number; unit_price: number; total_price: number }) => (
              <tr key={li.id} className="border-b border-pa-border">
                <td className="py-2">{li.item_name}</td>
                <td className="py-2">{li.quantity}</td>
                <td className="py-2">{formatCurrency(li.unit_price)}</td>
                <td className="py-2 text-right">{formatCurrency(li.total_price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex justify-end text-sm">
          <p className="text-lg font-bold">Total: {formatCurrency(po.total_amount)}</p>
        </div>
      </div>
    </div>
  );
}
