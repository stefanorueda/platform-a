"use client";

import { Hammer, Home, Package, Shield } from "lucide-react";
import { demoLoginAction } from "@/server/actions/demo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const DEMO_ROLES = [
  { id: "homeowner" as const, label: "Homeowner", icon: Home, desc: "Sarah Mitchell — 3 projects, compare bids" },
  { id: "contractor" as const, label: "Contractor", icon: Hammer, desc: "Mike Torres — bids, RFQs, SiteProof" },
  { id: "supplier" as const, label: "Supplier", icon: Package, desc: "BuildMart — RFQ invites & quotes" },
  { id: "admin" as const, label: "Admin", icon: Shield, desc: "Platform admin — analytics & leads" },
];

export function DemoLoginPanel() {
  return (
    <Card className="mt-6 border-pa-warm/30 bg-pa-warm-muted/20">
      <CardHeader>
        <CardTitle className="text-base">Try demo mode</CardTitle>
        <CardDescription>
          Explore Platform A with realistic sample data — no account or database required.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2">
        {DEMO_ROLES.map((role) => (
          <form key={role.id} action={async () => { await demoLoginAction(role.id); }}>
            <Button type="submit" variant="secondary" className="h-auto w-full justify-start gap-3 py-3 text-left">
              <role.icon className="h-5 w-5 shrink-0 text-pa-accent" />
              <span>
                <span className="block font-medium">{role.label}</span>
                <span className="block text-xs font-normal text-pa-text-sec">{role.desc}</span>
              </span>
            </Button>
          </form>
        ))}
      </CardContent>
    </Card>
  );
}
