import { redirect } from "next/navigation";
import { requireRole, needsOnboarding } from "@/lib/auth/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";

const NAV = [
  { href: "/homeowner/dashboard", label: "Dashboard" },
  { href: "/homeowner/projects", label: "Projects" },
  { href: "/homeowner/messages", label: "Messages" },
  { href: "/homeowner/settings", label: "Settings" },
];

export default async function HomeownerLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireRole(["homeowner", "architect"]);
  if (needsOnboarding(profile)) redirect("/onboarding");

  return (
    <DashboardShell navItems={NAV} roleLabel="Homeowner" userName={profile.full_name} userAvatarUrl={profile.avatar_url}>
      {children}
    </DashboardShell>
  );
}
