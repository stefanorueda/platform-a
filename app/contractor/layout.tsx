import { redirect } from "next/navigation";
import { requireRole, needsOnboarding } from "@/lib/auth/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";

const NAV = [
  { href: "/contractor/dashboard", label: "Dashboard" },
  { href: "/contractor/projects", label: "Discover projects" },
  { href: "/contractor/bids", label: "My bids" },
  { href: "/contractor/awarded", label: "Awarded" },
  { href: "/contractor/rfqs", label: "RFQs" },
  { href: "/contractor/purchase-orders", label: "Purchase orders" },
  { href: "/contractor/deliveries", label: "Deliveries" },
  { href: "/contractor/invoices", label: "Invoices" },
  { href: "/contractor/siteproof", label: "SiteProof" },
  { href: "/contractor/profile", label: "Profile" },
  { href: "/contractor/settings", label: "Settings" },
];

export default async function ContractorLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireRole(["contractor", "subcontractor"]);
  if (needsOnboarding(profile)) redirect("/onboarding");

  return (
    <DashboardShell navItems={NAV} roleLabel="Contractor" userName={profile.full_name} userAvatarUrl={profile.avatar_url}>
      {children}
    </DashboardShell>
  );
}
