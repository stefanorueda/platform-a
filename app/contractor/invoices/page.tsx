import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getContractorInvoices } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function ContractorInvoicesPage() {
  const invoices = await getContractorInvoices();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Invoices</h1>
      {!invoices.length ? (
        <EmptyState title="No invoices" description="Supplier invoices linked to your purchase orders will appear here." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-pa-text-sec">
                <th className="p-4">Invoice #</th>
                <th className="p-4">PO</th>
                <th className="p-4">Project</th>
                <th className="p-4">Supplier</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Due</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-pa-border">
                  <td className="p-4 font-mono">{inv.invoice_number}</td>
                  <td className="p-4 font-mono">{inv.purchase_orders?.po_number}</td>
                  <td className="p-4">{inv.purchase_orders?.projects?.title}</td>
                  <td className="p-4">{inv.supplier?.full_name}</td>
                  <td className="p-4">{formatCurrency(inv.amount)}</td>
                  <td className="p-4">{formatDate(inv.due_date)}</td>
                  <td className="p-4"><Badge>{inv.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
