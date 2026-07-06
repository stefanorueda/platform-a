import { requireRole } from "@/lib/auth/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { getContractorProfile } from "@/server/actions/procurement";

export default async function ContractorProfilePage() {
  const { profile } = await requireRole(["contractor", "subcontractor"]);
  const contractorProfile = await getContractorProfile();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Company profile</h1>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar
              name={contractorProfile?.company_name ?? profile.full_name}
              src={profile.avatar_url}
              kind="company"
              size="xl"
            />
            <CardTitle>{contractorProfile?.company_name ?? profile.full_name}</CardTitle>
          </div>
          <Badge variant={contractorProfile?.verification_status === "verified" ? "success" : "default"}>
            {contractorProfile?.verification_status ?? "unverified"}
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
          <div><p className="text-pa-text-sec">Contact</p><p>{profile.full_name}</p><p className="text-pa-text-sec">{profile.email}</p></div>
          <div><p className="text-pa-text-sec">Service area</p><p>{contractorProfile?.area ?? "—"}</p></div>
          <div><p className="text-pa-text-sec">Specialty</p><p>{contractorProfile?.specialty ?? "—"}</p></div>
          <div><p className="text-pa-text-sec">License</p><p>{contractorProfile?.license_number ?? "—"}</p></div>
          <div><p className="text-pa-text-sec">Rating</p><p>{contractorProfile?.average_rating ?? "—"} ({contractorProfile?.review_count ?? 0} reviews)</p></div>
          <div><p className="text-pa-text-sec">Years in business</p><p>{contractorProfile?.years_in_business ?? "—"}</p></div>
        </CardContent>
      </Card>
    </div>
  );
}
