import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSiteProofUrl } from "@/lib/env/public";

export default function ContractorSiteProofPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">SiteProof handoff</h1>
      <Card>
        <CardHeader><CardTitle>Move into construction operations</CardTitle></CardHeader>
        <CardContent className="space-y-4 text-sm text-pa-text-sec">
          <p>
            When your awarded project is ready for field operations, create a SiteProof handoff package.
            This bundles project details, accepted bid, milestones, RFQs, purchase orders, and delivery risks.
          </p>
          <p>
            Without <code className="text-xs">SITEPROOF_API_URL</code>, a handoff record is saved locally with status <strong>ready</strong> — no fake API success.
          </p>
          <p className="text-xs">Open an awarded project workspace to hand off a specific project.</p>
          <a href={getSiteProofUrl()} target="_blank" rel="noopener noreferrer" className="inline-block text-pa-accent hover:underline">
            Visit SiteProof →
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
