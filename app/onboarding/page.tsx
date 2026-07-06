import { redirect } from "next/navigation";
import { requireAuth, getDashboardPath } from "@/lib/auth/server";
import { OnboardingClient } from "@/components/forms/onboarding-client";

export default async function OnboardingPage() {
  const { profile } = await requireAuth();

  if (profile.role && profile.onboarding_status === "completed") {
    redirect(getDashboardPath(profile.role));
  }

  if (profile.role === "admin" || profile.role === "siteproof_sales_admin") {
    redirect(getDashboardPath(profile.role));
  }

  return (
    <div className="min-h-screen bg-pa-bg">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-pa-accent text-pa-accent-fg font-bold">PA</div>
          <h1 className="text-2xl font-bold text-pa-text">Welcome to Platform A</h1>
          <p className="mt-2 text-pa-text-sec">Let&apos;s set up your account in a few steps.</p>
        </div>
        <OnboardingClient profile={profile} />
      </div>
    </div>
  );
}
