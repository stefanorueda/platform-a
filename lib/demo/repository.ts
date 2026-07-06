import "server-only";

import {
  demoAnalytics,
  demoAwarded,
  demoBids,
  demoCatalog,
  demoConversations,
  demoDeliveries,
  demoDirectoryContractors,
  demoDirectorySuppliers,
  demoInvites,
  demoInvoices,
  demoLeads,
  demoMessages,
  demoProjects,
  demoPurchaseOrders,
  demoQuotes,
  demoReviews,
  demoRfqs,
  DEMO_IDS,
  getDemoTableRows,
} from "@/lib/demo/fixtures";
import { DEMO_USERS } from "@/lib/demo/config";
import { getDemoRole } from "@/lib/demo/session";

export async function demoGetHomeownerProjects() {
  const role = await getDemoRole();
  if (role === "homeowner") {
    return demoProjects.filter((p) => p.homeowner_id === DEMO_USERS.homeowner.id);
  }
  return demoProjects;
}

export async function demoGetPublishedProjects(filters?: {
  city?: string;
  project_type?: string;
  budget_min?: number;
}) {
  let list = demoProjects.filter((p) =>
    ["published", "bidding", "shortlisted"].includes(p.status)
  );
  if (filters?.city) list = list.filter((p) => p.city?.toLowerCase().includes(filters.city!.toLowerCase()));
  if (filters?.project_type) list = list.filter((p) => p.project_type === filters.project_type);
  if (filters?.budget_min) list = list.filter((p) => (p.budget_max ?? 0) >= filters.budget_min!);
  return list;
}

export async function demoGetProjectById(id: string) {
  return demoProjects.find((p) => p.id === id) ?? null;
}

export async function demoGetProjectBids(projectId: string) {
  return demoBids.filter(
    (b) => b.project_id === projectId && b.status !== "draft"
  );
}

export async function demoGetContractorBids() {
  return demoBids.filter((b) => b.contractor_id === DEMO_USERS.contractor.id);
}

export async function demoGetBidById(id: string) {
  return demoBids.find((b) => b.id === id) ?? null;
}

export async function demoGetAwardedProjects() {
  return demoAwarded.filter((a) => a.contractor_id === DEMO_USERS.contractor.id);
}

export async function demoGetAwardedById(id: string) {
  return demoAwarded.find((a) => a.id === id) ?? null;
}

export async function demoGetContractorRfqs() {
  return demoRfqs.filter((r) => r.contractor_id === DEMO_USERS.contractor.id);
}

export async function demoGetRfqById(id: string) {
  const rfq = demoRfqs.find((r) => r.id === id);
  if (!rfq) return null;
  return {
    ...rfq,
    supplier_quotes: demoQuotes
      .filter((q) => q.rfq_id === id)
      .map((q) => ({
        ...q,
        supplier_quote_line_items: q.supplier_quote_line_items ?? [],
      })),
  };
}

export async function demoGetSupplierRfqs() {
  return demoInvites.filter((i) => i.supplier_id === DEMO_USERS.supplier.id);
}

export async function demoGetSupplierQuotes() {
  return demoQuotes.filter((q) => q.supplier_id === DEMO_USERS.supplier.id);
}

export async function demoGetQuoteById(id: string) {
  return demoQuotes.find((q) => q.id === id) ?? null;
}

export async function demoGetPurchaseOrders(contractorId?: string) {
  if (contractorId) {
    return demoPurchaseOrders.filter((p) => p.contractor_id === contractorId);
  }
  return demoPurchaseOrders;
}

export async function demoGetSupplierPurchaseOrders() {
  return demoPurchaseOrders.filter((p) => p.supplier_id === DEMO_USERS.supplier.id);
}

export async function demoGetPurchaseOrderById(id: string) {
  return demoPurchaseOrders.find((p) => p.id === id) ?? null;
}

export async function demoGetContractorDeliveries() {
  return demoDeliveries.filter((d) => d.contractor_id === DEMO_USERS.contractor.id);
}

export async function demoGetSupplierDeliveries() {
  return demoDeliveries.filter((d) => d.supplier_id === DEMO_USERS.supplier.id);
}

export async function demoGetContractorInvoices() {
  return demoInvoices.filter((i) => i.contractor_id === DEMO_USERS.contractor.id);
}

export async function demoGetSupplierCatalog() {
  return demoCatalog.filter((c) => c.supplier_id === DEMO_USERS.supplier.id);
}

export async function demoGetContractorProfile() {
  return demoDirectoryContractors.find((c) => c.user_id === DEMO_USERS.contractor.id) ?? null;
}

export async function demoGetSupplierProfile() {
  return demoDirectorySuppliers.find((s) => s.user_id === DEMO_USERS.supplier.id) ?? null;
}

export async function demoGetHomeownerConversations() {
  return demoConversations.filter((c) => c.homeowner_id === DEMO_USERS.homeowner.id);
}

export async function demoGetConversationMessages(conversationId: string) {
  return demoMessages.filter((m) => m.conversation_id === conversationId);
}

export async function demoGetDirectoryContractors() {
  return demoDirectoryContractors;
}

export async function demoGetDirectorySuppliers() {
  return demoDirectorySuppliers;
}

export async function demoGetAdminTableData(table: string) {
  return getDemoTableRows(table);
}

export async function demoGetSiteProofLeads() {
  return demoLeads;
}

export async function demoGetAdminAnalytics() {
  return demoAnalytics;
}

export function demoGetProjectIdForWizard() {
  return DEMO_IDS.project1;
}

export type ProjectWithStats = (typeof demoProjects)[number] & {
  bid_count: number;
  lowest_bid: number | null;
};

export type MarketplaceStats = {
  open_projects: number;
  verified_contractors: number;
  total_bids: number;
  bid_volume: number;
  awarded_projects: number;
};

export type MarketplaceActivity = {
  id: string;
  type: "bid" | "award" | "rfq" | "review" | "project";
  title: string;
  subtitle: string;
  timestamp: string;
  href?: string;
};

function annotateProjectWithStats(
  project: (typeof demoProjects)[number]
): ProjectWithStats {
  const bids = demoBids.filter(
    (b) =>
      b.project_id === project.id &&
      !["draft", "withdrawn", "expired"].includes(b.status)
  );
  const prices = bids
    .map((b) => b.total_price)
    .filter((p): p is number => p != null);
  return {
    ...project,
    bid_count: bids.length,
    lowest_bid: prices.length ? Math.min(...prices) : null,
  };
}

export async function demoGetPublishedProjectsWithStats(filters?: {
  city?: string;
  project_type?: string;
  budget_min?: number;
}) {
  const projects = await demoGetPublishedProjects(filters);
  return projects.map(annotateProjectWithStats);
}

export async function demoGetMarketplaceStats(): Promise<MarketplaceStats> {
  const openProjects = demoProjects.filter((p) =>
    ["published", "bidding", "shortlisted"].includes(p.status)
  );
  const verifiedContractors = demoDirectoryContractors.filter(
    (c) => c.verification_status === "verified"
  );
  const activeBids = demoBids.filter(
    (b) => !["draft", "withdrawn", "expired"].includes(b.status)
  );
  const bidVolume = activeBids.reduce(
    (sum, b) => sum + (b.total_price ?? 0),
    0
  );

  return {
    open_projects: openProjects.length,
    verified_contractors: verifiedContractors.length,
    total_bids: activeBids.length,
    bid_volume: bidVolume,
    awarded_projects: demoAwarded.length,
  };
}

export async function demoGetMarketplaceActivity(
  limit = 8
): Promise<MarketplaceActivity[]> {
  const events: MarketplaceActivity[] = [];

  for (const bid of demoBids) {
    if (["draft", "withdrawn"].includes(bid.status)) continue;
    const project = demoProjects.find((p) => p.id === bid.project_id);
    const contractorName =
      bid.profiles?.full_name ?? "A contractor";
    events.push({
      id: `bid-${bid.id}`,
      type: "bid",
      title: `New bid on ${project?.title?.replace("[DEMO] ", "") ?? "a project"}`,
      subtitle: `${contractorName} submitted ${bid.total_price ? `$${bid.total_price.toLocaleString()}` : "a proposal"}`,
      timestamp: bid.submitted_at ?? bid.updated_at,
      href: project ? `/projects/${project.id}` : undefined,
    });
  }

  for (const award of demoAwarded) {
    const project = demoProjects.find((p) => p.id === award.project_id);
    events.push({
      id: `award-${award.id}`,
      type: "award",
      title: `Project awarded`,
      subtitle: project?.title?.replace("[DEMO] ", "") ?? "Residential project",
      timestamp: award.awarded_at,
      href: project ? `/projects/${project.id}` : undefined,
    });
  }

  for (const rfq of demoRfqs) {
    const city =
      "projects" in rfq && rfq.projects && typeof rfq.projects === "object"
        ? (rfq.projects as { city?: string }).city
        : undefined;
    events.push({
      id: `rfq-${rfq.id}`,
      type: "rfq",
      title: `RFQ sent: ${rfq.title}`,
      subtitle: city
        ? `Materials for ${city} project`
        : "Material procurement request",
      timestamp: rfq.created_at,
    });
  }

  for (const review of demoReviews.filter((r) => r.status === "published")) {
    events.push({
      id: `review-${review.id}`,
      type: "review",
      title: review.title ?? "New review",
      subtitle: review.comment?.slice(0, 80) ?? "",
      timestamp: review.created_at,
    });
  }

  return events
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, limit);
}

export async function demoGetFeaturedReviews(limit = 3) {
  return demoReviews
    .filter((r) => r.status === "published" && r.review_type === "contractor")
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, limit);
}
