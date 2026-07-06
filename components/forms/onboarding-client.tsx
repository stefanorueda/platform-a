"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  selectRoleAction,
  completeHomeownerOnboarding,
  completeContractorOnboarding,
  completeSupplierOnboarding,
} from "@/server/actions/auth";
import type { Profile } from "@/types/domain";
import { PROJECT_TYPES } from "@/types/domain";

const ROLES = [
  { id: "homeowner", label: "Homeowner", desc: "Post projects and hire contractors" },
  { id: "contractor", label: "Contractor", desc: "Bid on residential projects" },
  { id: "supplier", label: "Supplier", desc: "Quote on material RFQs" },
  { id: "architect", label: "Architect / Designer", desc: "Collaborate on residential projects" },
] as const;

export function OnboardingClient({ profile }: { profile: Profile }) {
  const [role, setRole] = useState(profile.role ?? "");
  const [step, setStep] = useState(profile.role ? "details" : "role");

  async function handleRoleSelect(selectedRole: string) {
    const fd = new FormData();
    fd.set("role", selectedRole);
    await selectRoleAction(fd);
    setRole(selectedRole);
    setStep("details");
  }

  if (step === "role") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {ROLES.map((r) => (
          <button key={r.id} onClick={() => handleRoleSelect(r.id)} className="text-left">
            <Card className="h-full transition-shadow hover:shadow-pa-lg">
              <CardHeader>
                <CardTitle className="text-base">{r.label}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-pa-text-sec">{r.desc}</CardContent>
            </Card>
          </button>
        ))}
      </div>
    );
  }

  if (role === "homeowner") {
    return (
      <Card>
        <CardHeader><CardTitle>Your details</CardTitle></CardHeader>
        <CardContent>
          <form action={async (fd) => { await completeHomeownerOnboarding(fd); }} className="space-y-4">
            <div><Label htmlFor="full_name">Full name</Label><Input id="full_name" name="full_name" defaultValue={profile.full_name} required /></div>
            <div><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" type="tel" required /></div>
            <div><Label htmlFor="location">Location</Label><Input id="location" name="location" placeholder="City, State" required /></div>
            <div>
              <Label>Preferred project types</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {PROJECT_TYPES.map((t) => (
                  <label key={t} className="flex items-center gap-2 rounded-lg border border-pa-border px-3 py-1.5 text-sm">
                    <input type="checkbox" name="preferred_project_types" value={t} /> {t.replace(/_/g, " ")}
                  </label>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full">Complete setup</Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  if (role === "contractor") {
    return (
      <Card>
        <CardHeader><CardTitle>Company profile</CardTitle></CardHeader>
        <CardContent>
          <form action={async (fd) => { await completeContractorOnboarding(fd); }} className="space-y-4">
            <div><Label htmlFor="company_name">Company name</Label><Input id="company_name" name="company_name" required /></div>
            <div><Label htmlFor="description">Description</Label><Textarea id="description" name="description" /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="license_number">License #</Label><Input id="license_number" name="license_number" /></div>
              <div><Label htmlFor="license_state">License state</Label><Input id="license_state" name="license_state" /></div>
            </div>
            <div>
              <Label>Service areas (comma-separated)</Label>
              <Input name="service_areas" placeholder="Austin, Round Rock" onBlur={(e) => {
                const areas = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                areas.forEach((a) => {
                  const hidden = document.createElement("input");
                  hidden.type = "hidden"; hidden.name = "service_areas"; hidden.value = a;
                  e.target.form?.appendChild(hidden);
                });
              }} />
              <p className="mt-1 text-xs text-pa-muted">Enter areas separated by commas, then tab out</p>
            </div>
            <div>
              <Label>Project categories</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {PROJECT_TYPES.slice(0, 6).map((t) => (
                  <label key={t} className="flex items-center gap-2 rounded-lg border border-pa-border px-3 py-1.5 text-sm">
                    <input type="checkbox" name="project_categories" value={t} /> {t.replace(/_/g, " ")}
                  </label>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full">Complete setup</Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  if (role === "supplier") {
    return (
      <Card>
        <CardHeader><CardTitle>Supplier profile</CardTitle></CardHeader>
        <CardContent>
          <form action={async (fd) => { await completeSupplierOnboarding(fd); }} className="space-y-4">
            <div><Label htmlFor="company_name">Company name</Label><Input id="company_name" name="company_name" required /></div>
            <div>
              <Label>Material categories</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {["lumber", "concrete", "plumbing", "electrical", "flooring", "roofing", "hardware"].map((c) => (
                  <label key={c} className="flex items-center gap-2 rounded-lg border border-pa-border px-3 py-1.5 text-sm">
                    <input type="checkbox" name="material_categories" value={c} /> {c}
                  </label>
                ))}
              </div>
            </div>
            <div><Label htmlFor="delivery_areas">Delivery areas</Label><Input id="delivery_areas" name="delivery_areas" placeholder="Metro Austin" /></div>
            <div><Label htmlFor="payment_terms">Payment terms</Label><Input id="payment_terms" name="payment_terms" placeholder="Net 30" /></div>
            <div><Label htmlFor="catalog_description">Catalog description</Label><Textarea id="catalog_description" name="catalog_description" /></div>
            <Button type="submit" className="w-full">Complete setup</Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="py-8 text-center text-pa-text-sec">
        Architect onboarding uses homeowner-style setup for now.
        <form action={async (fd) => { await completeHomeownerOnboarding(fd); }} className="mt-4 space-y-4 text-left">
          <Input name="full_name" defaultValue={profile.full_name} required />
          <Input name="phone" type="tel" required />
          <Input name="location" required />
          <input type="hidden" name="preferred_project_types" value="whole_home_renovation" />
          <Button type="submit" className="w-full">Complete setup</Button>
        </form>
      </CardContent>
    </Card>
  );
}
