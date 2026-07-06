import { requireRole } from "@/lib/auth/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { getSupplierProfile } from "@/server/actions/procurement";

export default async function SupplierProfilePage() {
  const { profile } = await requireRole(["supplier"]);
  const supplierProfile = await getSupplierProfile();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Company profile</h1>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar
              name={supplierProfile?.company_name ?? profile.full_name}
              src={profile.avatar_url}
              kind="company"
              size="xl"
            />
            <CardTitle>{supplierProfile?.company_name ?? profile.full_name}</CardTitle>
          </div>
          <Badge variant={supplierProfile?.verification_status === "verified" ? "success" : "default"}>
            {supplierProfile?.verification_status ?? "unverified"}
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
          <div><p className="text-pa-text-sec">Contact</p><p>{profile.full_name}</p><p className="text-pa-text-sec">{profile.email}</p></div>
          <div><p className="text-pa-text-sec">Service area</p><p>{supplierProfile?.area ?? "—"}</p></div>
          <div><p className="text-pa-text-sec">Specialty</p><p>{supplierProfile?.specialty ?? "—"}</p></div>
          <div><p className="text-pa-text-sec">Delivery radius</p><p>{supplierProfile?.delivery_radius_miles ? `${supplierProfile.delivery_radius_miles} mi` : "—"}</p></div>
          <div><p className="text-pa-text-sec">Rating</p><p>{supplierProfile?.average_rating ?? "—"} ({supplierProfile?.review_count ?? 0} reviews)</p></div>
        </CardContent>
      </Card>
    </div>
  );
}
