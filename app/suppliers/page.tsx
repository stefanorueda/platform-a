import Link from "next/link";
import { MapPin, Star, Truck } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { getDirectorySuppliers } from "@/server/actions/procurement";

export default async function SuppliersPage() {
  const suppliers = await getDirectorySuppliers();

  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">Supplier directory</h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Find material suppliers serving residential projects in your area.
          </p>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">Featured suppliers</h2>
          <p className="mt-2 text-pa-text-sec">{suppliers.length} active suppliers serving Texas contractors</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {suppliers.map((supplier) => (
              <Card key={supplier.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Avatar name={supplier.company_name} kind="company" size="lg" />
                    <Badge variant={supplier.verification_status === "verified" ? "success" : "default"}>
                      {supplier.verification_status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{supplier.company_name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {supplier.area}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-pa-text-sec">
                  <p>{supplier.specialty}</p>
                  <p className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-pa-warm text-pa-warm" /> {supplier.average_rating} · {supplier.review_count} reviews
                  </p>
                  {supplier.delivery_radius_miles && (
                    <p className="flex items-center gap-1">
                      <Truck className="h-4 w-4" /> {supplier.delivery_radius_miles} mi delivery radius
                    </p>
                  )}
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
