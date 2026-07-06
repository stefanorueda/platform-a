import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Bids" table="contractor_bids" columns={[{ key: "total_price", label: "total_price" }, { key: "status", label: "status" }, { key: "timeline_days", label: "timeline_days" }]} />;
}
