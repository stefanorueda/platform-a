"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PROJECT_TYPES } from "@/types/domain";

export function MarketplaceSearch() {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q = new URLSearchParams();
    const city = fd.get("city") as string;
    const projectType = fd.get("project_type") as string;
    if (city) q.set("city", city);
    if (projectType) q.set("project_type", projectType);
    router.push(`/projects${q.toString() ? `?${q.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-pa-border bg-pa-card p-4 shadow-pa-lg sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pa-muted" />
        <Input
          name="city"
          placeholder="What are you building? Search by city..."
          className="pl-9"
        />
      </div>
      <select
        name="project_type"
        className="h-10 rounded-xl border border-pa-border bg-pa-bg px-3 text-sm sm:max-w-[200px]"
        defaultValue=""
      >
        <option value="">All project types</option>
        {PROJECT_TYPES.map((t) => (
          <option key={t} value={t}>
            {t.replace(/_/g, " ")}
          </option>
        ))}
      </select>
      <Button type="submit" className="shrink-0">
        Browse projects
      </Button>
    </form>
  );
}
