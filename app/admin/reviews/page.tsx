import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Reviews" table="reviews" columns={[{ key: "review_type", label: "review_type" }, { key: "rating", label: "rating" }, { key: "status", label: "status" }]} />;
}
