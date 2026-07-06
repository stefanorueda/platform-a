import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBidById } from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function ContractorBidDetailPage({ params }: { params: { id: string } }) {
  const bid = await getBidById(params.id);
  if (!bid) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Bid details</h1>
          <p className="mt-1 text-sm text-pa-text-sec">{bid.projects?.title}</p>
        </div>
        <Badge>{bid.status}</Badge>
      </div>

      <Card>
        <CardHeader><CardTitle>Proposal summary</CardTitle></CardHeader>
        <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
          <div><p className="text-pa-text-sec">Total price</p><p className="text-lg font-semibold">{formatCurrency(bid.total_price)}</p></div>
          <div><p className="text-pa-text-sec">Timeline</p><p className="text-lg font-semibold">{bid.timeline_days ?? "—"} days</p></div>
          <div><p className="text-pa-text-sec">Labor</p><p>{formatCurrency(bid.labor_price)}</p></div>
          <div><p className="text-pa-text-sec">Materials estimate</p><p>{formatCurrency(bid.material_estimate)}</p></div>
          <div><p className="text-pa-text-sec">Start availability</p><p>{formatDate(bid.start_availability)}</p></div>
          <div><p className="text-pa-text-sec">Submitted</p><p>{formatDate(bid.submitted_at)}</p></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Scope & terms</CardTitle></CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div><p className="font-medium">Inclusions</p><p className="text-pa-text-sec">{bid.scope_inclusions ?? "—"}</p></div>
          <div><p className="font-medium">Exclusions</p><p className="text-pa-text-sec">{bid.scope_exclusions ?? "—"}</p></div>
          <div><p className="font-medium">Assumptions</p><p className="text-pa-text-sec">{bid.assumptions ?? "—"}</p></div>
          <div><p className="font-medium">Payment terms</p><p className="text-pa-text-sec">{bid.payment_terms ?? "—"}</p></div>
          <div><p className="font-medium">Warranty</p><p className="text-pa-text-sec">{bid.warranty ?? "—"}</p></div>
        </CardContent>
      </Card>

      {bid.bid_milestones?.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Payment milestones</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b text-left text-pa-text-sec"><th className="p-2">Milestone</th><th className="p-2">Amount</th><th className="p-2">Due</th></tr></thead>
                <tbody>
                  {bid.bid_milestones.map((m: { id: string; title: string; amount: number; due_date: string }) => (
                    <tr key={m.id} className="border-b"><td className="p-2">{m.title}</td><td className="p-2">{formatCurrency(m.amount)}</td><td className="p-2">{formatDate(m.due_date)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      <Button variant="secondary" asChild><Link href="/contractor/bids">Back to bids</Link></Button>
    </div>
  );
}
