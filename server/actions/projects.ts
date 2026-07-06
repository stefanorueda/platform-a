"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/demo/config";
import * as demoRepo from "@/lib/demo/repository";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAuditLog, createNotification } from "@/server/services/audit";
import { projectBasicSchema, projectLocationSchema, projectBudgetSchema, projectPublishSchema } from "@/lib/validations/schemas";

export async function createProjectDraft(formData: FormData) {
  const basic = projectBasicSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    project_type: formData.get("project_type"),
  });
  if (!basic.success) return { error: basic.error.flatten().fieldErrors };

  if (isDemoMode()) {
    redirect(`/homeowner/projects/new?step=2&id=${demoRepo.demoGetProjectIdForWizard()}`);
  }

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase.from("projects").insert({
    homeowner_id: user.id,
    created_by: user.id,
    title: basic.data.title,
    description: basic.data.description,
    project_type: basic.data.project_type,
    status: "draft",
  }).select().single();

  if (error) return { error: error.message };
  redirect(`/homeowner/projects/new?step=2&id=${data.id}`);
}

export async function updateProjectStep(projectId: string, step: number, formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let updates: Record<string, unknown> = {};

  if (step === 2) {
    const parsed = projectLocationSchema.safeParse({
      property_type: formData.get("property_type"),
      address_line1: formData.get("address_line1"),
      city: formData.get("city"),
      state: formData.get("state"),
      postal_code: formData.get("postal_code"),
      location: formData.get("location"),
    });
    if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };
    updates = { ...parsed.data, location: `${parsed.data.city}, ${parsed.data.state}` };
  } else if (step === 3) {
    updates = { service_category_id: formData.get("service_category_id") || null };
  } else if (step === 4) {
    const parsed = projectBudgetSchema.safeParse({
      budget_min: formData.get("budget_min"),
      budget_max: formData.get("budget_max"),
      target_start_date: formData.get("target_start_date"),
      target_completion_date: formData.get("target_completion_date"),
    });
    if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };
    updates = parsed.data;
  } else if (step === 5) {
    updates = {
      scope_details: {
        rooms: formData.get("rooms"),
        materials: formData.get("materials"),
        special_requirements: formData.get("special_requirements"),
      },
    };
  } else if (step === 7) {
    const parsed = projectPublishSchema.safeParse({
      requires_site_visit: formData.get("requires_site_visit") === "on",
      bidding_deadline: formData.get("bidding_deadline") || undefined,
      visibility: formData.get("visibility") || "public",
      wants_progress_tracking: formData.get("wants_progress_tracking") === "on",
    });
    if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };
    updates = parsed.data;
  }

  const { error } = await supabase
    .from("projects")
    .update(updates)
    .eq("id", projectId)
    .eq("homeowner_id", user.id);

  if (error) return { error: error.message };
  revalidatePath(`/homeowner/projects/new`);
  return { success: true, nextStep: step + 1 };
}

export async function publishProject(projectId: string) {
  if (isDemoMode()) {
    redirect(`/homeowner/projects/${projectId}`);
  }
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: project, error } = await supabase
    .from("projects")
    .update({ status: "published" })
    .eq("id", projectId)
    .eq("homeowner_id", user.id)
    .select()
    .single();

  if (error) return { error: error.message };

  await createAuditLog({
    actorId: user.id,
    action: "project_published",
    entityType: "project",
    entityId: projectId,
  });

  revalidatePath("/homeowner/projects");
  redirect(`/homeowner/projects/${projectId}`);
}

export async function getHomeownerProjects() {
  if (isDemoMode()) return demoRepo.demoGetHomeownerProjects();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("homeowner_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getPublishedProjects(filters?: {
  city?: string;
  project_type?: string;
  budget_min?: number;
  requires_site_visit?: boolean;
}) {
  if (isDemoMode()) return demoRepo.demoGetPublishedProjects(filters);
  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from("projects")
    .select("*")
    .in("status", ["published", "bidding"])
    .order("created_at", { ascending: false });

  if (filters?.city) query = query.ilike("city", `%${filters.city}%`);
  if (filters?.project_type) query = query.eq("project_type", filters.project_type);
  if (filters?.budget_min) query = query.gte("budget_max", filters.budget_min);
  if (filters?.requires_site_visit !== undefined) {
    query = query.eq("requires_site_visit", filters.requires_site_visit);
  }

  const { data } = await query;
  return data ?? [];
}

export async function getProjectById(id: string) {
  if (isDemoMode()) return demoRepo.demoGetProjectById(id);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("projects").select("*").eq("id", id).single();
  return data;
}

export async function getProjectBids(projectId: string) {
  if (isDemoMode()) return demoRepo.demoGetProjectBids(projectId);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("contractor_bids")
    .select("*, profiles:contractor_id(full_name, avatar_url), contractor_profiles:contractor_id(verification_status, average_rating, review_count)")
    .eq("project_id", projectId)
    .in("status", ["submitted", "viewed", "shortlisted", "accepted", "rejected"])
    .order("total_price", { ascending: true });
  return data ?? [];
}

export async function getHomeownerConversations() {
  if (isDemoMode()) return demoRepo.demoGetHomeownerConversations();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("conversations")
    .select("*")
    .eq("homeowner_id", user.id)
    .order("last_message_at", { ascending: false });
  return data ?? [];
}

export type { MarketplaceStats, MarketplaceActivity, ProjectWithStats } from "@/lib/demo/repository";

export async function getPublishedProjectsWithStats(filters?: {
  city?: string;
  project_type?: string;
  budget_min?: number;
  requires_site_visit?: boolean;
}) {
  if (isDemoMode()) return demoRepo.demoGetPublishedProjectsWithStats(filters);

  const projects = await getPublishedProjects(filters);
  const supabase = await createServerSupabaseClient();

  const enriched = await Promise.all(
    projects.map(async (project) => {
      const { data: bids } = await supabase
        .from("contractor_bids")
        .select("total_price")
        .eq("project_id", project.id)
        .not("status", "in", '("draft","withdrawn","expired")');

      const prices = (bids ?? [])
        .map((b) => b.total_price)
        .filter((p): p is number => p != null);

      return {
        ...project,
        bid_count: bids?.length ?? 0,
        lowest_bid: prices.length ? Math.min(...prices) : null,
      };
    })
  );

  return enriched;
}

export async function getMarketplaceStats() {
  if (isDemoMode()) return demoRepo.demoGetMarketplaceStats();

  const supabase = await createServerSupabaseClient();
  const [
    { count: openProjects },
    { count: verifiedContractors },
    { count: totalBids },
    { data: bidRows },
    { count: awardedProjects },
  ] = await Promise.all([
    supabase
      .from("projects")
      .select("*", { count: "exact", head: true })
      .in("status", ["published", "bidding", "shortlisted"]),
    supabase
      .from("contractor_profiles")
      .select("*", { count: "exact", head: true })
      .eq("verification_status", "verified"),
    supabase
      .from("contractor_bids")
      .select("*", { count: "exact", head: true })
      .not("status", "in", '("draft","withdrawn","expired")'),
    supabase
      .from("contractor_bids")
      .select("total_price")
      .not("status", "in", '("draft","withdrawn","expired")'),
    supabase
      .from("awarded_projects")
      .select("*", { count: "exact", head: true }),
  ]);

  const bidVolume = (bidRows ?? []).reduce(
    (sum, b) => sum + (b.total_price ?? 0),
    0
  );

  return {
    open_projects: openProjects ?? 0,
    verified_contractors: verifiedContractors ?? 0,
    total_bids: totalBids ?? 0,
    bid_volume: bidVolume,
    awarded_projects: awardedProjects ?? 0,
  };
}

export async function getMarketplaceActivity(limit = 8) {
  if (isDemoMode()) return demoRepo.demoGetMarketplaceActivity(limit);
  return [];
}

export async function getFeaturedReviews(limit = 3) {
  if (isDemoMode()) return demoRepo.demoGetFeaturedReviews(limit);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("reviews")
    .select("*")
    .eq("status", "published")
    .eq("review_type", "contractor")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}
