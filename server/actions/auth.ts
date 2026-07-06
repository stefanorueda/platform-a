"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/demo/config";
import { demoLogoutAction } from "@/server/actions/demo";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getDashboardPath } from "@/lib/auth/server";
import {
  loginSchema,
  registerSchema,
  roleSelectSchema,
  homeownerOnboardingSchema,
  contractorOnboardingSchema,
  supplierOnboardingSchema,
} from "@/lib/validations/schemas";
import type { UserRole } from "@/types/domain";
import { slugify } from "@/lib/utils";

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: { _form: [error.message] } };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, onboarding_status")
    .eq("id", (await supabase.auth.getUser()).data.user?.id ?? "")
    .single();

  if (!profile?.role || profile.onboarding_status !== "completed") {
    redirect("/onboarding");
  }
  redirect(getDashboardPath(profile.role as UserRole));
}

export async function registerAction(formData: FormData) {
  const parsed = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    full_name: formData.get("full_name"),
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.full_name } },
  });
  if (error) return { error: { _form: [error.message] } };

  if (data.user) {
    await supabase
      .from("profiles")
      .update({ full_name: parsed.data.full_name, onboarding_status: "in_progress" })
      .eq("id", data.user.id);
  }

  redirect("/onboarding");
}

export async function signOutAction() {
  if (isDemoMode()) {
    await demoLogoutAction();
  }
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function selectRoleAction(formData: FormData) {
  const parsed = roleSelectSchema.safeParse({ role: formData.get("role") });
  if (!parsed.success) return { error: "Invalid role" };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase
    .from("profiles")
    .update({ role: parsed.data.role, onboarding_step: "details" })
    .eq("id", user.id);

  revalidatePath("/onboarding");
  return { success: true, role: parsed.data.role };
}

export async function completeHomeownerOnboarding(formData: FormData) {
  const parsed = homeownerOnboardingSchema.safeParse({
    full_name: formData.get("full_name"),
    phone: formData.get("phone"),
    location: formData.get("location"),
    preferred_project_types: formData.getAll("preferred_project_types"),
    address_line1: formData.get("address_line1") || undefined,
    city: formData.get("city") || undefined,
    state: formData.get("state") || undefined,
    postal_code: formData.get("postal_code") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  await supabase.from("profiles").update({
    full_name: parsed.data.full_name,
    phone: parsed.data.phone,
    onboarding_status: "completed",
    onboarding_step: null,
  }).eq("id", user.id);

  await supabase.from("homeowner_profiles").upsert({
    user_id: user.id,
    location: parsed.data.location,
    preferred_project_types: parsed.data.preferred_project_types,
    contact_number: parsed.data.phone,
    address_line1: parsed.data.address_line1,
    city: parsed.data.city,
    state: parsed.data.state,
    postal_code: parsed.data.postal_code,
  });

  redirect("/homeowner/dashboard");
}

export async function completeContractorOnboarding(formData: FormData) {
  const parsed = contractorOnboardingSchema.safeParse({
    company_name: formData.get("company_name"),
    description: formData.get("description") || undefined,
    license_number: formData.get("license_number") || undefined,
    license_state: formData.get("license_state") || undefined,
    years_experience: formData.get("years_experience") || undefined,
    service_areas: formData.getAll("service_areas"),
    project_categories: formData.getAll("project_categories"),
    bio: formData.get("bio") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: company } = await supabase.from("companies").insert({
    name: parsed.data.company_name,
    slug: slugify(parsed.data.company_name) + "-" + Date.now().toString(36),
    company_type: "contractor",
    description: parsed.data.description,
    created_by: user.id,
  }).select().single();

  if (company) {
    await supabase.from("company_members").insert({
      company_id: company.id,
      user_id: user.id,
      role: "owner",
      is_primary: true,
    });
  }

  await supabase.from("profiles").update({
    onboarding_status: "completed",
    onboarding_step: null,
  }).eq("id", user.id);

  await supabase.from("contractor_profiles").upsert({
    user_id: user.id,
    company_id: company?.id,
    license_number: parsed.data.license_number,
    license_state: parsed.data.license_state,
    years_experience: parsed.data.years_experience,
    service_areas: parsed.data.service_areas,
    project_categories: parsed.data.project_categories,
    bio: parsed.data.bio,
  });

  redirect("/contractor/dashboard");
}

export async function completeSupplierOnboarding(formData: FormData) {
  const parsed = supplierOnboardingSchema.safeParse({
    company_name: formData.get("company_name"),
    material_categories: formData.getAll("material_categories"),
    delivery_areas: formData.getAll("delivery_areas"),
    payment_terms: formData.get("payment_terms") || undefined,
    catalog_description: formData.get("catalog_description") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: company } = await supabase.from("companies").insert({
    name: parsed.data.company_name,
    slug: slugify(parsed.data.company_name) + "-" + Date.now().toString(36),
    company_type: "supplier",
    created_by: user.id,
  }).select().single();

  if (company) {
    await supabase.from("company_members").insert({
      company_id: company.id,
      user_id: user.id,
      role: "owner",
      is_primary: true,
    });
  }

  await supabase.from("profiles").update({
    onboarding_status: "completed",
    onboarding_step: null,
  }).eq("id", user.id);

  await supabase.from("supplier_profiles").upsert({
    user_id: user.id,
    company_id: company?.id,
    material_categories: parsed.data.material_categories,
    delivery_areas: parsed.data.delivery_areas,
    payment_terms: parsed.data.payment_terms,
    catalog_description: parsed.data.catalog_description,
  });

  redirect("/supplier/dashboard");
}
