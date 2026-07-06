export function DemoBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-900">
      <strong>Demo mode</strong> — sample data only. Connect Supabase and set{" "}
      <code className="rounded bg-amber-100 px-1 text-xs">NEXT_PUBLIC_DEMO_MODE=false</code> for production.
    </div>
  );
}
