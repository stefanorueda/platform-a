"use client";

import { useState, useTransition } from "react";
import { AiPanel } from "@/components/shared/ai-panel";
import { runProjectScopeAi } from "@/server/actions/platform";

export function ProjectScopeAi() {
  const [output, setOutput] = useState<Record<string, unknown> | null>(null);
  const [configured, setConfigured] = useState(true);
  const [pending, startTransition] = useTransition();

  function runAi() {
    const desc = (document.getElementById("description") as HTMLTextAreaElement)?.value;
    const type = (document.getElementById("project_type") as HTMLSelectElement)?.value;
    if (!desc) return;

    startTransition(async () => {
      const result = await runProjectScopeAi(desc, type);
      setConfigured(result.configured);
      if (result.output) setOutput(result.output);
    });
  }

  return (
    <AiPanel
      title="AI scope helper"
      description="Get a cleaner scope, missing questions, and risk notes from your description."
      configured={configured}
      loading={pending}
      output={output}
      onRun={runAi}
    />
  );
}
