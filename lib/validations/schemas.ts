import { z } from "zod";
import { USER_ROLES } from "@/types/domain";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  full_name: z.string().min(2, "Enter your full name"),
});

export const roleSelectSchema = z.object({
  role: z.enum(USER_ROLES.filter((r) => !["admin", "siteproof_sales_admin"].includes(r)) as [
    "homeowner",
    "contractor",
    "subcontractor",
    "supplier",
    "architect",
  ]),
});

export const homeownerOnboardingSchema = z.object({
  full_name: z.string().min(2),
  phone: z.string().min(7),
  location: z.string().min(2),
  preferred_project_types: z.array(z.string()).min(1),
  address_line1: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postal_code: z.string().optional(),
});

export const contractorOnboardingSchema = z.object({
  company_name: z.string().min(2),
  description: z.string().optional(),
  license_number: z.string().optional(),
  license_state: z.string().optional(),
  years_experience: z.coerce.number().min(0).optional(),
  service_areas: z.array(z.string()).min(1),
  project_categories: z.array(z.string()).min(1),
  bio: z.string().optional(),
});

export const supplierOnboardingSchema = z.object({
  company_name: z.string().min(2),
  material_categories: z.array(z.string()).min(1),
  delivery_areas: z.array(z.string()).min(1),
  payment_terms: z.string().optional(),
  catalog_description: z.string().optional(),
});

export const projectBasicSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Describe your project in more detail"),
  project_type: z.string().min(1),
});

export const projectLocationSchema = z.object({
  property_type: z.string().min(1),
  address_line1: z.string().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  postal_code: z.string().min(1),
  location: z.string().optional(),
});

export const projectBudgetSchema = z.object({
  budget_min: z.coerce.number().min(0).optional(),
  budget_max: z.coerce.number().min(0).optional(),
  target_start_date: z.string().optional(),
  target_completion_date: z.string().optional(),
});

export const projectPublishSchema = z.object({
  requires_site_visit: z.boolean().default(false),
  bidding_deadline: z.string().optional(),
  visibility: z.enum(["public", "invite_only", "private"]).default("public"),
  wants_progress_tracking: z.boolean().default(false),
});

export const bidSchema = z.object({
  total_price: z.coerce.number().min(0),
  labor_price: z.coerce.number().min(0).optional(),
  material_estimate: z.coerce.number().min(0).optional(),
  timeline_days: z.coerce.number().min(1),
  start_availability: z.string().optional(),
  payment_terms: z.string().min(1),
  warranty: z.string().optional(),
  scope_inclusions: z.string().min(10),
  scope_exclusions: z.string().optional(),
  assumptions: z.string().optional(),
});

export const rfqSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  required_delivery_date: z.string().optional(),
  delivery_location: z.string().min(3),
  notes: z.string().optional(),
});

export const quoteSchema = z.object({
  valid_until: z.string().optional(),
  delivery_fee: z.coerce.number().min(0).default(0),
  payment_terms: z.string().optional(),
  notes: z.string().optional(),
  tax: z.coerce.number().min(0).default(0),
  discount: z.coerce.number().min(0).default(0),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type BidInput = z.infer<typeof bidSchema>;
export type RfqInput = z.infer<typeof rfqSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
