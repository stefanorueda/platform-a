"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/demo/config";
import * as demoRepo from "@/lib/demo/repository";
import { demoBids, demoQuotes } from "@/lib/demo/fixtures";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAuditLog } from "@/server/services/audit";
import { runAiAssistant } from "@/lib/ai/provider";
import { getAiConfig } from "@/lib/env/server";

export async function runProjectScopeAi(description: string, projectType?: string) {
  return runAiAssistant({
    promptType: "project_scope_helper",
    contextType: "project",
    input: { description, project_type: projectType },
  });
}

export async function runBidComparisonAi(projectId: string) {
  if (isDemoMode()) {
    const bids = demoBids.filter((b) => b.project_id === projectId);
    return runAiAssistant({
      promptType: "bid_comparison",
      contextType: "project",
      contextId: projectId,
      input: { bids },
    });
  }
  const supabase = await createServerSupabaseClient();
  const { data: bids } = await supabase
    .from("contractor_bids")
    .select("id, total_price, timeline_days, scope_inclusions, scope_exclusions, warranty, payment_terms, status")
    .eq("project_id", projectId)
    .in("status", ["submitted", "viewed", "shortlisted"]);

  return runAiAssistant({
    promptType: "bid_comparison",
    contextType: "project",
    contextId: projectId,
    input: { bids },
  });
}

export async function runQuoteComparisonAi(rfqId: string) {
  if (isDemoMode()) {
    const quotes = demoQuotes.filter((q) => q.rfq_id === rfqId);
    return runAiAssistant({
      promptType: "quote_comparison",
      contextType: "rfq",
      contextId: rfqId,
      input: { quotes },
    });
  }
  const supabase = await createServerSupabaseClient();
  const { data: quotes } = await supabase
    .from("supplier_quotes")
    .select("id, total_amount, delivery_fee, payment_terms, supplier_quote_line_items(*)")
    .eq("rfq_id", rfqId)
    .eq("status", "submitted");

  return runAiAssistant({
    promptType: "quote_comparison",
    contextType: "rfq",
    contextId: rfqId,
    input: { quotes },
  });
}

export async function getAiConfigured() {
  return getAiConfig().isConfigured;
}

export async function createSiteProofHandoff(awardedProjectId: string) {
  if (isDemoMode()) {
    return { status: "ready", errorMessage: null, handoff: { id: "demo-handoff" } };
  }
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: awarded } = await supabase
    .from("awarded_projects")
    .select(`
      *,
      projects(*),
      contractor_bids(*, bid_milestones(*)),
      profiles:homeowner_id(full_name, email, phone),
      contractor:contractor_id(full_name, email)
    `)
    .eq("id", awardedProjectId)
    .single();

  if (!awarded) return { error: "Awarded project not found" };

  const { data: rfqs } = await supabase
    .from("rfqs")
    .select("*, rfq_line_items(*), supplier_quotes(*)")
    .eq("awarded_project_id", awardedProjectId);

  const { data: pos } = await supabase
    .from("purchase_orders")
    .select("*, deliveries(*)")
    .eq("project_id", awarded.project_id);

  const { data: lead } = await supabase
    .from("siteproof_leads")
    .select("id")
    .eq("project_id", awarded.project_id)
    .maybeSingle();

  const handoffPackage = {
    project: awarded.projects,
    homeowner: awarded.profiles,
    contractor: awarded.contractor,
    accepted_bid: awarded.contractor_bids,
    milestones: awarded.contractor_bids?.bid_milestones ?? [],
    rfqs: rfqs ?? [],
    purchase_orders: pos ?? [],
    delivery_risks: (pos ?? []).flatMap((po) =>
      (po.deliveries ?? []).filter((d: { status: string }) => ["delayed", "disputed"].includes(d.status))
    ),
    summary: `Residential project "${awarded.projects?.title}" ready for SiteProof operations handoff.`,
    generated_at: new Date().toISOString(),
  };

  const siteProofApiUrl = process.env.SITEPROOF_API_URL;
  let status = "ready";
  let externalProjectId: string | null = null;
  let errorMessage: string | null = null;

  if (siteProofApiUrl) {
    try {
      const res = await fetch(`${siteProofApiUrl}/projects/import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(handoffPackage),
      });
      if (res.ok) {
        const body = await res.json();
        status = "submitted";
        externalProjectId = body.project_id ?? null;
      } else {
        status = "failed";
        errorMessage = `SiteProof API returned ${res.status}`;
      }
    } catch (err) {
      status = "failed";
      errorMessage = err instanceof Error ? err.message : "API unavailable";
    }
  }

  const { data: handoff } = await supabase.from("siteproof_handoffs").insert({
    project_id: awarded.project_id,
    awarded_project_id: awardedProjectId,
    lead_id: lead?.id,
    package: handoffPackage,
    status,
    external_project_id: externalProjectId,
    error_message: errorMessage,
    created_by: user.id,
  }).select().single();

  await createAuditLog({
    actorId: user.id,
    action: "siteproof_handoff_created",
    entityType: "siteproof_handoff",
    entityId: handoff?.id,
  });

  revalidatePath("/contractor/siteproof");
  return { handoff, status, errorMessage };
}

export async function updateDeliveryStatus(
  deliveryId: string,
  status: string,
  notes?: string
) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase.from("deliveries").update({
    status,
    notes,
    actual_delivery_date: status === "delivered" ? new Date().toISOString().split("T")[0] : undefined,
  }).eq("id", deliveryId);

  await createAuditLog({
    actorId: user.id,
    action: "delivery_updated",
    entityType: "delivery",
    entityId: deliveryId,
    metadata: { status },
  });

  revalidatePath("/contractor/deliveries");
  revalidatePath("/supplier/deliveries");
  return { success: true };
}

export async function uploadInvoice(poId: string, formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const amount = Number(formData.get("amount"));
  const invoiceNumber = formData.get("invoice_number") as string;
  const dueDate = formData.get("due_date") as string;

  const { data: po } = await supabase
    .from("purchase_orders")
    .select("project_id, contractor_id, supplier_id")
    .eq("id", poId)
    .single();

  if (!po) return { error: "PO not found" };

  const { data: invoice } = await supabase.from("invoices").insert({
    purchase_order_id: poId,
    project_id: po.project_id,
    supplier_id: user.id,
    contractor_id: po.contractor_id,
    invoice_number: invoiceNumber,
    amount,
    due_date: dueDate,
    status: "uploaded",
    created_by: user.id,
  }).select().single();

  await createAuditLog({
    actorId: user.id,
    action: "invoice_uploaded",
    entityType: "invoice",
    entityId: invoice?.id,
  });

  revalidatePath("/supplier/invoices");
  return { success: true };
}

export async function getAdminAnalytics(): Promise<{
  profiles: number;
  projects: number;
  contractor_bids: number;
  awarded_projects: number;
  rfqs: number;
  supplier_quotes: number;
  purchase_orders: number;
  siteproof_leads: number;
  byRole: Record<string, number>;
  siteproof_conversions: number;
  estimated_marketplace_value: number;
}> {
  if (isDemoMode()) return demoRepo.demoGetAdminAnalytics();

  const supabase = await createServerSupabaseClient();

  const tables = [
    "profiles", "projects", "contractor_bids", "awarded_projects",
    "rfqs", "supplier_quotes", "purchase_orders", "siteproof_leads",
  ] as const;

  const counts = {} as Record<(typeof tables)[number], number>;
  for (const table of tables) {
    const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
    counts[table] = count ?? 0;
  }

  const { data: roleCounts } = await supabase.from("profiles").select("role");
  const byRole: Record<string, number> = {};
  for (const p of roleCounts ?? []) {
    if (p.role) byRole[p.role] = (byRole[p.role] ?? 0) + 1;
  }

  const { data: leads } = await supabase
    .from("siteproof_leads")
    .select("conversion_status, project_value");

  const converted = leads?.filter((l) => l.conversion_status === "converted").length ?? 0;
  const totalValue = leads?.reduce((sum, l) => sum + (l.project_value ?? 0), 0) ?? 0;

  return {
    ...counts,
    byRole,
    siteproof_conversions: converted,
    estimated_marketplace_value: totalValue,
  };
}