import { getAdminAnalytics } from "@/server/actions/platform";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export default async function AdminAnalyticsPage() {
  const analytics = await getAdminAnalytics();

  const funnel = [
    { label: "Projects posted", value: analytics.projects },
    { label: "Bids submitted", value: analytics.contractor_bids },
    { label: "Projects awarded", value: analytics.awarded_projects },
    { label: "RFQs created", value: analytics.rfqs },
    { label: "Quotes received", value: analytics.supplier_quotes },
    { label: "Purchase orders", value: analytics.purchase_orders },
    { label: "SiteProof leads", value: analytics.siteproof_leads },
    { label: "Conversions", value: analytics.siteproof_conversions },
  ];

  const maxFunnel = Math.max(...funnel.map((f) => f.value), 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="mt-1 text-sm text-pa-text-sec">Marketplace activity and conversion funnel</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-pa-text-sec">Total users</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{analytics.profiles}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-pa-text-sec">Marketplace value</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{formatCurrency(analytics.estimated_marketplace_value)}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-pa-text-sec">Award rate</CardTitle></CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {analytics.projects > 0 ? Math.round((analytics.awarded_projects / analytics.projects) * 100) : 0}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-pa-text-sec">Lead conversion</CardTitle></CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {analytics.siteproof_leads > 0 ? Math.round((analytics.siteproof_conversions / analytics.siteproof_leads) * 100) : 0}%
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Conversion funnel</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {funnel.map((step) => (
            <div key={step.label} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{step.label}</span>
                <span className="font-medium">{step.value}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-pa-surface-0">
                <div
                  className="h-full rounded-full bg-pa-accent"
                  style={{ width: `${Math.max((step.value / maxFunnel) * 100, 4)}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Users by role</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 text-sm">
            {Object.entries(analytics.byRole).map(([role, count]) => (
              <span key={role} className="rounded-lg bg-pa-surface-0 px-3 py-1">
                {role}: <strong>{count}</strong>
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
