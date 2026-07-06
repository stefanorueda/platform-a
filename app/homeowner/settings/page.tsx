import { requireRole } from "@/lib/auth/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

export default async function SettingsPage() {
  const { profile } = await requireRole(["homeowner", "architect"]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4 text-sm">
          <Avatar name={profile.full_name} src={profile.avatar_url} kind="person" size="lg" />
          <div className="space-y-1">
            <p className="font-medium">{profile.full_name}</p>
            <p className="text-pa-text-sec">{profile.email}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
