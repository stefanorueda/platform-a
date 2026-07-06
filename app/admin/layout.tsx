import { requireRole } from "@/lib/auth/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/bids", label: "Bids" },
  { href: "/admin/rfqs", label: "RFQs" },
  { href: "/admin/quotes", label: "Quotes" },
  { href: "/admin/contractors", label: "Contractors" },
  { href: "/admin/suppliers", label: "Suppliers" },
  { href: "/admin/verifications", label: "Verifications" },
  { href: "/admin/disputes", label: "Disputes" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/siteproof-leads", label: "SiteProof leads" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireRole(["admin", "siteproof_sales_admin"]);

  return (
    <DashboardShell navItems={NAV} roleLabel="Admin" userName={profile.full_name} userAvatarUrl={profile.avatar_url}>
      {children}
    </DashboardShell>
  );
}
