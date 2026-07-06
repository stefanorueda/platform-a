"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { acceptQuoteAndCreatePo } from "@/server/actions/procurement";

export function AcceptQuoteButton({ quoteId }: { quoteId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      size="sm"
      className="mt-2"
      disabled={pending}
      onClick={() => startTransition(async () => { await acceptQuoteAndCreatePo(quoteId); })}
    >
      {pending ? "Creating PO…" : "Accept & create PO"}
    </Button>
  );
}
