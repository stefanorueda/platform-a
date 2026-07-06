import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const PUBLIC_PREFIXES = [
  "/",
  "/how-it-works",
  "/for-homeowners",
  "/for-contractors",
  "/for-suppliers",
  "/contractors",
  "/suppliers",
  "/projects",
  "/pricing",
  "/help",
  "/contact",
  "/siteproof",
  "/login",
  "/register",
];

const AUTH_ROUTES = ["/login", "/register"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublic =
    PUBLIC_PREFIXES.some(
      (p) => pathname === p || (p !== "/" && pathname.startsWith(p + "/"))
    ) || pathname.startsWith("/_next") || pathname.includes(".");

  if (isPublic) {
    return updateSession(request);
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
