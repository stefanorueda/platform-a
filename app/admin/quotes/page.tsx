import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Quotes" table="supplier_quotes" columns={[{ key: "total_amount", label: "total_amount" }, { key: "status", label: "status" }]} />;
}
