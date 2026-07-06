-- Platform A: Residential construction bidding & procurement marketplace
-- Apply with Supabase CLI or SQL editor

-- ---------------------------------------------------------------------------
-- Extensions & helpers
-- ---------------------------------------------------------------------------
create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'siteproof_sales_admin')
  );
$$;

-- ---------------------------------------------------------------------------
-- Profiles (1:1 auth.users)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null default '',
  full_name text not null default '',
  phone text,
  avatar_url text,
  role text check (role in (
    'homeowner', 'contractor', 'subcontractor', 'supplier',
    'architect', 'admin', 'siteproof_sales_admin'
  )),
  onboarding_status text not null default 'pending' check (onboarding_status in (
    'pending', 'in_progress', 'completed', 'skipped'
  )),
  onboarding_step text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, onboarding_status)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(
      nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'User'
    ),
    'pending'
  );
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Companies & members
-- ---------------------------------------------------------------------------
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  company_type text not null check (company_type in (
    'contractor', 'supplier', 'subcontractor', 'architect'
  )),
  description text,
  logo_url text,
  website text,
  phone text,
  email text,
  address_line1 text,
  address_line2 text,
  city text,
  state text,
  postal_code text,
  country text default 'US',
  verification_status text not null default 'unverified' check (verification_status in (
    'unverified', 'pending', 'verified', 'rejected', 'expired', 'suspended'
  )),
  status text not null default 'active',
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index companies_type_idx on public.companies (company_type);
create index companies_verification_idx on public.companies (verification_status);

create trigger companies_updated_at before update on public.companies
  for each row execute function public.set_updated_at();

create table public.company_members (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'member',
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, user_id)
);

create index company_members_user_idx on public.company_members (user_id);

create trigger company_members_updated_at before update on public.company_members
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Role-specific profiles
-- ---------------------------------------------------------------------------
create table public.homeowner_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  location text,
  preferred_project_types text[] default '{}',
  contact_number text,
  address_line1 text,
  city text,
  state text,
  postal_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger homeowner_profiles_updated_at before update on public.homeowner_profiles
  for each row execute function public.set_updated_at();

create table public.contractor_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  company_id uuid references public.companies (id) on delete set null,
  license_number text,
  license_state text,
  years_experience int,
  service_areas text[] default '{}',
  project_categories text[] default '{}',
  portfolio_urls text[] default '{}',
  bio text,
  average_rating numeric(3,2) default 0,
  review_count int default 0,
  verification_status text not null default 'unverified' check (verification_status in (
    'unverified', 'pending', 'verified', 'rejected', 'expired', 'suspended'
  )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index contractor_profiles_company_idx on public.contractor_profiles (company_id);

create trigger contractor_profiles_updated_at before update on public.contractor_profiles
  for each row execute function public.set_updated_at();

create table public.supplier_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  company_id uuid references public.companies (id) on delete set null,
  branch_locations jsonb default '[]'::jsonb,
  material_categories text[] default '{}',
  delivery_areas text[] default '{}',
  payment_terms text,
  catalog_description text,
  average_rating numeric(3,2) default 0,
  review_count int default 0,
  verification_status text not null default 'unverified' check (verification_status in (
    'unverified', 'pending', 'verified', 'rejected', 'expired', 'suspended'
  )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index supplier_profiles_company_idx on public.supplier_profiles (company_id);

create trigger supplier_profiles_updated_at before update on public.supplier_profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------
create table public.service_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  parent_id uuid references public.service_categories (id),
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.material_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  parent_id uuid references public.material_categories (id),
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Projects
-- ---------------------------------------------------------------------------
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  homeowner_id uuid not null references public.profiles (id) on delete cascade,
  company_id uuid references public.companies (id),
  title text not null,
  description text,
  project_type text,
  property_type text,
  location text,
  address_line1 text,
  city text,
  state text,
  postal_code text,
  budget_min numeric(12,2),
  budget_max numeric(12,2),
  target_start_date date,
  target_completion_date date,
  requires_site_visit boolean default false,
  bidding_deadline timestamptz,
  visibility text default 'public' check (visibility in ('public', 'invite_only', 'private')),
  scope_details jsonb default '{}'::jsonb,
  bidding_preferences jsonb default '{}'::jsonb,
  status text not null default 'draft' check (status in (
    'draft', 'published', 'bidding', 'shortlisted', 'awarded', 'cancelled', 'completed', 'archived'
  )),
  service_category_id uuid references public.service_categories (id),
  wants_progress_tracking boolean default false,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index projects_homeowner_idx on public.projects (homeowner_id);
create index projects_status_idx on public.projects (status);
create index projects_bidding_deadline_idx on public.projects (bidding_deadline);
create index projects_location_idx on public.projects (city, state);

create trigger projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

create table public.project_photos (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  storage_path text not null,
  file_name text,
  caption text,
  sort_order int default 0,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index project_photos_project_idx on public.project_photos (project_id);

create trigger project_photos_updated_at before update on public.project_photos
  for each row execute function public.set_updated_at();

create table public.project_documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  document_type text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index project_documents_project_idx on public.project_documents (project_id);

create trigger project_documents_updated_at before update on public.project_documents
  for each row execute function public.set_updated_at();

create table public.saved_projects (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  contractor_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (project_id, contractor_id)
);

-- ---------------------------------------------------------------------------
-- Bids
-- ---------------------------------------------------------------------------
create table public.contractor_bids (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  contractor_id uuid not null references public.profiles (id) on delete cascade,
  company_id uuid references public.companies (id),
  total_price numeric(12,2),
  labor_price numeric(12,2),
  material_estimate numeric(12,2),
  timeline_days int,
  start_availability date,
  payment_terms text,
  warranty text,
  scope_inclusions text,
  scope_exclusions text,
  assumptions text,
  proposal_attachment_path text,
  revision_number int not null default 1,
  status text not null default 'draft' check (status in (
    'draft', 'submitted', 'viewed', 'shortlisted', 'clarification_requested',
    'revised', 'accepted', 'rejected', 'expired', 'withdrawn'
  )),
  submitted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, contractor_id)
);

create index contractor_bids_project_idx on public.contractor_bids (project_id);
create index contractor_bids_contractor_idx on public.contractor_bids (contractor_id);
create index contractor_bids_status_idx on public.contractor_bids (status);

create trigger contractor_bids_updated_at before update on public.contractor_bids
  for each row execute function public.set_updated_at();

create table public.bid_line_items (
  id uuid primary key default gen_random_uuid(),
  bid_id uuid not null references public.contractor_bids (id) on delete cascade,
  description text not null,
  category text,
  quantity numeric(12,2) default 1,
  unit text,
  unit_price numeric(12,2),
  total_price numeric(12,2),
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index bid_line_items_bid_idx on public.bid_line_items (bid_id);

create trigger bid_line_items_updated_at before update on public.bid_line_items
  for each row execute function public.set_updated_at();

create table public.bid_milestones (
  id uuid primary key default gen_random_uuid(),
  bid_id uuid not null references public.contractor_bids (id) on delete cascade,
  title text not null,
  description text,
  amount numeric(12,2),
  due_date date,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index bid_milestones_bid_idx on public.bid_milestones (bid_id);

create trigger bid_milestones_updated_at before update on public.bid_milestones
  for each row execute function public.set_updated_at();

create table public.bid_revisions (
  id uuid primary key default gen_random_uuid(),
  bid_id uuid not null references public.contractor_bids (id) on delete cascade,
  revision_number int not null,
  snapshot jsonb not null,
  change_summary text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index bid_revisions_bid_idx on public.bid_revisions (bid_id);

-- ---------------------------------------------------------------------------
-- Awarded projects
-- ---------------------------------------------------------------------------
create table public.awarded_projects (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null unique references public.projects (id) on delete cascade,
  bid_id uuid not null references public.contractor_bids (id),
  contractor_id uuid not null references public.profiles (id),
  homeowner_id uuid not null references public.profiles (id),
  awarded_at timestamptz not null default now(),
  contract_value numeric(12,2),
  status text not null default 'active',
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index awarded_projects_contractor_idx on public.awarded_projects (contractor_id);

create trigger awarded_projects_updated_at before update on public.awarded_projects
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RFQs
-- ---------------------------------------------------------------------------
create table public.rfqs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  awarded_project_id uuid references public.awarded_projects (id),
  contractor_id uuid not null references public.profiles (id),
  company_id uuid references public.companies (id),
  title text not null,
  description text,
  required_delivery_date date,
  delivery_location text,
  notes text,
  status text not null default 'draft' check (status in (
    'draft', 'sent', 'quoting', 'awarded', 'closed', 'cancelled'
  )),
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index rfqs_project_idx on public.rfqs (project_id);
create index rfqs_contractor_idx on public.rfqs (contractor_id);
create index rfqs_status_idx on public.rfqs (status);

create trigger rfqs_updated_at before update on public.rfqs
  for each row execute function public.set_updated_at();

create table public.rfq_line_items (
  id uuid primary key default gen_random_uuid(),
  rfq_id uuid not null references public.rfqs (id) on delete cascade,
  category text,
  item_name text not null,
  specification text,
  brand_preference text,
  unit text,
  quantity numeric(12,2) not null default 1,
  required_date date,
  notes text,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index rfq_line_items_rfq_idx on public.rfq_line_items (rfq_id);

create trigger rfq_line_items_updated_at before update on public.rfq_line_items
  for each row execute function public.set_updated_at();

create table public.invited_suppliers (
  id uuid primary key default gen_random_uuid(),
  rfq_id uuid not null references public.rfqs (id) on delete cascade,
  supplier_id uuid not null references public.profiles (id) on delete cascade,
  company_id uuid references public.companies (id),
  status text not null default 'invited' check (status in (
    'invited', 'accepted', 'declined', 'quoted'
  )),
  invited_at timestamptz not null default now(),
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (rfq_id, supplier_id)
);

create index invited_suppliers_rfq_idx on public.invited_suppliers (rfq_id);
create index invited_suppliers_supplier_idx on public.invited_suppliers (supplier_id);

-- ---------------------------------------------------------------------------
-- Supplier quotes
-- ---------------------------------------------------------------------------
create table public.supplier_quotes (
  id uuid primary key default gen_random_uuid(),
  rfq_id uuid not null references public.rfqs (id) on delete cascade,
  supplier_id uuid not null references public.profiles (id),
  company_id uuid references public.companies (id),
  valid_until date,
  delivery_fee numeric(12,2) default 0,
  payment_terms text,
  notes text,
  tax numeric(12,2) default 0,
  discount numeric(12,2) default 0,
  total_amount numeric(12,2),
  status text not null default 'draft' check (status in (
    'draft', 'submitted', 'viewed', 'clarification_requested',
    'revised', 'accepted', 'rejected', 'expired'
  )),
  submitted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index supplier_quotes_rfq_idx on public.supplier_quotes (rfq_id);
create index supplier_quotes_supplier_idx on public.supplier_quotes (supplier_id);

create trigger supplier_quotes_updated_at before update on public.supplier_quotes
  for each row execute function public.set_updated_at();

create table public.supplier_quote_line_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.supplier_quotes (id) on delete cascade,
  rfq_line_item_id uuid references public.rfq_line_items (id),
  item_name text not null,
  brand text,
  unit text,
  quantity numeric(12,2) not null default 1,
  unit_price numeric(12,2),
  total_price numeric(12,2),
  available_quantity numeric(12,2),
  delivery_date date,
  alternative_item text,
  notes text,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index supplier_quote_line_items_quote_idx on public.supplier_quote_line_items (quote_id);

-- ---------------------------------------------------------------------------
-- Purchase orders
-- ---------------------------------------------------------------------------
create table public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text not null unique,
  rfq_id uuid references public.rfqs (id),
  quote_id uuid references public.supplier_quotes (id),
  project_id uuid not null references public.projects (id),
  contractor_id uuid not null references public.profiles (id),
  supplier_id uuid not null references public.profiles (id),
  company_id uuid references public.companies (id),
  delivery_address text,
  payment_terms text,
  subtotal numeric(12,2),
  tax numeric(12,2) default 0,
  delivery_fee numeric(12,2) default 0,
  total_amount numeric(12,2),
  status text not null default 'draft' check (status in (
    'draft', 'sent', 'acknowledged', 'partially_delivered', 'delivered', 'invoiced', 'paid', 'cancelled'
  )),
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index purchase_orders_project_idx on public.purchase_orders (project_id);
create index purchase_orders_contractor_idx on public.purchase_orders (contractor_id);
create index purchase_orders_supplier_idx on public.purchase_orders (supplier_id);

create trigger purchase_orders_updated_at before update on public.purchase_orders
  for each row execute function public.set_updated_at();

create table public.purchase_order_line_items (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders (id) on delete cascade,
  quote_line_item_id uuid references public.supplier_quote_line_items (id),
  item_name text not null,
  brand text,
  unit text,
  quantity numeric(12,2) not null default 1,
  unit_price numeric(12,2),
  total_price numeric(12,2),
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index po_line_items_po_idx on public.purchase_order_line_items (purchase_order_id);

-- ---------------------------------------------------------------------------
-- Deliveries
-- ---------------------------------------------------------------------------
create table public.deliveries (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders (id) on delete cascade,
  project_id uuid not null references public.projects (id),
  expected_delivery_date date,
  actual_delivery_date date,
  status text not null default 'pending' check (status in (
    'pending', 'scheduled', 'in_transit', 'partially_delivered', 'delivered', 'delayed', 'cancelled', 'disputed'
  )),
  received_by text,
  delivery_photos text[] default '{}',
  receipt_upload_path text,
  notes text,
  created_by uuid references public.profiles (id),
  company_id uuid references public.companies (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index deliveries_po_idx on public.deliveries (purchase_order_id);

create trigger deliveries_updated_at before update on public.deliveries
  for each row execute function public.set_updated_at();

create table public.delivery_items (
  id uuid primary key default gen_random_uuid(),
  delivery_id uuid not null references public.deliveries (id) on delete cascade,
  po_line_item_id uuid references public.purchase_order_line_items (id),
  item_name text not null,
  ordered_quantity numeric(12,2),
  received_quantity numeric(12,2) default 0,
  damaged_quantity numeric(12,2) default 0,
  missing_quantity numeric(12,2) default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Invoices & payments
-- ---------------------------------------------------------------------------
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders (id),
  project_id uuid not null references public.projects (id),
  supplier_id uuid not null references public.profiles (id),
  contractor_id uuid not null references public.profiles (id),
  invoice_number text,
  amount numeric(12,2) not null,
  due_date date,
  status text not null default 'uploaded' check (status in (
    'uploaded', 'reviewed', 'approved', 'partially_paid', 'paid', 'disputed', 'cancelled'
  )),
  attachment_path text,
  notes text,
  company_id uuid references public.companies (id),
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index invoices_po_idx on public.invoices (purchase_order_id);

create trigger invoices_updated_at before update on public.invoices
  for each row execute function public.set_updated_at();

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid references public.invoices (id),
  bid_milestone_id uuid references public.bid_milestones (id),
  project_id uuid references public.projects (id),
  amount numeric(12,2) not null,
  paid_at timestamptz,
  due_date date,
  status text not null default 'pending' check (status in (
    'pending', 'partial', 'paid', 'overdue', 'disputed'
  )),
  receipt_path text,
  notes text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Reviews
-- ---------------------------------------------------------------------------
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_id uuid not null references public.profiles (id),
  reviewee_id uuid not null references public.profiles (id),
  company_id uuid references public.companies (id),
  project_id uuid references public.projects (id),
  purchase_order_id uuid references public.purchase_orders (id),
  review_type text not null check (review_type in ('contractor', 'supplier')),
  rating numeric(2,1) not null check (rating >= 1 and rating <= 5),
  quality_rating numeric(2,1),
  communication_rating numeric(2,1),
  timeliness_rating numeric(2,1),
  price_fairness_rating numeric(2,1),
  comment text,
  photo_urls text[] default '{}',
  is_verified_transaction boolean default false,
  status text not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index reviews_reviewee_idx on public.reviews (reviewee_id);

-- ---------------------------------------------------------------------------
-- Verification
-- ---------------------------------------------------------------------------
create table public.verification_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id),
  company_id uuid references public.companies (id),
  request_type text not null check (request_type in ('contractor', 'supplier')),
  status text not null default 'pending' check (status in (
    'unverified', 'pending', 'verified', 'rejected', 'expired', 'suspended'
  )),
  admin_notes text,
  reviewed_by uuid references public.profiles (id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.verification_documents (
  id uuid primary key default gen_random_uuid(),
  verification_request_id uuid not null references public.verification_requests (id) on delete cascade,
  document_type text not null,
  storage_path text not null,
  file_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Messaging
-- ---------------------------------------------------------------------------
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  context_type text not null check (context_type in (
    'project', 'bid', 'rfq', 'purchase_order', 'dispute', 'general'
  )),
  context_id uuid,
  subject text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.conversation_participants (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  last_read_at timestamptz,
  created_at timestamptz not null default now(),
  unique (conversation_id, user_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid references public.profiles (id),
  body text,
  message_type text not null default 'text' check (message_type in ('text', 'attachment', 'system')),
  attachment_path text,
  is_system boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index messages_conversation_idx on public.messages (conversation_id, created_at);

-- ---------------------------------------------------------------------------
-- Notifications
-- ---------------------------------------------------------------------------
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  link text,
  context_type text,
  context_id uuid,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index notifications_user_idx on public.notifications (user_id, is_read, created_at desc);

-- ---------------------------------------------------------------------------
-- Audit logs
-- ---------------------------------------------------------------------------
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles (id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb default '{}'::jsonb,
  company_id uuid references public.companies (id),
  created_at timestamptz not null default now()
);

create index audit_logs_entity_idx on public.audit_logs (entity_type, entity_id);
create index audit_logs_actor_idx on public.audit_logs (actor_id);

-- ---------------------------------------------------------------------------
-- Disputes
-- ---------------------------------------------------------------------------
create table public.disputes (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects (id),
  purchase_order_id uuid references public.purchase_orders (id),
  raised_by uuid not null references public.profiles (id),
  against_user_id uuid references public.profiles (id),
  company_id uuid references public.companies (id),
  title text not null,
  description text,
  status text not null default 'open' check (status in ('open', 'under_review', 'resolved', 'closed')),
  resolution_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- AI outputs
-- ---------------------------------------------------------------------------
create table public.ai_outputs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id),
  context_type text not null,
  context_id uuid,
  prompt_type text not null,
  input_summary text,
  output jsonb not null,
  provider text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- SiteProof integration
-- ---------------------------------------------------------------------------
create table public.siteproof_leads (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id),
  homeowner_id uuid not null references public.profiles (id),
  contractor_id uuid not null references public.profiles (id),
  project_value numeric(12,2),
  project_category text,
  location text,
  lead_score int not null default 0,
  conversion_status text not null default 'new' check (conversion_status in (
    'new', 'contacted', 'qualified', 'converted', 'lost', 'nurture'
  )),
  sales_owner uuid references public.profiles (id),
  notes text,
  last_activity timestamptz default now(),
  is_dev_seed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index siteproof_leads_status_idx on public.siteproof_leads (conversion_status);
create index siteproof_leads_score_idx on public.siteproof_leads (lead_score desc);

create trigger siteproof_leads_updated_at before update on public.siteproof_leads
  for each row execute function public.set_updated_at();

create table public.siteproof_handoffs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id),
  awarded_project_id uuid references public.awarded_projects (id),
  lead_id uuid references public.siteproof_leads (id),
  package jsonb not null default '{}'::jsonb,
  status text not null default 'ready' check (status in (
    'pending', 'ready', 'submitted', 'accepted', 'failed'
  )),
  external_project_id text,
  error_message text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.companies enable row level security;
alter table public.company_members enable row level security;
alter table public.homeowner_profiles enable row level security;
alter table public.contractor_profiles enable row level security;
alter table public.supplier_profiles enable row level security;
alter table public.service_categories enable row level security;
alter table public.material_categories enable row level security;
alter table public.projects enable row level security;
alter table public.project_photos enable row level security;
alter table public.project_documents enable row level security;
alter table public.saved_projects enable row level security;
alter table public.contractor_bids enable row level security;
alter table public.bid_line_items enable row level security;
alter table public.bid_milestones enable row level security;
alter table public.bid_revisions enable row level security;
alter table public.awarded_projects enable row level security;
alter table public.rfqs enable row level security;
alter table public.rfq_line_items enable row level security;
alter table public.invited_suppliers enable row level security;
alter table public.supplier_quotes enable row level security;
alter table public.supplier_quote_line_items enable row level security;
alter table public.purchase_orders enable row level security;
alter table public.purchase_order_line_items enable row level security;
alter table public.deliveries enable row level security;
alter table public.delivery_items enable row level security;
alter table public.invoices enable row level security;
alter table public.payments enable row level security;
alter table public.reviews enable row level security;
alter table public.verification_requests enable row level security;
alter table public.verification_documents enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;
alter table public.disputes enable row level security;
alter table public.ai_outputs enable row level security;
alter table public.siteproof_leads enable row level security;
alter table public.siteproof_handoffs enable row level security;

-- Profiles
create policy profiles_select on public.profiles for select using (
  auth.uid() = id or public.is_admin()
);
create policy profiles_update on public.profiles for update using (auth.uid() = id or public.is_admin());
create policy profiles_insert on public.profiles for insert with check (auth.uid() = id);

-- Categories (public read)
create policy service_categories_select on public.service_categories for select using (true);
create policy material_categories_select on public.material_categories for select using (true);

-- Projects
create policy projects_select on public.projects for select using (
  public.is_admin()
  or homeowner_id = auth.uid()
  or status in ('published', 'bidding', 'shortlisted', 'awarded', 'completed')
  or exists (select 1 from public.contractor_bids b where b.project_id = projects.id and b.contractor_id = auth.uid())
  or exists (select 1 from public.awarded_projects ap where ap.project_id = projects.id and ap.contractor_id = auth.uid())
);
create policy projects_insert on public.projects for insert with check (homeowner_id = auth.uid());
create policy projects_update on public.projects for update using (
  homeowner_id = auth.uid() or public.is_admin()
);
create policy projects_delete on public.projects for delete using (
  homeowner_id = auth.uid() or public.is_admin()
);

-- Bids
create policy bids_select on public.contractor_bids for select using (
  public.is_admin()
  or contractor_id = auth.uid()
  or exists (select 1 from public.projects p where p.id = project_id and p.homeowner_id = auth.uid())
);
create policy bids_insert on public.contractor_bids for insert with check (contractor_id = auth.uid());
create policy bids_update on public.contractor_bids for update using (
  contractor_id = auth.uid() or public.is_admin()
);

-- Bid children
create policy bid_line_items_select on public.bid_line_items for select using (
  exists (select 1 from public.contractor_bids b where b.id = bid_id and (
    b.contractor_id = auth.uid() or public.is_admin()
    or exists (select 1 from public.projects p where p.id = b.project_id and p.homeowner_id = auth.uid())
  ))
);
create policy bid_line_items_all on public.bid_line_items for all using (
  exists (select 1 from public.contractor_bids b where b.id = bid_id and b.contractor_id = auth.uid())
);

create policy bid_milestones_select on public.bid_milestones for select using (
  exists (select 1 from public.contractor_bids b where b.id = bid_id and (
    b.contractor_id = auth.uid() or public.is_admin()
    or exists (select 1 from public.projects p where p.id = b.project_id and p.homeowner_id = auth.uid())
  ))
);
create policy bid_milestones_all on public.bid_milestones for all using (
  exists (select 1 from public.contractor_bids b where b.id = bid_id and b.contractor_id = auth.uid())
);

-- RFQs
create policy rfqs_select on public.rfqs for select using (
  public.is_admin()
  or contractor_id = auth.uid()
  or exists (select 1 from public.invited_suppliers i where i.rfq_id = rfqs.id and i.supplier_id = auth.uid())
  or exists (select 1 from public.projects p where p.id = project_id and p.homeowner_id = auth.uid())
);
create policy rfqs_insert on public.rfqs for insert with check (contractor_id = auth.uid());
create policy rfqs_update on public.rfqs for update using (contractor_id = auth.uid() or public.is_admin());

create policy invited_suppliers_select on public.invited_suppliers for select using (
  public.is_admin()
  or supplier_id = auth.uid()
  or exists (select 1 from public.rfqs r where r.id = rfq_id and r.contractor_id = auth.uid())
);
create policy invited_suppliers_update on public.invited_suppliers for update using (
  supplier_id = auth.uid() or public.is_admin()
);

-- Quotes
create policy quotes_select on public.supplier_quotes for select using (
  public.is_admin()
  or supplier_id = auth.uid()
  or exists (select 1 from public.rfqs r where r.id = rfq_id and r.contractor_id = auth.uid())
);
create policy quotes_insert on public.supplier_quotes for insert with check (supplier_id = auth.uid());
create policy quotes_update on public.supplier_quotes for update using (supplier_id = auth.uid() or public.is_admin());

-- Notifications
create policy notifications_select on public.notifications for select using (user_id = auth.uid());
create policy notifications_update on public.notifications for update using (user_id = auth.uid());

-- Companies (members + admin)
create policy companies_select on public.companies for select using (
  public.is_admin()
  or exists (select 1 from public.company_members m where m.company_id = companies.id and m.user_id = auth.uid())
);
create policy company_members_select on public.company_members for select using (
  user_id = auth.uid() or public.is_admin()
);

-- Role profiles
create policy homeowner_profiles_own on public.homeowner_profiles for all using (user_id = auth.uid());
create policy contractor_profiles_own on public.contractor_profiles for all using (user_id = auth.uid());
create policy supplier_profiles_own on public.supplier_profiles for all using (user_id = auth.uid());

-- SiteProof leads (admin + sales)
create policy siteproof_leads_admin on public.siteproof_leads for select using (
  public.is_admin()
  or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'siteproof_sales_admin')
);
create policy siteproof_handoffs_select on public.siteproof_handoffs for select using (
  public.is_admin()
  or exists (select 1 from public.awarded_projects ap where ap.id = awarded_project_id and ap.contractor_id = auth.uid())
);

-- Awarded projects
create policy awarded_projects_select on public.awarded_projects for select using (
  public.is_admin()
  or contractor_id = auth.uid()
  or homeowner_id = auth.uid()
);

-- Purchase orders
create policy po_select on public.purchase_orders for select using (
  public.is_admin()
  or contractor_id = auth.uid()
  or supplier_id = auth.uid()
);

-- Reviews (public read for marketplace)
create policy reviews_select on public.reviews for select using (true);
create policy reviews_insert on public.reviews for insert with check (reviewer_id = auth.uid());
