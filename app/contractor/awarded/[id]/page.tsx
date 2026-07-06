import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAwardedProjectById, getContractorRfqs, getPurchaseOrders } from "@/server/actions/procurement";
import { requireRole } from "@/lib/auth/server";
import { formatCurrency } from "@/lib/utils";
import { SiteProofHandoffButton } from "@/components/forms/siteproof-handoff";
import { DEMO_IDS } from "@/lib/demo/fixtures";

export default async function AwardedProjectDetailPage({ params }: { params: { id: string } }) {
  await requireRole(["contractor", "subcontractor"]);
  const awarded = await getAwardedProjectById(params.id);
  if (!awarded) notFound();

  const rfqs = await getContractorRfqs();
  const pos = await getPurchaseOrders();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{awarded.projects?.title}</h1>
          <p className="text-pa-text-sec">Awarded workspace</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" asChild><Link href={`/contractor/rfqs/new?awarded=${params.id}`}>Create RFQ</Link></Button>
          <SiteProofHandoffButton awardedProjectId={params.id || DEMO_IDS.awarded1} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-base">Accepted bid</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-1">
            <p>{formatCurrency(awarded.contractor_bids?.total_price)}</p>
            <p>{awarded.contractor_bids?.timeline_days} days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Homeowner</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-1">
            <p>{awarded.homeowner?.full_name}</p>
            <p className="text-pa-text-sec">{awarded.homeowner?.email}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Quick links</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-2">
            <Link href="/contractor/rfqs" className="block text-pa-accent">RFQs ({rfqs?.length ?? 0})</Link>
            <Link href="/contractor/purchase-orders" className="block text-pa-accent">POs ({pos?.length ?? 0})</Link>
            <Link href="/contractor/siteproof" className="block text-pa-accent">SiteProof handoff</Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
