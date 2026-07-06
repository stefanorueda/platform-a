import Link from "next/link";
import { getSupplierRfqs } from "@/server/actions/procurement";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";

export default async function SupplierDashboardPage() {
  const invites = await getSupplierRfqs();
  const pending = invites.filter((i) => i.status === "invited");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Supplier dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-pa-border bg-pa-card p-6"><p className="text-sm text-pa-text-sec">RFQ invitations</p><p className="text-3xl font-bold">{invites.length}</p></div>
        <div className="rounded-2xl border border-pa-border bg-pa-card p-6"><p className="text-sm text-pa-text-sec">Pending response</p><p className="text-3xl font-bold">{pending.length}</p></div>
        <div className="rounded-2xl border border-pa-border bg-pa-card p-6"><p className="text-sm text-pa-text-sec">Quoted</p><p className="text-3xl font-bold">{invites.filter((i) => i.status === "quoted").length}</p></div>
      </div>
      <h2 className="text-lg font-semibold">Recent RFQs</h2>
      {!invites.length ? (
        <EmptyState title="No RFQ invitations" description="You'll be notified when contractors invite you to quote." />
      ) : (
        <div className="space-y-3">
          {invites.slice(0, 5).map((inv) => (
            <Link key={inv.id} href={`/supplier/rfqs/${inv.rfq_id}`} className="flex items-center justify-between rounded-xl border border-pa-border bg-pa-card p-4 hover:shadow-pa">
              <div>
                <p className="font-medium">{inv.rfqs?.title}</p>
                <p className="text-sm text-pa-text-sec">{inv.rfqs?.projects?.city}</p>
              </div>
              <Badge>{inv.status}</Badge>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
