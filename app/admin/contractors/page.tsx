import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Contractors" table="contractor_profiles" columns={[{ key: "verification_status", label: "verification_status" }, { key: "average_rating", label: "average_rating" }]} />;
}
