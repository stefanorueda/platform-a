export const USER_ROLES = [
  "homeowner",
  "contractor",
  "subcontractor",
  "supplier",
  "architect",
  "admin",
  "siteproof_sales_admin",
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const PROJECT_STATUSES = [
  "draft",
  "published",
  "bidding",
  "shortlisted",
  "awarded",
  "cancelled",
  "completed",
  "archived",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const BID_STATUSES = [
  "draft",
  "submitted",
  "viewed",
  "shortlisted",
  "clarification_requested",
  "revised",
  "accepted",
  "rejected",
  "expired",
  "withdrawn",
] as const;

export type BidStatus = (typeof BID_STATUSES)[number];

export const RFQ_STATUSES = [
  "draft",
  "sent",
  "quoting",
  "awarded",
  "closed",
  "cancelled",
] as const;

export type RfqStatus = (typeof RFQ_STATUSES)[number];

export const QUOTE_STATUSES = [
  "draft",
  "submitted",
  "viewed",
  "clarification_requested",
  "revised",
  "accepted",
  "rejected",
  "expired",
] as const;

export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

export const PO_STATUSES = [
  "draft",
  "sent",
  "acknowledged",
  "partially_delivered",
  "delivered",
  "invoiced",
  "paid",
  "cancelled",
] as const;

export type PoStatus = (typeof PO_STATUSES)[number];

export const DELIVERY_STATUSES = [
  "pending",
  "scheduled",
  "in_transit",
  "partially_delivered",
  "delivered",
  "delayed",
  "cancelled",
  "disputed",
] as const;

export type DeliveryStatus = (typeof DELIVERY_STATUSES)[number];

export const VERIFICATION_STATUSES = [
  "unverified",
  "pending",
  "verified",
  "rejected",
  "expired",
  "suspended",
] as const;

export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const ONBOARDING_STATUSES = [
  "pending",
  "in_progress",
  "completed",
  "skipped",
] as const;

export type OnboardingStatus = (typeof ONBOARDING_STATUSES)[number];

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole | null;
  onboarding_status: OnboardingStatus;
  onboarding_step: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  homeowner_id: string;
  company_id: string | null;
  title: string;
  description: string | null;
  project_type: string | null;
  property_type: string | null;
  location: string | null;
  address_line1: string | null;
  city: string | null;
  state: string | null;
  postal_code: string | null;
  budget_min: number | null;
  budget_max: number | null;
  target_start_date: string | null;
  target_completion_date: string | null;
  requires_site_visit: boolean;
  bidding_deadline: string | null;
  visibility: string;
  scope_details: Record<string, unknown>;
  bidding_preferences: Record<string, unknown>;
  status: ProjectStatus;
  service_category_id: string | null;
  wants_progress_tracking: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContractorBid {
  id: string;
  project_id: string;
  contractor_id: string;
  company_id: string | null;
  total_price: number | null;
  labor_price: number | null;
  material_estimate: number | null;
  timeline_days: number | null;
  start_availability: string | null;
  payment_terms: string | null;
  warranty: string | null;
  scope_inclusions: string | null;
  scope_exclusions: string | null;
  assumptions: string | null;
  proposal_attachment_path: string | null;
  revision_number: number;
  status: BidStatus;
  submitted_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  link: string | null;
  context_type: string | null;
  context_id: string | null;
  is_read: boolean;
  created_at: string;
}

export const ROLE_DASHBOARD_PATHS: Record<UserRole, string> = {
  homeowner: "/homeowner/dashboard",
  contractor: "/contractor/dashboard",
  subcontractor: "/contractor/dashboard",
  supplier: "/supplier/dashboard",
  architect: "/homeowner/dashboard",
  admin: "/admin/dashboard",
  siteproof_sales_admin: "/admin/siteproof-leads",
};

export const PROPERTY_TYPES = [
  "single_family",
  "townhouse",
  "condo",
  "duplex",
  "multi_family",
  "other",
] as const;

export const PROJECT_TYPES = [
  "kitchen_remodel",
  "bathroom_remodel",
  "whole_home_renovation",
  "addition",
  "new_build",
  "deck_patio",
  "roofing",
  "flooring",
  "landscaping",
  "other",
] as const;
