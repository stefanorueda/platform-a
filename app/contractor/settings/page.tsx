import { requireRole } from "@/lib/auth/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ContractorSettingsPage() {
  const { profile } = await requireRole(["contractor", "subcontractor"]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <CardHeader><CardTitle>Account</CardTitle></CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p>{profile.full_name}</p>
          <p className="text-pa-text-sec">{profile.email}</p>
          <p className="text-pa-text-sec">{profile.phone ?? "No phone on file"}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm text-pa-text-sec">
          <p>New project matches in your service area</p>
          <p>Bid status updates and homeowner messages</p>
          <p>RFQ quote responses and delivery alerts</p>
        </CardContent>
      </Card>
    </div>
  );
}
