import "server-only";

import { cookies } from "next/headers";
import { DEMO_COOKIE, DEMO_USERS, isDemoMode } from "@/lib/demo/config";
import { avatarImageUrl } from "@/lib/images";
import type { Profile, UserRole } from "@/types/domain";

export type DemoRole = keyof typeof DEMO_USERS;

export async function getDemoRole(): Promise<DemoRole | null> {
  if (!isDemoMode()) return null;
  const cookieStore = await cookies();
  const role = cookieStore.get(DEMO_COOKIE)?.value as DemoRole | undefined;
  if (role && role in DEMO_USERS) return role;
  return null;
}

export function demoProfile(role: DemoRole): Profile {
  const user = DEMO_USERS[role];
  const avatarKind = role === "homeowner" || role === "admin" ? "person" : "company";
  return {
    id: user.id,
    email: user.email,
    full_name: user.full_name,
    phone: "+1 (512) 555-0100",
    avatar_url: avatarImageUrl(user.full_name, avatarKind),
    role: user.role as UserRole,
    onboarding_status: "completed",
    onboarding_step: null,
    is_active: true,
    created_at: "2026-01-15T10:00:00Z",
    updated_at: "2026-06-01T10:00:00Z",
  };
}

export async function getDemoProfile(): Promise<Profile | null> {
  const role = await getDemoRole();
  if (!role) return null;
  return demoProfile(role);
}
