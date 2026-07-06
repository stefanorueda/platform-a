import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Users" table="profiles" columns={[{ key: "full_name", label: "full_name" }, { key: "email", label: "email" }, { key: "role", label: "role" }, { key: "onboarding_status", label: "onboarding_status" }]} />;
}
