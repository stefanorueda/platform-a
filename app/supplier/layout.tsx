import { redirect } from "next/navigation";
import { requireRole, needsOnboarding } from "@/lib/auth/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";

const NAV = [
  { href: "/supplier/dashboard", label: "Dashboard" },
  { href: "/supplier/rfqs", label: "RFQ invitations" },
  { href: "/supplier/quotes", label: "My quotes" },
  { href: "/supplier/purchase-orders", label: "Purchase orders" },
  { href: "/supplier/deliveries", label: "Deliveries" },
  { href: "/supplier/catalog", label: "Catalog" },
  { href: "/supplier/profile", label: "Profile" },
  { href: "/supplier/settings", label: "Settings" },
];

export default async function SupplierLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireRole(["supplier"]);
  if (needsOnboarding(profile)) redirect("/onboarding");

  return (
    <DashboardShell navItems={NAV} roleLabel="Supplier" userName={profile.full_name} userAvatarUrl={profile.avatar_url}>
      {children}
    </DashboardShell>
  );
}
