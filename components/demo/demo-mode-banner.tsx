import { isDemoMode } from "@/lib/demo/config";
import { DemoBanner } from "@/components/demo/demo-banner";

export function DemoModeBanner() {
  if (!isDemoMode()) return null;
  return <DemoBanner />;
}
