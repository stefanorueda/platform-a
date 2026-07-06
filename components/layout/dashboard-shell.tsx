"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Bell, LogOut } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { signOutAction } from "@/server/actions/auth";

export interface NavItem {
  href: string;
  label: string;
}

import { DemoModeBanner } from "@/components/demo/demo-mode-banner";
import { Avatar } from "@/components/ui/avatar";

export function DashboardShell({
  children,
  navItems,
  roleLabel,
  userName,
  userAvatarUrl,
}: {
  children: React.ReactNode;
  navItems: NavItem[];
  roleLabel: string;
  userName: string;
  userAvatarUrl?: string | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-pa-bg">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r border-pa-border bg-pa-card transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-pa-border px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pa-accent text-pa-accent-fg text-xs font-bold">BP</div>
            <div>
              <p className="text-sm font-semibold">BidProof</p>
              <p className="text-xs text-pa-text-sec">{roleLabel}</p>
            </div>
          </Link>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-1 p-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block rounded-xl px-3 py-2.5 text-sm transition-colors",
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "bg-pa-accent-muted text-teal-900 font-medium"
                  : "text-pa-text-sec hover:bg-pa-surface-0 hover:text-pa-text"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 border-t border-pa-border p-3">
          <div className="flex items-center gap-2 px-2">
            <Avatar name={userName} src={userAvatarUrl} kind="person" size="sm" />
            <p className="truncate text-xs text-pa-muted">{userName}</p>
          </div>
          <form action={signOutAction}>
            <Button type="submit" variant="ghost" size="sm" className="mt-1 w-full justify-start gap-2">
              <LogOut className="h-4 w-4" /> Sign out
            </Button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <DemoModeBanner />
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-pa-border bg-pa-card/90 px-4 backdrop-blur-md lg:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <Button variant="ghost" size="icon" asChild>
            <Link href={navItems.find((n) => n.label === "Messages")?.href ?? "#"}>
              <Bell className="h-5 w-5" />
            </Link>
          </Button>
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
