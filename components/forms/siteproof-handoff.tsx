"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { createSiteProofHandoff } from "@/server/actions/platform";

export function SiteProofHandoffButton({ awardedProjectId }: { awardedProjectId: string }) {
  const [result, setResult] = useState<{ status?: string; errorMessage?: string | null } | null>(null);
  const [pending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      const res = await createSiteProofHandoff(awardedProjectId);
      if ("error" in res && res.error) return;
      setResult({ status: res.status, errorMessage: res.errorMessage ?? null });
    });
  }

  return (
    <div>
      <Button onClick={handleClick} disabled={pending} variant="warm">
        {pending ? "Preparing…" : "Create SiteProof Project"}
      </Button>
      {result && (
        <p className="mt-2 text-xs text-pa-text-sec">
          Handoff status: <strong>{result.status}</strong>
          {result.errorMessage && ` — ${result.errorMessage}`}
          {result.status === "ready" && " — Record saved. Connect SITEPROOF_API_URL to submit."}
        </p>
      )}
    </div>
  );
}
