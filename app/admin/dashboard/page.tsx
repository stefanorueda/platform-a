import { getAdminAnalytics } from "@/server/actions/platform";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const analytics = await getAdminAnalytics();

  const metrics = [
    { label: "Total users", value: analytics.profiles },
    { label: "Projects posted", value: analytics.projects },
    { label: "Bids submitted", value: analytics.contractor_bids },
    { label: "Projects awarded", value: analytics.awarded_projects },
    { label: "RFQs created", value: analytics.rfqs },
    { label: "Quotes submitted", value: analytics.supplier_quotes },
    { label: "Purchase orders", value: analytics.purchase_orders },
    { label: "SiteProof leads", value: analytics.siteproof_leads },
    { label: "SiteProof conversions", value: analytics.siteproof_conversions },
    { label: "Marketplace value", value: formatCurrency(analytics.estimated_marketplace_value) },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-pa-text-sec">{m.label}</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">{m.value}</p></CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Users by role</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 text-sm">
            {Object.entries(analytics.byRole).map(([role, count]) => (
              <span key={role} className="rounded-lg bg-pa-surface-0 px-3 py-1">{role}: <strong>{count}</strong></span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
