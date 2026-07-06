"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createOrUpdateBid } from "@/server/actions/bids";

function BidFormInner() {
  const projectId = useSearchParams().get("project");
  if (!projectId) return <p className="text-pa-text-sec">Select a project first.</p>;

  return (
    <Card>
      <CardHeader><CardTitle>Submit bid</CardTitle></CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Total price</Label><Input name="total_price" type="number" required /></div>
            <div><Label>Timeline (days)</Label><Input name="timeline_days" type="number" required /></div>
            <div><Label>Labor price</Label><Input name="labor_price" type="number" /></div>
            <div><Label>Material estimate</Label><Input name="material_estimate" type="number" /></div>
          </div>
          <div><Label>Payment terms</Label><Input name="payment_terms" required /></div>
          <div><Label>Warranty</Label><Input name="warranty" /></div>
          <div><Label>Scope inclusions</Label><Textarea name="scope_inclusions" required rows={4} /></div>
          <div><Label>Scope exclusions</Label><Textarea name="scope_exclusions" rows={2} /></div>
          <div><Label>Assumptions</Label><Textarea name="assumptions" rows={2} /></div>
          <div className="flex gap-3">
            <Button type="submit" formAction={async (fd) => { await createOrUpdateBid(projectId, fd, false); }} variant="secondary">Save draft</Button>
            <Button type="submit" formAction={async (fd) => { await createOrUpdateBid(projectId, fd, true); }}>Submit bid</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default function NewBidPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">New bid</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <BidFormInner />
      </Suspense>
    </div>
  );
}
