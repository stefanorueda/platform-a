import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Hammer } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FOR_CONTRACTORS_HERO } from "@/lib/images";

export default function ForContractorsPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-pa-card px-3 py-1 text-xs font-medium text-pa-warm shadow-pa">
            <Hammer className="h-3.5 w-3.5" /> For contractors
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">
            Win more residential work, bid with confidence
          </h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Access qualified homeowner leads, submit professional bids, and manage material procurement — all in one workspace.
          </p>
          <Button className="mt-8" size="lg" asChild>
            <Link href="/register">
              Join as a contractor <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-pa-lg">
            <Image
              src={FOR_CONTRACTORS_HERO}
              alt="Contractor reviewing plans on a construction site"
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
          <h2 className="text-2xl font-bold text-pa-text">Your bid workspace</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Qualified leads", desc: "Browse residential projects matched to your service areas and specialties." },
              { title: "Professional proposals", desc: "Build detailed bids with line items, alternates, and clear timelines." },
              { title: "Integrated procurement", desc: "Send RFQs to suppliers and track purchase orders from award to delivery." },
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
        <h2 className="text-2xl font-bold text-pa-text">Grow your business</h2>
        <p className="mt-3 max-w-2xl text-pa-text-sec">
          Stand out with a verified profile, collect reviews, and move awarded projects into SiteProof for day-to-day operations.
        </p>
        <ul className="mt-6 space-y-2">
          {["Verification badge builds homeowner trust", "Bid templates save time on repeat scopes", "SiteProof handoff when construction starts"].map((item) => (
            <li key={item} className="flex gap-2 text-sm text-pa-text-sec">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" />
              {item}
            </li>
          ))}
        </ul>
        <Button className="mt-8" variant="secondary" asChild>
          <Link href="/contractors">Browse the contractor directory</Link>
        </Button>
      </section>

      <MarketingFooter />
    </div>
  );
}
