-- Platform A development seed data
-- Marked with is_dev_seed = true on SiteProof leads
-- Run ONLY in development environments

-- Service categories
insert into public.service_categories (name, slug, description) values
  ('Kitchen Remodel', 'kitchen-remodel', 'Full or partial kitchen renovations'),
  ('Bathroom Remodel', 'bathroom-remodel', 'Bathroom upgrades and renovations'),
  ('Whole Home Renovation', 'whole-home', 'Major residential renovations'),
  ('New Build', 'new-build', 'Custom home construction')
on conflict (slug) do nothing;

-- Material categories
insert into public.material_categories (name, slug) values
  ('Lumber', 'lumber'),
  ('Plumbing', 'plumbing'),
  ('Electrical', 'electrical'),
  ('Flooring', 'flooring'),
  ('Roofing', 'roofing')
on conflict (slug) do nothing;

-- Note: User seed data requires auth.users entries.
-- Use Supabase dashboard or scripts to create test users, then run:
--
-- Example after creating users with known UUIDs:
-- UPDATE profiles SET role = 'homeowner', onboarding_status = 'completed' WHERE email = 'homeowner@dev.local';
-- UPDATE profiles SET role = 'contractor', onboarding_status = 'completed' WHERE email = 'contractor@dev.local';
-- UPDATE profiles SET role = 'supplier', onboarding_status = 'completed' WHERE email = 'supplier@dev.local';
-- UPDATE profiles SET role = 'admin', onboarding_status = 'completed' WHERE email = 'admin@dev.local';

-- Dev seed marker comment: all sample projects should include title prefix [DEV]
