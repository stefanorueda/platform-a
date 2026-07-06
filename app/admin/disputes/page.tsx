import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Disputes" table="disputes" columns={[{ key: "title", label: "title" }, { key: "status", label: "status" }]} />;
}
