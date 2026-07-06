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
