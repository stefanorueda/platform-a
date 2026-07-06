"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE, DEMO_USERS, isDemoMode } from "@/lib/demo/config";
import { ROLE_DASHBOARD_PATHS, type UserRole } from "@/types/domain";

export async function demoLoginAction(role: keyof typeof DEMO_USERS) {
  if (!isDemoMode()) {
    return { error: "Demo mode is not enabled" };
  }

  const cookieStore = await cookies();
  cookieStore.set(DEMO_COOKIE, role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect(ROLE_DASHBOARD_PATHS[DEMO_USERS[role].role as UserRole]);
}

export async function demoLogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_COOKIE);
  redirect("/login");
}

export async function isDemoModeEnabled() {
  return isDemoMode();
}
