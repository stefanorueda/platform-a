import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSupplierRfqs } from "@/server/actions/procurement";
import { requireRole } from "@/lib/auth/server";
import { DEMO_IDS } from "@/lib/demo/fixtures";

export default async function SupplierRfqDetailPage({ params }: { params: { id: string } }) {
  await requireRole(["supplier"]);
  const invites = await getSupplierRfqs();
  const invite = invites.find((i) => i.rfq_id === params.id);
  if (!invite) notFound();

  const rfq = invite.rfqs;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{rfq?.title}</h1>
      <Card>
        <CardHeader><CardTitle>Request details</CardTitle></CardHeader>
        <CardContent className="text-sm text-pa-text-sec space-y-2">
          <p>{rfq?.description}</p>
          <p>Delivery: {rfq?.delivery_location}</p>
          <ul className="mt-4 space-y-1">
            {rfq?.rfq_line_items?.map((li: { id: string; item_name: string; quantity: number; unit: string; specification?: string }) => (
              <li key={li.id}><strong>{li.item_name}</strong> — {li.quantity} {li.unit}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Button asChild><Link href={`/supplier/quotes/new?rfq=${params.id || DEMO_IDS.rfq1}`}>Submit quote</Link></Button>
    </div>
  );
}
