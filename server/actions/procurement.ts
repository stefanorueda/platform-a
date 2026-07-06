"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/demo/config";
import { DEMO_IDS } from "@/lib/demo/fixtures";
import * as demoRepo from "@/lib/demo/repository";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAuditLog, createNotification } from "@/server/services/audit";
import { rfqSchema, quoteSchema } from "@/lib/validations/schemas";
import { generatePoNumber } from "@/lib/utils";

export async function createRfq(awardedProjectId: string, formData: FormData) {
  if (isDemoMode()) {
    redirect(`/contractor/rfqs/${DEMO_IDS.rfq1}`);
  }
  const parsed = rfqSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    required_delivery_date: formData.get("required_delivery_date") || undefined,
    delivery_location: formData.get("delivery_location"),
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: awarded } = await supabase
    .from("awarded_projects")
    .select("project_id")
    .eq("id", awardedProjectId)
    .eq("contractor_id", user.id)
    .single();

  if (!awarded) return { error: "Awarded project not found" };

  const { data: rfq, error } = await supabase.from("rfqs").insert({
    ...parsed.data,
    project_id: awarded.project_id,
    awarded_project_id: awardedProjectId,
    contractor_id: user.id,
    created_by: user.id,
    status: "draft",
  }).select().single();

  if (error) return { error: error.message };

  const lineItems = [];
  let i = 0;
  while (formData.get(`item_name_${i}`)) {
    lineItems.push({
      rfq_id: rfq.id,
      item_name: formData.get(`item_name_${i}`) as string,
      category: formData.get(`category_${i}`) as string,
      specification: formData.get(`specification_${i}`) as string,
      unit: formData.get(`unit_${i}`) as string,
      quantity: Number(formData.get(`quantity_${i}`)) || 1,
      sort_order: i,
    });
    i++;
  }

  if (lineItems.length) {
    await supabase.from("rfq_line_items").insert(lineItems);
  }

  revalidatePath("/contractor/rfqs");
  redirect(`/contractor/rfqs/${rfq.id}`);
}

export async function sendRfq(rfqId: string, supplierIds: string[]) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const invites = supplierIds.map((supplierId) => ({
    rfq_id: rfqId,
    supplier_id: supplierId,
    status: "invited",
  }));

  await supabase.from("invited_suppliers").insert(invites);
  await supabase.from("rfqs").update({ status: "sent" }).eq("id", rfqId);

  for (const supplierId of supplierIds) {
    await createNotification({
      userId: supplierId,
      type: "new_rfq",
      title: "New RFQ invitation",
      body: "You've been invited to quote on a material request",
      link: `/supplier/rfqs/${rfqId}`,
      contextType: "rfq",
      contextId: rfqId,
    });
  }

  await createAuditLog({
    actorId: user.id,
    action: "rfq_sent",
    entityType: "rfq",
    entityId: rfqId,
  });

  revalidatePath(`/contractor/rfqs/${rfqId}`);
  return { success: true };
}

export async function submitQuote(rfqId: string, formData: FormData) {
  if (isDemoMode()) {
    redirect(`/supplier/quotes/${DEMO_IDS.quote1}`);
  }
  const parsed = quoteSchema.safeParse({
    valid_until: formData.get("valid_until") || undefined,
    delivery_fee: formData.get("delivery_fee"),
    payment_terms: formData.get("payment_terms") || undefined,
    notes: formData.get("notes") || undefined,
    tax: formData.get("tax"),
    discount: formData.get("discount"),
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let subtotal = 0;
  const lineItems = [];
  let i = 0;
  while (formData.get(`item_name_${i}`)) {
    const qty = Number(formData.get(`quantity_${i}`)) || 1;
    const unitPrice = Number(formData.get(`unit_price_${i}`)) || 0;
    const total = qty * unitPrice;
    subtotal += total;
    lineItems.push({
      rfq_line_item_id: formData.get(`rfq_line_item_id_${i}`) || null,
      item_name: formData.get(`item_name_${i}`) as string,
      brand: formData.get(`brand_${i}`) as string,
      unit: formData.get(`unit_${i}`) as string,
      quantity: qty,
      unit_price: unitPrice,
      total_price: total,
      delivery_date: formData.get(`delivery_date_${i}`) || null,
      sort_order: i,
    });
    i++;
  }

  const totalAmount = subtotal + (parsed.data.delivery_fee ?? 0) + (parsed.data.tax ?? 0) - (parsed.data.discount ?? 0);

  const { data: quote, error } = await supabase.from("supplier_quotes").insert({
    rfq_id: rfqId,
    supplier_id: user.id,
    ...parsed.data,
    total_amount: totalAmount,
    status: "submitted",
    submitted_at: new Date().toISOString(),
    created_by: user.id,
  }).select().single();

  if (error) return { error: error.message };

  if (lineItems.length) {
    await supabase.from("supplier_quote_line_items").insert(
      lineItems.map((li) => ({ ...li, quote_id: quote.id }))
    );
  }

  const { data: rfq } = await supabase.from("rfqs").select("contractor_id, title").eq("id", rfqId).single();

  await supabase.from("rfqs").update({ status: "quoting" }).eq("id", rfqId);
  await supabase.from("invited_suppliers").update({ status: "quoted" }).eq("rfq_id", rfqId).eq("supplier_id", user.id);

  if (rfq) {
    await createNotification({
      userId: rfq.contractor_id,
      type: "supplier_quote_received",
      title: "New supplier quote",
      body: `Quote received for RFQ "${rfq.title}"`,
      link: `/contractor/rfqs/${rfqId}`,
      contextType: "rfq",
      contextId: rfqId,
    });
  }

  await createAuditLog({
    actorId: user.id,
    action: "quote_submitted",
    entityType: "quote",
    entityId: quote.id,
  });

  revalidatePath("/supplier/quotes");
  redirect(`/supplier/quotes/${quote.id}`);
}

export async function acceptQuoteAndCreatePo(quoteId: string) {
  if (isDemoMode()) {
    redirect(`/contractor/purchase-orders/${DEMO_IDS.po1}`);
  }
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: quote } = await supabase
    .from("supplier_quotes")
    .select("*, supplier_quote_line_items(*), rfqs(project_id, title)")
    .eq("id", quoteId)
    .single();

  if (!quote) return { error: "Quote not found" };

  await supabase.from("supplier_quotes").update({ status: "accepted" }).eq("id", quoteId);

  const poNumber = generatePoNumber();
  const { data: po, error } = await supabase.from("purchase_orders").insert({
    po_number: poNumber,
    rfq_id: quote.rfq_id,
    quote_id: quoteId,
    project_id: quote.rfqs.project_id,
    contractor_id: user.id,
    supplier_id: quote.supplier_id,
    payment_terms: quote.payment_terms,
    subtotal: quote.total_amount,
    delivery_fee: quote.delivery_fee,
    tax: quote.tax,
    total_amount: quote.total_amount,
    status: "sent",
    created_by: user.id,
  }).select().single();

  if (error) return { error: error.message };

  const poLines = (quote.supplier_quote_line_items ?? []).map(
    (li: { item_name: string; brand: string; unit: string; quantity: number; unit_price: number; total_price: number; id: string }, idx: number) => ({
      purchase_order_id: po.id,
      quote_line_item_id: li.id,
      item_name: li.item_name,
      brand: li.brand,
      unit: li.unit,
      quantity: li.quantity,
      unit_price: li.unit_price,
      total_price: li.total_price,
      sort_order: idx,
    })
  );

  if (poLines.length) {
    await supabase.from("purchase_order_line_items").insert(poLines);
  }

  await supabase.from("deliveries").insert({
    purchase_order_id: po.id,
    project_id: quote.rfqs.project_id,
    status: "pending",
    created_by: user.id,
  });

  await createNotification({
    userId: quote.supplier_id,
    type: "po_sent",
    title: "Purchase order received",
    body: `PO ${poNumber} has been sent to you`,
    link: `/supplier/purchase-orders`,
    contextType: "purchase_order",
    contextId: po.id,
  });

  await createAuditLog({
    actorId: user.id,
    action: "po_created",
    entityType: "purchase_order",
    entityId: po.id,
  });

  revalidatePath("/contractor/purchase-orders");
  redirect(`/contractor/purchase-orders?po=${po.id}`);
}

export async function getAwardedProjects() {
  if (isDemoMode()) return demoRepo.demoGetAwardedProjects();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("awarded_projects")
    .select("*, projects(title, city, state)")
    .eq("contractor_id", user.id)
    .order("awarded_at", { ascending: false });
  return data ?? [];
}

export async function getAwardedProjectById(id: string) {
  if (isDemoMode()) return demoRepo.demoGetAwardedById(id);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("awarded_projects")
    .select(`*, projects(*), contractor_bids(*, bid_milestones(*)), homeowner:homeowner_id(full_name, email, phone), contractor:contractor_id(full_name, email)`)
    .eq("id", id)
    .single();
  return data;
}

export async function getRfqById(id: string) {
  if (isDemoMode()) return demoRepo.demoGetRfqById(id);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("rfqs")
    .select("*, rfq_line_items(*), supplier_quotes(*, supplier_quote_line_items(*), profiles:supplier_id(full_name))")
    .eq("id", id)
    .single();
  return data;
}

export async function getPurchaseOrders() {
  if (isDemoMode()) return demoRepo.demoGetPurchaseOrders();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("purchase_orders")
    .select("*")
    .eq("contractor_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getPurchaseOrderById(id: string) {
  if (isDemoMode()) return demoRepo.demoGetPurchaseOrderById(id);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("purchase_orders")
    .select("*, purchase_order_line_items(*), supplier:supplier_id(full_name), projects(title)")
    .eq("id", id)
    .single();
  return data;
}

export async function getSiteProofLeads() {
  if (isDemoMode()) return demoRepo.demoGetSiteProofLeads();
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("siteproof_leads")
    .select("*, projects(title), homeowner:homeowner_id(full_name), contractor:contractor_id(full_name)")
    .order("lead_score", { ascending: false });
  return data ?? [];
}

export async function getBidById(bidId: string) {
  if (isDemoMode()) {
    return demoRepo.demoGetBidById(bidId);
  }
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("contractor_bids")
    .select("*, bid_milestones(*), profiles:contractor_id(full_name)")
    .eq("id", bidId)
    .single();
  return data;
}

export async function getSupplierRfqs() {
  if (isDemoMode()) return demoRepo.demoGetSupplierRfqs();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data: invites } = await supabase
    .from("invited_suppliers")
    .select("*, rfqs(*, projects(title, city))")
    .eq("supplier_id", user.id)
    .order("created_at", { ascending: false });

  return invites ?? [];
}

export async function getContractorRfqs() {
  if (isDemoMode()) return demoRepo.demoGetContractorRfqs();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("rfqs")
    .select("*, supplier_quotes(count)")
    .eq("contractor_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getContractorDeliveries() {
  if (isDemoMode()) return demoRepo.demoGetContractorDeliveries();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("deliveries")
    .select("*, purchase_orders(po_number, projects(title)), supplier:supplier_id(full_name)")
    .eq("contractor_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getSupplierDeliveries() {
  if (isDemoMode()) return demoRepo.demoGetSupplierDeliveries();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("deliveries")
    .select("*, purchase_orders(po_number, projects(title))")
    .eq("supplier_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getContractorInvoices() {
  if (isDemoMode()) return demoRepo.demoGetContractorInvoices();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("invoices")
    .select("*, purchase_orders(po_number, projects(title)), supplier:supplier_id(full_name)")
    .eq("contractor_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getSupplierQuotes() {
  if (isDemoMode()) return demoRepo.demoGetSupplierQuotes();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("supplier_quotes")
    .select("*, rfqs(title, projects(title))")
    .eq("supplier_id", user.id)
    .order("updated_at", { ascending: false });
  return data ?? [];
}

export async function getQuoteById(quoteId: string) {
  if (isDemoMode()) return demoRepo.demoGetQuoteById(quoteId);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("supplier_quotes")
    .select("*, rfqs(title, projects(title)), supplier_quote_line_items(*)")
    .eq("id", quoteId)
    .single();
  return data;
}

export async function getSupplierPurchaseOrders() {
  if (isDemoMode()) return demoRepo.demoGetSupplierPurchaseOrders();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("purchase_orders")
    .select("*, projects(title)")
    .eq("supplier_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getSupplierCatalog() {
  if (isDemoMode()) return demoRepo.demoGetSupplierCatalog();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("catalog_items")
    .select("*")
    .eq("supplier_id", user.id)
    .order("item_name");
  return data ?? [];
}

export async function getContractorProfile() {
  if (isDemoMode()) return demoRepo.demoGetContractorProfile();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("contractor_profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  return data;
}

export async function getSupplierProfile() {
  if (isDemoMode()) return demoRepo.demoGetSupplierProfile();
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("supplier_profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  return data;
}

export async function getDirectoryContractors() {
  if (isDemoMode()) return demoRepo.demoGetDirectoryContractors();
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("contractor_profiles")
    .select("*")
    .eq("verification_status", "verified")
    .order("average_rating", { ascending: false })
    .limit(12);
  return data ?? [];
}

export async function getDirectorySuppliers() {
  if (isDemoMode()) return demoRepo.demoGetDirectorySuppliers();
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("supplier_profiles")
    .select("*")
    .eq("verification_status", "verified")
    .order("average_rating", { ascending: false })
    .limit(12);
  return data ?? [];
}
