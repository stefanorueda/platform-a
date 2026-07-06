import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getSupplierQuotes } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function SupplierQuotesPage() {
  const quotes = await getSupplierQuotes();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My quotes</h1>
      {!quotes.length ? (
        <EmptyState title="No quotes yet" description="Submit quotes on RFQ invitations to see them here." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-pa-text-sec">
                <th className="p-4">RFQ</th>
                <th className="p-4">Project</th>
                <th className="p-4">Total</th>
                <th className="p-4">Submitted</th>
                <th className="p-4">Status</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q.id} className="border-b border-pa-border">
                  <td className="p-4">{q.rfqs?.title}</td>
                  <td className="p-4">{q.rfqs?.projects?.title}</td>
                  <td className="p-4">{formatCurrency(q.total_amount)}</td>
                  <td className="p-4">{formatDate(q.submitted_at)}</td>
                  <td className="p-4"><Badge>{q.status}</Badge></td>
                  <td className="p-4"><Link href={`/supplier/quotes/${q.id}`} className="text-pa-accent">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
