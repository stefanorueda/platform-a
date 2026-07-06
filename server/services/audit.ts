import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function createAuditLog(params: {
  actorId: string | null;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  companyId?: string;
}) {
  const supabase = await createServerSupabaseClient();
  await supabase.from("audit_logs").insert({
    actor_id: params.actorId,
    action: params.action,
    entity_type: params.entityType,
    entity_id: params.entityId,
    metadata: params.metadata ?? {},
    company_id: params.companyId,
  });
}

export async function createNotification(params: {
  userId: string;
  type: string;
  title: string;
  body?: string;
  link?: string;
  contextType?: string;
  contextId?: string;
}) {
  const supabase = await createServerSupabaseClient();
  await supabase.from("notifications").insert({
    user_id: params.userId,
    type: params.type,
    title: params.title,
    body: params.body,
    link: params.link,
    context_type: params.contextType,
    context_id: params.contextId,
  });
}

export function calculateLeadScore(params: {
  projectValue: number;
  milestoneCount: number;
  contractorAwardCount: number;
  rfqCount: number;
  wantsProgressTracking: boolean;
  timelineDays: number | null;
}): number {
  let score = 0;
  if (params.projectValue >= 100000) score += 30;
  else if (params.projectValue >= 50000) score += 20;
  else if (params.projectValue >= 25000) score += 10;

  score += Math.min(params.milestoneCount * 5, 20);
  score += Math.min(params.contractorAwardCount * 5, 15);
  score += Math.min(params.rfqCount * 5, 15);
  if (params.wantsProgressTracking) score += 10;
  if (params.timelineDays && params.timelineDays > 90) score += 10;

  return Math.min(score, 100);
}
