"use client";

import { useState, useTransition } from "react";
import { AiPanel } from "@/components/shared/ai-panel";
import { runBidComparisonAi } from "@/server/actions/platform";

export function BidComparisonAi({ projectId }: { projectId: string }) {
  const [output, setOutput] = useState<Record<string, unknown> | null>(null);
  const [configured, setConfigured] = useState(true);
  const [pending, startTransition] = useTransition();

  function runAi() {
    startTransition(async () => {
      const result = await runBidComparisonAi(projectId);
      setConfigured(result.configured);
      if (result.output) setOutput(result.output);
    });
  }

  return (
    <AiPanel
      title="AI bid comparison"
      description="Summarize cheapest, best value, red flags, and follow-up questions."
      configured={configured}
      loading={pending}
      output={output}
      onRun={runAi}
    />
  );
}
