import { isSupabaseConfigured } from "@/lib/env/public";

export function isDemoMode() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return true;
  if (process.env.DEMO_MODE === "true") return true;
  // Auto-enable when Supabase is not configured (e.g. Vercel preview without secrets)
  if (!isSupabaseConfigured()) return true;
  return false;
}

export const DEMO_COOKIE = "pa_demo_role";

export const DEMO_USERS = {
  homeowner: {
    id: "00000000-0000-4000-8000-000000000001",
    email: "sarah.homeowner@demo.platforma.dev",
    full_name: "Sarah Mitchell",
    role: "homeowner" as const,
  },
  contractor: {
    id: "00000000-0000-4000-8000-000000000002",
    email: "mike.contractor@demo.platforma.dev",
    full_name: "Mike Torres Construction",
    role: "contractor" as const,
  },
  supplier: {
    id: "00000000-0000-4000-8000-000000000003",
    email: "buildmart@demo.platforma.dev",
    full_name: "BuildMart Supply Co.",
    role: "supplier" as const,
  },
  admin: {
    id: "00000000-0000-4000-8000-000000000004",
    email: "admin@demo.platforma.dev",
    full_name: "Platform Admin",
    role: "admin" as const,
  },
};
