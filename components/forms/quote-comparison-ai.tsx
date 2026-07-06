"use client";

import { useState, useTransition } from "react";
import { AiPanel } from "@/components/shared/ai-panel";
import { runQuoteComparisonAi } from "@/server/actions/platform";

export function QuoteComparisonAi({ rfqId }: { rfqId: string }) {
  const [output, setOutput] = useState<Record<string, unknown> | null>(null);
  const [configured, setConfigured] = useState(true);
  const [pending, startTransition] = useTransition();

  return (
    <AiPanel
      title="AI quote comparison"
      description="Detect missing items, delivery risks, and best value supplier."
      configured={configured}
      loading={pending}
      output={output}
      onRun={() => startTransition(async () => {
        const result = await runQuoteComparisonAi(rfqId);
        setConfigured(result.configured);
        if (result.output) setOutput(result.output);
      })}
    />
  );
}
