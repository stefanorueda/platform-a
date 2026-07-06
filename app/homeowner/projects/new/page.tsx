import { Suspense } from "react";
import NewProjectPage from "./new-project-client";

export default function Page() {
  return (
    <Suspense fallback={<p className="p-6">Loading…</p>}>
      <NewProjectPage />
    </Suspense>
  );
}
