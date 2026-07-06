import Link from "next/link";
import { MapPin, Package, Truck } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PLACEHOLDER_SUPPLIERS = [
  { name: "Pacific Lumber Supply", area: "Portland, OR", categories: "Lumber, framing, decking", delivery: "50 mi radius" },
  { name: "Metro Tile & Stone", area: "Chicago, IL", categories: "Tile, stone, grout", delivery: "Regional" },
  { name: "Coastal Fixtures Co.", area: "Miami, FL", categories: "Plumbing, lighting, hardware", delivery: "Statewide" },
];

export default function SuppliersPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">Supplier directory</h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Find material suppliers serving residential projects in your area. Full catalog search coming soon.
          </p>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">Featured suppliers</h2>
          <p className="mt-2 text-pa-text-sec">Sample listings — connect with real vendors after launch.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PLACEHOLDER_SUPPLIERS.map((supplier) => (
              <Card key={supplier.name}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Package className="h-8 w-8 text-pa-info" />
                    <Badge variant="accent">Active</Badge>
                  </div>
                  <CardTitle className="text-lg">{supplier.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {supplier.area}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-pa-text-sec">
                  <p>{supplier.categories}</p>
                  <p className="flex items-center gap-1">
                    <Truck className="h-4 w-4" /> {supplier.delivery}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-pa-text">Are you a supplier?</h2>
        <p className="mx-auto mt-3 max-w-lg text-pa-text-sec">
          List your material categories and delivery areas to receive RFQ invitations from contractors.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/for-suppliers">Learn more for suppliers</Link>
        </Button>
      </section>

      <MarketingFooter />
    </div>
  );
}
