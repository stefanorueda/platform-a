import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Rfqs" table="rfqs" columns={[{ key: "title", label: "title" }, { key: "status", label: "status" }]} />;
}
