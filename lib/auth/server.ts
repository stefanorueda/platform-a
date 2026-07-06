import "server-only";

import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/demo/config";
import { getDemoProfile } from "@/lib/demo/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  ROLE_DASHBOARD_PATHS,
  type Profile,
  type UserRole,
} from "@/types/domain";

export async function getSession() {
  if (isDemoMode()) {
    const profile = await getDemoProfile();
    if (!profile) return null;
    return { id: profile.id, email: profile.email };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getProfile(userId: string): Promise<Profile | null> {
  if (isDemoMode()) {
    return getDemoProfile();
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  return data as Profile | null;
}

export async function requireAuth() {
  if (isDemoMode()) {
    const profile = await getDemoProfile();
    if (!profile) redirect("/login");
    return {
      user: { id: profile.id, email: profile.email },
      profile,
    };
  }

  const user = await getSession();
  if (!user) redirect("/login");
  const profile = await getProfile(user.id);
  if (!profile) redirect("/login");
  return { user, profile };
}

export async function requireRole(allowedRoles: UserRole[]) {
  const { user, profile } = await requireAuth();
  if (!profile.role || !allowedRoles.includes(profile.role)) {
    redirect(profile.role ? ROLE_DASHBOARD_PATHS[profile.role] : "/onboarding");
  }
  return { user, profile };
}

export function getDashboardPath(role: UserRole | null) {
  if (!role) return "/onboarding";
  return ROLE_DASHBOARD_PATHS[role];
}

export function needsOnboarding(profile: Profile) {
  if (isDemoMode()) return false;
  return profile.onboarding_status !== "completed" && profile.role !== "admin";
}
