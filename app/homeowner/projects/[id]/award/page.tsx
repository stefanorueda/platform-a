import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { getProjectById } from "@/server/actions/projects";
import { getBidById } from "@/server/actions/procurement";
import { awardBid } from "@/server/actions/bids";
import { formatCurrency } from "@/lib/utils";
import { getSiteProofUrl } from "@/lib/env/public";

export default async function AwardPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { bid?: string; success?: string };
}) {
  const project = await getProjectById(params.id);
  if (!project) notFound();

  if (searchParams.success) {
    return (
      <div className="mx-auto max-w-lg space-y-6 text-center">
        <Card className="border-pa-accent/30 bg-pa-accent-muted/20">
          <CardHeader><CardTitle>Contractor awarded!</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-pa-text-sec">Your project is now awarded. A SiteProof lead has been created.</p>
            <Button asChild className="w-full">
              <a href={getSiteProofUrl()} target="_blank" rel="noopener noreferrer">Manage this project in SiteProof</a>
            </Button>
            <Button variant="secondary" asChild className="w-full">
              <Link href={`/homeowner/projects/${params.id}`}>Back to project</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const bidId = searchParams.bid;
  if (!bidId) redirect(`/homeowner/projects/${params.id}/compare`);

  const bid = await getBidById(bidId);
  if (!bid) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Confirm award</h1>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar
              name={bid.profiles?.full_name ?? "Contractor"}
              src={bid.profiles?.avatar_url}
              kind="company"
              size="lg"
            />
            <CardTitle>{bid.profiles?.full_name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-pa-muted">Total price</p><p className="text-lg font-semibold">{formatCurrency(bid.total_price)}</p></div>
            <div><p className="text-pa-muted">Timeline</p><p className="text-lg font-semibold">{bid.timeline_days} days</p></div>
          </div>
          <div><p className="text-pa-muted">Inclusions</p><p className="whitespace-pre-wrap">{bid.scope_inclusions}</p></div>
          <div><p className="text-pa-muted">Payment terms</p><p>{bid.payment_terms}</p></div>
        </CardContent>
      </Card>
      <form action={async () => { await awardBid(params.id, bidId); }}>
        <Button type="submit" size="lg" className="w-full">Confirm award</Button>
      </form>
    </div>
  );
}
