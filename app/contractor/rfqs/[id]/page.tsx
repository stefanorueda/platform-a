import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getRfqById } from "@/server/actions/procurement";
import { formatCurrency } from "@/lib/utils";
import { QuoteComparisonAi } from "@/components/forms/quote-comparison-ai";
import { AcceptQuoteButton } from "@/components/forms/accept-quote-button";

export default async function RfqDetailPage({ params }: { params: { id: string } }) {
  const rfq = await getRfqById(params.id);
  if (!rfq) notFound();

  return (
    <div className="space-y-6">
      <div className="flex justify-between gap-4">
        <div>
          <Badge className="mb-2">{rfq.status}</Badge>
          <h1 className="text-2xl font-bold">{rfq.title}</h1>
        </div>
      </div>

      <QuoteComparisonAi rfqId={params.id} />

      <Card>
        <CardHeader><CardTitle>Line items</CardTitle></CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {rfq.rfq_line_items?.map((li: { id: string; item_name: string; quantity: number; unit: string }) => (
              <li key={li.id}>{li.item_name} — {li.quantity} {li.unit}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <h2 className="text-lg font-semibold">Supplier quotes</h2>
      {!rfq.supplier_quotes?.length ? (
        <p className="text-pa-text-sec">No quotes yet.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {rfq.supplier_quotes.map((q: { id: string; profiles?: { full_name: string }; total_amount: number; status: string; delivery_fee: number }) => (
            <Card key={q.id}>
              <CardHeader>
                <CardTitle className="text-base">{q.profiles?.full_name ?? "Supplier"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>Total: {formatCurrency(q.total_amount)}</p>
                <p>Delivery fee: {formatCurrency(q.delivery_fee)}</p>
                <Badge>{q.status}</Badge>
                {q.status === "submitted" && <AcceptQuoteButton quoteId={q.id} />}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
