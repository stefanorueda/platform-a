import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getQuoteById } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function SupplierQuoteDetailPage({ params }: { params: { id: string } }) {
  const quote = await getQuoteById(params.id);
  if (!quote) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quote details</h1>
          <p className="mt-1 text-sm text-pa-text-sec">{quote.rfqs?.title}</p>
        </div>
        <Badge>{quote.status}</Badge>
      </div>

      <Card>
        <CardHeader><CardTitle>Summary</CardTitle></CardHeader>
        <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
          <div><p className="text-pa-text-sec">Project</p><p>{quote.rfqs?.projects?.title}</p></div>
          <div><p className="text-pa-text-sec">Total amount</p><p className="text-lg font-semibold">{formatCurrency(quote.total_amount)}</p></div>
          <div><p className="text-pa-text-sec">Delivery fee</p><p>{formatCurrency(quote.delivery_fee ?? quote.delivery_fee_amount)}</p></div>
          <div><p className="text-pa-text-sec">Valid until</p><p>{formatDate(quote.valid_until)}</p></div>
          <div><p className="text-pa-text-sec">Payment terms</p><p>{quote.payment_terms ?? "—"}</p></div>
          <div><p className="text-pa-text-sec">Submitted</p><p>{formatDate(quote.submitted_at)}</p></div>
        </CardContent>
      </Card>

      {quote.supplier_quote_line_items?.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Line items</CardTitle></CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-pa-text-sec"><th className="p-2">Item</th><th className="p-2">Qty</th><th className="p-2">Unit price</th><th className="p-2">Total</th></tr></thead>
              <tbody>
                {quote.supplier_quote_line_items.map((li: { id: string; item_name: string; quantity: number; unit: string; unit_price: number; total_price: number }) => (
                  <tr key={li.id} className="border-b">
                    <td className="p-2">{li.item_name}</td>
                    <td className="p-2">{li.quantity} {li.unit}</td>
                    <td className="p-2">{formatCurrency(li.unit_price)}</td>
                    <td className="p-2">{formatCurrency(li.total_price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Button variant="secondary" asChild><Link href="/supplier/quotes">Back to quotes</Link></Button>
    </div>
  );
}
