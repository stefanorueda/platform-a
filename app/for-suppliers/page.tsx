import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Package } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FOR_SUPPLIERS_HERO } from "@/lib/images";

export default function ForSuppliersPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-pa-card px-3 py-1 text-xs font-medium text-pa-info shadow-pa">
            <Package className="h-3.5 w-3.5" /> For suppliers
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">
            Connect with active residential projects
          </h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Receive RFQ invitations from contractors, submit digital quotes, and fulfill purchase orders — all tracked in one place.
          </p>
          <Button className="mt-8" size="lg" asChild>
            <Link href="/register">
              Join as a supplier <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-pa-lg">
            <Image
              src={FOR_SUPPLIERS_HERO}
              alt="Construction materials warehouse"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">Streamlined material sales</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "RFQ invitations", desc: "Get invited to quote on material needs from active residential builds." },
              { title: "Digital quotes & POs", desc: "Respond with structured quotes and convert wins into purchase orders." },
              { title: "Delivery tracking", desc: "Confirm shipments and invoices so contractors stay on schedule." },
            ].map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-pa-text-sec">{item.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold text-pa-text">Built for material vendors</h2>
        <p className="mt-3 max-w-2xl text-pa-text-sec">
          List your categories and delivery areas, then let contractors find you when projects need lumber, fixtures, finishes, and more.
        </p>
        <ul className="mt-6 space-y-2">
          {["Targeted RFQs by material category and region", "Transparent PO and invoice workflow", "Grow repeat business with verified contractors"].map((item) => (
            <li key={item} className="flex gap-2 text-sm text-pa-text-sec">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" />
              {item}
            </li>
          ))}
        </ul>
        <Button className="mt-8" variant="secondary" asChild>
          <Link href="/suppliers">Browse the supplier directory</Link>
        </Button>
      </section>

      <MarketingFooter />
    </div>
  );
}
