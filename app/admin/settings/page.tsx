import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Platform settings</h1>
        <p className="mt-1 text-sm text-pa-text-sec">Admin configuration for the BidProof marketplace</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Marketplace</CardTitle>
            <CardDescription>Core platform behavior</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>Public project discovery</span>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Contractor verification required</span>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Supplier catalog visibility</span>
              <Badge>Verified only</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Default bidding window</span>
              <span className="text-pa-text-sec">21 days</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SiteProof integration</CardTitle>
            <CardDescription>Lead handoff on project award</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>Auto-create leads on award</span>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>API handoff</span>
              <Badge>Demo mode</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Minimum lead score threshold</span>
              <span className="text-pa-text-sec">60</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI assistants</CardTitle>
            <CardDescription>Scope helper and bid comparison</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>Project scope helper</span>
              <Badge>Configure API key</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Bid comparison assistant</span>
              <Badge>Configure API key</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Quote comparison assistant</span>
              <Badge>Configure API key</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Email and in-app alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>New bid notifications</span>
              <Badge variant="success">On</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>RFQ invite emails</span>
              <Badge variant="success">On</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery delay alerts</span>
              <Badge variant="success">On</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
