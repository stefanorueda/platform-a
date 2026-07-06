# Platform A (bidproof)

Residential construction bidding and procurement marketplace — sister product to SiteProof.

## Stack

- Next.js 14 App Router, TypeScript
- Supabase Auth, Postgres, Storage
- Tailwind CSS, Shadcn-style components
- React Hook Form, Zod, Server Actions

## Setup

1. Copy environment variables:

```bash
cp .env.local.example .env.local
```

2. Create a Supabase project and apply the schema:

```bash
# SQL editor or Supabase CLI
supabase db push
```

3. Install and run:

```bash
npm install
npm run dev
```

4. Optional: enable AI assistants

```bash
AI_API_KEY=sk-...
AI_PROVIDER=openai  # or anthropic
```

5. Optional: SiteProof API handoff

```bash
SITEPROOF_API_URL=https://your-siteproof-api
```

Without API keys, AI panels show a clean disabled state. SiteProof handoff creates a local record with status `ready` — no fake API success.

## Architecture

```
app/           → Routes (public, auth, role dashboards)
components/    → UI, layouts, forms
lib/           → Supabase, auth, AI, validations
server/        → Server actions, services
types/         → Domain types and enums
supabase/      → Migrations and seed data
```

## Core flows

1. Register → role onboarding → role dashboard
2. Homeowner posts project (multi-step) → publish
3. Contractor discovers projects → submits bid
4. Homeowner compares bids → awards contractor
5. SiteProof lead auto-created on award
6. Contractor creates RFQ → invites suppliers
7. Supplier submits quote → contractor accepts → PO created
8. Delivery and invoice tracking
9. SiteProof handoff packages project data

## Design

Platform A shares typography and component quality with SiteProof (Space Grotesk, Inter) but uses a warmer, residential marketplace identity — light-first, approachable homeowner UX, discovery-focused contractor/supplier dashboards.

## Development seed

See `supabase/seed.sql`. Create test users in Supabase Auth, assign roles via `profiles`, then seed projects with `[DEV]` prefix.
