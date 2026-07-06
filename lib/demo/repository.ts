import "server-only";

import {
  demoAnalytics,
  demoAwarded,
  demoBids,
  demoInvites,
  demoLeads,
  demoProjects,
  demoPurchaseOrders,
  demoQuotes,
  demoRfqs,
  DEMO_IDS,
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
    ["published", "bidding"].includes(p.status)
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

export async function demoGetAwardedProjects() {
  return demoAwarded.filter((a) => a.contractor_id === DEMO_USERS.contractor.id);
}

export async function demoGetAwardedById(id: string) {
  return demoAwarded.find((a) => a.id === id) ?? null;
}

export async function demoGetContractorRfqs() {
  return demoRfqs;
}

export async function demoGetRfqById(id: string) {
  const rfq = demoRfqs.find((r) => r.id === id);
  if (!rfq) return null;
  return {
    ...rfq,
    supplier_quotes: demoQuotes.map((q) => ({
      ...q,
      supplier_quote_line_items: q.supplier_quote_line_items ?? [],
    })),
  };
}

export async function demoGetSupplierRfqs() {
  return demoInvites;
}

export async function demoGetPurchaseOrders(contractorId?: string) {
  if (contractorId) {
    return demoPurchaseOrders.filter((p) => p.contractor_id === contractorId);
  }
  return demoPurchaseOrders;
}

export async function demoGetPurchaseOrderById(id: string) {
  return demoPurchaseOrders.find((p) => p.id === id) ?? null;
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
