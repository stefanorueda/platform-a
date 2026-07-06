import { AdminTablePage } from "@/components/dashboard/admin-table-page";
export default function Page() {
  return <AdminTablePage title="Projects" table="projects" columns={[{ key: "title", label: "title" }, { key: "status", label: "status" }, { key: "city", label: "city" }, { key: "budget_max", label: "budget_max" }]} />;
}
