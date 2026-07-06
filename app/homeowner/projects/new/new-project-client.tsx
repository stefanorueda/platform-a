"use client";

import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createProjectDraft, updateProjectStep, publishProject } from "@/server/actions/projects";
import { ProjectScopeAi } from "@/components/forms/project-scope-ai";
import { PROJECT_TYPES, PROPERTY_TYPES } from "@/types/domain";

const STEPS = [
  "Basic info",
  "Location",
  "Category",
  "Budget & timeline",
  "Scope details",
  "Photos & docs",
  "Bidding preferences",
  "Review & publish",
];

export default function NewProjectPage() {
  const searchParams = useSearchParams();
  const step = Number(searchParams.get("step") ?? "1");
  const projectId = searchParams.get("id");

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Post a project</h1>
        <p className="text-pa-text-sec">Step {step} of {STEPS.length}: {STEPS[step - 1]}</p>
        <div className="mt-4 flex gap-1">
          {STEPS.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${i < step ? "bg-pa-accent" : "bg-pa-surface-2"}`} />
          ))}
        </div>
      </div>

      {step === 1 && (
        <Card>
          <CardHeader><CardTitle>Basic information</CardTitle></CardHeader>
          <CardContent>
            <form action={async (fd) => { await createProjectDraft(fd); }} className="space-y-4">
              <div><Label htmlFor="title">Project title</Label><Input id="title" name="title" placeholder="Kitchen remodel" required /></div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" rows={5} placeholder="Describe what you want to build or renovate..." required />
              </div>
              <div>
                <Label htmlFor="project_type">Project type</Label>
                <select id="project_type" name="project_type" className="flex h-10 w-full rounded-xl border border-pa-border bg-pa-card px-3 text-sm" required>
                  <option value="">Select type</option>
                  {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
                </select>
              </div>
              <ProjectScopeAi />
              <Button type="submit" className="w-full">Continue</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {step >= 2 && projectId && (
        <Card>
          <CardHeader><CardTitle>{STEPS[step - 1]}</CardTitle></CardHeader>
          <CardContent>
            <form action={async (fd) => {
              if (step === 8) {
                await publishProject(projectId);
              } else {
                await updateProjectStep(projectId, step, fd);
                window.location.href = `/homeowner/projects/new?step=${step + 1}&id=${projectId}`;
              }
            }} className="space-y-4">
              {step === 2 && (
                <>
                  <div><Label>Property type</Label>
                    <select name="property_type" className="flex h-10 w-full rounded-xl border border-pa-border px-3 text-sm" required>
                      {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
                    </select>
                  </div>
                  <div><Label>Address</Label><Input name="address_line1" /></div>
                  <div className="grid grid-cols-3 gap-3">
                    <div><Label>City</Label><Input name="city" required /></div>
                    <div><Label>State</Label><Input name="state" required /></div>
                    <div><Label>ZIP</Label><Input name="postal_code" required /></div>
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div><Label>Budget min</Label><Input name="budget_min" type="number" /></div>
                    <div><Label>Budget max</Label><Input name="budget_max" type="number" /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><Label>Target start</Label><Input name="target_start_date" type="date" /></div>
                    <div><Label>Target completion</Label><Input name="target_completion_date" type="date" /></div>
                  </div>
                </>
              )}
              {step === 5 && (
                <>
                  <div><Label>Rooms / areas</Label><Input name="rooms" placeholder="Kitchen, pantry" /></div>
                  <div><Label>Materials preferences</Label><Textarea name="materials" /></div>
                  <div><Label>Special requirements</Label><Textarea name="special_requirements" /></div>
                </>
              )}
              {step === 7 && (
                <>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="requires_site_visit" /> Requires site visit</label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="wants_progress_tracking" /> I want progress tracking in SiteProof</label>
                  <div><Label>Bidding deadline</Label><Input name="bidding_deadline" type="datetime-local" /></div>
                  <div><Label>Visibility</Label>
                    <select name="visibility" className="flex h-10 w-full rounded-xl border border-pa-border px-3 text-sm">
                      <option value="public">Public</option>
                      <option value="invite_only">Invite only</option>
                    </select>
                  </div>
                </>
              )}
              {step === 8 && (
                <p className="text-pa-text-sec">Review your project details and publish to start receiving bids from contractors.</p>
              )}
              <Button type="submit" className="w-full">{step === 8 ? "Publish project" : "Continue"}</Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
