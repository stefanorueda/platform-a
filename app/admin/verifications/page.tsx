import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Verifications" table="verification_requests" columns={[{ key: "request_type", label: "request_type" }, { key: "status", label: "status" }]} />;
}
