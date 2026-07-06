import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Home, Shield } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FOR_HOMEOWNERS_HERO } from "@/lib/images";

export default function ForHomeownersPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-pa-card px-3 py-1 text-xs font-medium text-pa-accent shadow-pa">
            <Home className="h-3.5 w-3.5" /> For homeowners
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">
            Build with confidence, not guesswork
          </h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Post your residential project, compare verified contractor bids, and stay in control from planning through construction.
          </p>
          <Button className="mt-8" size="lg" asChild>
            <Link href="/register">
              Post your project <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-pa-lg">
            <Image
              src={FOR_HOMEOWNERS_HERO}
              alt="Beautiful renovated home interior"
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
          <h2 className="text-2xl font-bold text-pa-text">Everything you need in one place</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Verified contractors", desc: "Browse profiles with licenses, reviews, and project history." },
              { title: "Side-by-side bids", desc: "Compare proposals clearly — scope, timeline, and price." },
              { title: "Material visibility", desc: "See how your contractor sources materials through supplier RFQs." },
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
        <div className="flex items-start gap-4">
          <Shield className="h-10 w-10 shrink-0 text-pa-accent" />
          <div>
            <h2 className="text-2xl font-bold text-pa-text">Free to post, built for trust</h2>
            <p className="mt-3 max-w-2xl text-pa-text-sec">
              Homeowners pay nothing to post projects and compare bids. Verification workflows, audit trails, and transparent procurement keep your build on track.
            </p>
            <ul className="mt-6 space-y-2">
              {["No cost to post projects", "AI-assisted scope and bid insights", "Hand off to SiteProof when construction starts"].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-pa-text-sec">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
