"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PROJECT_TYPES } from "@/types/domain";

export function ProjectFilters({ basePath = "/contractor/projects" }: { basePath?: string }) {
  const router = useRouter();
  const params = useSearchParams();

  function apply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q = new URLSearchParams();
    if (fd.get("city")) q.set("city", fd.get("city") as string);
    if (fd.get("project_type")) q.set("project_type", fd.get("project_type") as string);
    if (fd.get("budget_min")) q.set("budget_min", fd.get("budget_min") as string);
    router.push(`${basePath}?${q.toString()}`);
  }

  return (
    <form onSubmit={apply} className="flex flex-wrap gap-3 rounded-2xl border border-pa-border bg-pa-card p-4">
      <Input name="city" placeholder="City" defaultValue={params.get("city") ?? ""} className="max-w-[160px]" />
      <select name="project_type" defaultValue={params.get("project_type") ?? ""} className="h-10 rounded-xl border border-pa-border px-3 text-sm">
        <option value="">All types</option>
        {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
      </select>
      <Input name="budget_min" type="number" placeholder="Min budget" defaultValue={params.get("budget_min") ?? ""} className="max-w-[140px]" />
      <Button type="submit" size="sm">Filter</Button>
    </form>
  );
}
