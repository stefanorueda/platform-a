"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createRfq } from "@/server/actions/procurement";

function RfqForm() {
  const awardedId = useSearchParams().get("awarded") ?? "";

  return (
    <Card>
      <CardHeader><CardTitle>Create RFQ</CardTitle></CardHeader>
      <CardContent>
        <form action={async (fd) => { await createRfq(awardedId, fd); }} className="space-y-4">
          <div><Label>Title</Label><Input name="title" required /></div>
          <div><Label>Description</Label><Textarea name="description" /></div>
          <div><Label>Delivery location</Label><Input name="delivery_location" required /></div>
          <div><Label>Required delivery date</Label><Input name="required_delivery_date" type="date" /></div>
          <div><Label>Notes</Label><Textarea name="notes" /></div>
          <p className="text-sm font-medium">Line items</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-pa-border p-3 sm:grid-cols-4">
              <Input name={`item_name_${i}`} placeholder="Item name" />
              <Input name={`category_${i}`} placeholder="Category" />
              <Input name={`quantity_${i}`} type="number" placeholder="Qty" defaultValue="1" />
              <Input name={`unit_${i}`} placeholder="Unit" defaultValue="ea" />
            </div>
          ))}
          <Button type="submit" disabled={!awardedId}>Create RFQ</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function NewRfqPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">New RFQ</h1>
      <Suspense><RfqForm /></Suspense>
    </div>
  );
}
