import "server-only";

import { getAiConfig } from "@/lib/env/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface AiRequest {
  promptType: string;
  contextType: string;
  contextId?: string;
  input: Record<string, unknown>;
}

export interface AiResponse {
  success: boolean;
  configured: boolean;
  output?: Record<string, unknown>;
  message?: string;
}

async function callOpenAi(system: string, user: string): Promise<string> {
  const { apiKey } = getAiConfig();
  if (!apiKey) throw new Error("AI not configured");

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) throw new Error(`OpenAI error: ${res.status}`);
  const data = await res.json();
  return data.choices[0]?.message?.content ?? "{}";
}

async function callAnthropic(system: string, user: string): Promise<string> {
  const { apiKey } = getAiConfig();
  if (!apiKey) throw new Error("AI not configured");

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-3-5-haiku-20241022",
      max_tokens: 2048,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });

  if (!res.ok) throw new Error(`Anthropic error: ${res.status}`);
  const data = await res.json();
  const text = data.content?.[0]?.text ?? "{}";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  return jsonMatch ? jsonMatch[0] : text;
}

const PROMPTS: Record<string, { system: string; buildUser: (input: Record<string, unknown>) => string }> = {
  project_scope_helper: {
    system: `You are a residential construction scope assistant. Return JSON with keys:
cleaned_scope, missing_questions (array), suggested_categories (array), risk_notes (array), contractor_questions (array).`,
    buildUser: (input) =>
      `Project description:\n${input.description}\n\nProject type: ${input.project_type ?? "unknown"}`,
  },
  bid_comparison: {
    system: `You are a bid comparison assistant for homeowners. Return JSON with keys:
cheapest_bid_id, best_value_bid_id, fastest_bid_id, most_complete_bid_id,
missing_details (array), red_flags (array), follow_up_questions (array), summary.`,
    buildUser: (input) => `Compare these bids:\n${JSON.stringify(input.bids, null, 2)}`,
  },
  quote_comparison: {
    system: `You are a supplier quote comparison assistant. Return JSON with keys:
best_value_quote_id, missing_line_items (array), unit_differences (array),
expensive_items (array), availability_issues (array), delivery_risks (array), summary.`,
    buildUser: (input) => `Compare these quotes:\n${JSON.stringify(input.quotes, null, 2)}`,
  },
};

export async function runAiAssistant(request: AiRequest): Promise<AiResponse> {
  const config = getAiConfig();

  if (!config.isConfigured) {
    return {
      success: false,
      configured: false,
      message: "AI assistant is not configured. Add AI_API_KEY to enable smart suggestions.",
    };
  }

  const prompt = PROMPTS[request.promptType];
  if (!prompt) {
    return { success: false, configured: true, message: "Unknown prompt type" };
  }

  try {
    const userMessage = prompt.buildUser(request.input);
    const raw =
      config.provider === "anthropic"
        ? await callAnthropic(prompt.system, userMessage)
        : await callOpenAi(prompt.system, userMessage);

    const output = JSON.parse(raw) as Record<string, unknown>;

    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("ai_outputs").insert({
        user_id: user.id,
        context_type: request.contextType,
        context_id: request.contextId,
        prompt_type: request.promptType,
        input_summary: userMessage.slice(0, 500),
        output,
        provider: config.provider,
      });
    }

    return { success: true, configured: true, output };
  } catch (err) {
    return {
      success: false,
      configured: true,
      message: err instanceof Error ? err.message : "AI request failed",
    };
  }
}
