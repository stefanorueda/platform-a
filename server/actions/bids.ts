"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/demo/config";
import { DEMO_IDS } from "@/lib/demo/fixtures";
import * as demoRepo from "@/lib/demo/repository";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAuditLog, createNotification, calculateLeadScore } from "@/server/services/audit";
import { bidSchema } from "@/lib/validations/schemas";

export async function createOrUpdateBid(projectId: string, formData: FormData, submit = false) {
  if (isDemoMode()) {
    redirect(submit ? `/contractor/bids/${DEMO_IDS.bid1}` : `/contractor/bids/new?project=${projectId}`);
  }
  const parsed = bidSchema.safeParse({
    total_price: formData.get("total_price"),
    labor_price: formData.get("labor_price"),
    material_estimate: formData.get("material_estimate"),
    timeline_days: formData.get("timeline_days"),
    start_availability: formData.get("start_availability") || undefined,
    payment_terms: formData.get("payment_terms"),
    warranty: formData.get("warranty") || undefined,
    scope_inclusions: formData.get("scope_inclusions"),
    scope_exclusions: formData.get("scope_exclusions") || undefined,
    assumptions: formData.get("assumptions") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const bidData = {
    ...parsed.data,
    project_id: projectId,
    contractor_id: user.id,
    created_by: user.id,
    status: submit ? "submitted" : "draft",
    submitted_at: submit ? new Date().toISOString() : null,
  };

  const { data: existing } = await supabase
    .from("contractor_bids")
    .select("id, revision_number")
    .eq("project_id", projectId)
    .eq("contractor_id", user.id)
    .maybeSingle();

  let bidId: string;

  if (existing) {
    const { data, error } = await supabase
      .from("contractor_bids")
      .update({
        ...bidData,
        revision_number: submit ? existing.revision_number + 1 : existing.revision_number,
        status: submit ? "revised" : bidData.status,
      })
      .eq("id", existing.id)
      .select()
      .single();
    if (error) return { error: error.message };
    bidId = data.id;

    if (submit) {
      await supabase.from("bid_revisions").insert({
        bid_id: bidId,
        revision_number: data.revision_number,
        snapshot: parsed.data,
        change_summary: "Bid revised and resubmitted",
        created_by: user.id,
      });
      await createAuditLog({
        actorId: user.id,
        action: "bid_revised",
        entityType: "bid",
        entityId: bidId,
      });
    }
  } else {
    const { data, error } = await supabase
      .from("contractor_bids")
      .insert(bidData)
      .select()
      .single();
    if (error) return { error: error.message };
    bidId = data.id;
  }

  if (submit) {
    const { data: project } = await supabase
      .from("projects")
      .select("homeowner_id, title")
      .eq("id", projectId)
      .single();

    await createAuditLog({
      actorId: user.id,
      action: "bid_submitted",
      entityType: "bid",
      entityId: bidId,
    });

    if (project) {
      await createNotification({
        userId: project.homeowner_id,
        type: "new_bid",
        title: "New bid received",
        body: `A contractor submitted a bid on "${project.title}"`,
        link: `/homeowner/projects/${projectId}/bids`,
        contextType: "bid",
        contextId: bidId,
      });
    }

    await supabase.from("projects").update({ status: "bidding" }).eq("id", projectId);
  }

  revalidatePath(`/contractor/bids`);
  redirect(submit ? `/contractor/bids/${bidId}` : `/contractor/bids/new?project=${projectId}`);
}

export async function withdrawBid(bidId: string) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase
    .from("contractor_bids")
    .update({ status: "withdrawn" })
    .eq("id", bidId)
    .eq("contractor_id", user.id);

  revalidatePath("/contractor/bids");
  return { success: true };
}

export async function awardBid(projectId: string, bidId: string) {
  if (isDemoMode()) {
    redirect(`/homeowner/projects/${projectId}/award?success=1`);
  }
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: bid } = await supabase
    .from("contractor_bids")
    .select("*, bid_milestones(*)")
    .eq("id", bidId)
    .single();

  if (!bid) return { error: "Bid not found" };

  await supabase.from("contractor_bids").update({ status: "accepted" }).eq("id", bidId);

  await supabase
    .from("contractor_bids")
    .update({ status: "rejected" })
    .eq("project_id", projectId)
    .neq("id", bidId)
    .in("status", ["submitted", "viewed", "shortlisted"]);

  await supabase.from("projects").update({ status: "awarded" }).eq("id", projectId);

  const { data: awarded } = await supabase.from("awarded_projects").insert({
    project_id: projectId,
    bid_id: bidId,
    contractor_id: bid.contractor_id,
    homeowner_id: user.id,
    contract_value: bid.total_price,
    created_by: user.id,
  }).select().single();

  const { data: project } = await supabase.from("projects").select("*").eq("id", projectId).single();

  const { count: contractorAwards } = await supabase
    .from("awarded_projects")
    .select("*", { count: "exact", head: true })
    .eq("contractor_id", bid.contractor_id);

  const leadScore = calculateLeadScore({
    projectValue: bid.total_price ?? 0,
    milestoneCount: bid.bid_milestones?.length ?? 0,
    contractorAwardCount: contractorAwards ?? 0,
    rfqCount: 0,
    wantsProgressTracking: project?.wants_progress_tracking ?? false,
    timelineDays: bid.timeline_days,
  });

  await supabase.from("siteproof_leads").insert({
    project_id: projectId,
    homeowner_id: user.id,
    contractor_id: bid.contractor_id,
    project_value: bid.total_price,
    project_category: project?.project_type,
    location: project?.location,
    lead_score: leadScore,
    conversion_status: "new",
  });

  await createAuditLog({
    actorId: user.id,
    action: "bid_accepted",
    entityType: "bid",
    entityId: bidId,
    metadata: { project_id: projectId },
  });

  await createAuditLog({
    actorId: user.id,
    action: "siteproof_lead_created",
    entityType: "project",
    entityId: projectId,
  });

  await createNotification({
    userId: bid.contractor_id,
    type: "bid_accepted",
    title: "Congratulations! You won the bid",
    body: `Your bid was accepted for "${project?.title}"`,
    link: `/contractor/awarded/${awarded?.id}`,
    contextType: "project",
    contextId: projectId,
  });

  revalidatePath(`/homeowner/projects/${projectId}`);
  redirect(`/homeowner/projects/${projectId}/award?success=1`);
}

export async function getContractorBids() {
  if (isDemoMode()) return demoRepo.demoGetContractorBids();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("contractor_bids")
    .select("*, projects(title, city, status)")
    .eq("contractor_id", user.id)
    .order("updated_at", { ascending: false });
  return data ?? [];
}
