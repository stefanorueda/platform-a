import Link from "next/link";
import { ArrowRight, Package, FileText, Truck } from "lucide-react";
import { ActivityFeed } from "@/components/marketplace/activity-feed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { getMarketplaceActivity } from "@/server/actions/projects";
import {
  getSupplierRfqs,
  getSupplierQuotes,
  getSupplierPurchaseOrders,
} from "@/server/actions/procurement";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function SupplierDashboardPage() {
  const [invites, quotes, purchaseOrders, activity] = await Promise.all([
    getSupplierRfqs(),
    getSupplierQuotes(),
    getSupplierPurchaseOrders(),
    getMarketplaceActivity(4),
  ]);

  const pending = invites.filter((i) => i.status === "invited");
  const submittedQuotes = quotes.filter(
    (q) => !["draft", "rejected", "expired"].includes(q.status)
  );
  const activePos = purchaseOrders.filter(
    (p) => !["cancelled", "paid"].includes(p.status)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Supplier dashboard</h1>
        <p className="text-pa-text-sec">
          Respond to RFQs, manage quotes, and fulfill purchase orders.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">RFQ invitations</p>
            <p className="text-3xl font-bold">{invites.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Pending response</p>
            <p className="text-3xl font-bold">{pending.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Quotes submitted</p>
            <p className="text-3xl font-bold">{submittedQuotes.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-pa-text-sec">Active POs</p>
            <p className="text-3xl font-bold">{activePos.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">RFQ invitations</h2>
            <Button variant="link" size="sm" asChild>
              <Link href="/supplier/rfqs">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          {!invites.length ? (
            <EmptyState
              title="No RFQ invitations"
              description="You'll be notified when contractors invite you to quote."
            />
          ) : (
            <div className="divide-y divide-pa-border rounded-2xl border border-pa-border bg-pa-card">
              {invites.slice(0, 5).map((inv) => (
                <Link
                  key={inv.id}
                  href={`/supplier/rfqs/${inv.rfq_id}`}
                  className="flex items-center justify-between gap-4 p-4 hover:bg-pa-surface-0 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {(inv as { rfqs?: { title?: string } }).rfqs?.title ?? "RFQ"}
                    </p>
                    <p className="text-sm text-pa-text-sec">
                      {(inv as { rfqs?: { projects?: { city?: string } } }).rfqs?.projects?.city}
                    </p>
                  </div>
                  <Badge>{inv.status}</Badge>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Quote pipeline</h2>
            <Button variant="link" size="sm" asChild>
              <Link href="/supplier/quotes">All quotes</Link>
            </Button>
          </div>
          <div className="divide-y divide-pa-border rounded-2xl border border-pa-border bg-pa-card">
            {submittedQuotes.slice(0, 5).map((quote) => (
              <Link
                key={quote.id}
                href={`/supplier/quotes/${quote.id}`}
                className="flex items-center justify-between gap-4 p-4 hover:bg-pa-surface-0 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-medium truncate">
                    Quote #{quote.id.slice(-4)}
                  </p>
                  <p className="text-sm text-pa-text-sec">
                    {formatCurrency(quote.total_amount)}
                  </p>
                </div>
                <Badge>{quote.status}</Badge>
              </Link>
            ))}
            {submittedQuotes.length === 0 && (
              <div className="p-6 text-sm text-pa-text-sec">
                No quotes yet. Respond to an RFQ to get started.
              </div>
            )}
          </div>
        </div>
      </div>

      {activePos.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent purchase orders</h2>
            <Button variant="link" size="sm" asChild>
              <Link href="/supplier/purchase-orders">View all</Link>
            </Button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {activePos.slice(0, 4).map((po) => (
              <Link
                key={po.id}
                href={`/supplier/purchase-orders`}
                className="flex items-center gap-3 rounded-xl border border-pa-border bg-pa-card p-4 hover:shadow-pa transition-shadow"
              >
                <Package className="h-8 w-8 text-pa-accent" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{po.po_number}</p>
                  <p className="text-sm text-pa-text-sec">
                    {formatCurrency(po.total_amount)} · {formatDate(po.created_at)}
                  </p>
                </div>
                <Badge>{po.status}</Badge>
              </Link>
            ))}
          </div>
        </div>
      )}

      <ActivityFeed items={activity} title="Marketplace pulse" compact />

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/supplier/rfqs">
          <Card className="hover:shadow-pa-lg transition-shadow">
            <CardContent className="flex items-center gap-3 p-6">
              <FileText className="h-8 w-8 text-pa-accent" />
              <div>
                <p className="font-semibold">RFQ invitations</p>
                <p className="text-sm text-pa-text-sec">{pending.length} pending</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/supplier/quotes">
          <Card className="hover:shadow-pa-lg transition-shadow">
            <CardContent className="flex items-center gap-3 p-6">
              <Package className="h-8 w-8 text-pa-warm" />
              <div>
                <p className="font-semibold">My quotes</p>
                <p className="text-sm text-pa-text-sec">{submittedQuotes.length} submitted</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/supplier/deliveries">
          <Card className="hover:shadow-pa-lg transition-shadow">
            <CardContent className="flex items-center gap-3 p-6">
              <Truck className="h-8 w-8 text-pa-success" />
              <div>
                <p className="font-semibold">Deliveries</p>
                <p className="text-sm text-pa-text-sec">Track fulfillment</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
