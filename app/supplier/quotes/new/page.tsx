"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitQuote } from "@/server/actions/procurement";

function QuoteForm() {
  const rfqId = useSearchParams().get("rfq") ?? "";

  return (
    <Card>
      <CardHeader><CardTitle>Submit quote</CardTitle></CardHeader>
      <CardContent>
        <form action={async (fd) => { await submitQuote(rfqId, fd); }} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Valid until</Label><Input name="valid_until" type="date" /></div>
            <div><Label>Delivery fee</Label><Input name="delivery_fee" type="number" defaultValue="0" /></div>
            <div><Label>Tax</Label><Input name="tax" type="number" defaultValue="0" /></div>
            <div><Label>Discount</Label><Input name="discount" type="number" defaultValue="0" /></div>
          </div>
          <div><Label>Payment terms</Label><Input name="payment_terms" /></div>
          <div><Label>Notes</Label><Textarea name="notes" /></div>
          <p className="text-sm font-medium">Line item pricing</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-pa-border p-3 sm:grid-cols-4">
              <Input name={`item_name_${i}`} placeholder="Item" />
              <Input name={`quantity_${i}`} type="number" placeholder="Qty" defaultValue="1" />
              <Input name={`unit_price_${i}`} type="number" placeholder="Unit price" />
              <Input name={`unit_${i}`} placeholder="Unit" defaultValue="ea" />
            </div>
          ))}
          <Button type="submit" disabled={!rfqId}>Submit quote</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function NewQuotePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">New quote</h1>
      <Suspense><QuoteForm /></Suspense>
    </div>
  );
}
