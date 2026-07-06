import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Hammer, Home, Package, Shield, Sparkles } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HERO_IMAGE } from "@/lib/images";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      {/* Hero — solid text panel left, image right */}
      <section className="relative overflow-hidden bg-pa-bg">
        <div className="grid lg:grid-cols-2">
          <div className="relative z-10 flex items-center px-4 py-16 md:py-24 lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-pa-surface-0 px-3 py-1 text-xs font-medium text-pa-accent shadow-pa">
                <Sparkles className="h-3.5 w-3.5" /> Residential construction marketplace
              </p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-pa-text md:text-5xl lg:text-6xl">
                Find verified contractors, compare bids, source materials smarter
              </h1>
              <p className="mt-6 text-lg text-pa-text-sec md:text-xl">
                Find verified residential contractors, compare bids, source materials smarter, and move your project into SiteProof when construction starts.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/register">Post your project <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/for-contractors">I&apos;m a contractor</Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="relative hidden min-h-[420px] lg:block">
            <Image
              src={HERO_IMAGE}
              alt="Modern residential home"
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
          </div>
        </div>
        {/* Mobile: subtle image band below text */}
        <div className="relative h-48 lg:hidden">
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-pa-bg via-pa-bg/40 to-pa-bg/10" />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-pa-text">How it works</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-pa-text-sec">From project idea to construction operations in four clear steps.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {[
            { step: "1", title: "Post your project", desc: "Describe your remodel or build with our guided posting flow." },
            { step: "2", title: "Compare bids", desc: "Receive proposals from verified contractors and compare side by side." },
            { step: "3", title: "Award & procure", desc: "Your contractor sources materials through supplier RFQs and purchase orders." },
            { step: "4", title: "Move to SiteProof", desc: "When construction starts, hand off to SiteProof for full operations." },
          ].map((item) => (
            <Card key={item.step} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-pa-accent text-pa-accent-fg font-bold">{item.step}</div>
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent><CardDescription>{item.desc}</CardDescription></CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Home className="h-8 w-8 text-pa-accent" />
                <CardTitle>Homeowner benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-pa-text-sec">
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Verified contractor marketplace</p>
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Transparent bid comparison</p>
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> AI-assisted scope and bid insights</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Hammer className="h-8 w-8 text-pa-warm" />
                <CardTitle>Contractor benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-pa-text-sec">
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Qualified residential leads</p>
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Professional bid workspace</p>
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Integrated material procurement</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Package className="h-8 w-8 text-pa-info" />
                <CardTitle>Supplier benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-pa-text-sec">
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> RFQ invitations from active projects</p>
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Digital quotes and POs</p>
                <p className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Delivery and invoice tracking</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SiteProof */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl border border-pa-border bg-gradient-to-r from-pa-card to-pa-accent-muted/20 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-pa-text md:text-3xl">Built to hand off to SiteProof</h2>
          <p className="mt-4 max-w-2xl text-pa-text-sec">
            BidProof is your friendly marketplace front door. When a project is awarded and materials are sourced, move into SiteProof — the construction control room for inspections, daily reports, and full project operations.
          </p>
          <Button className="mt-6" variant="secondary" asChild>
            <Link href="/siteproof">Learn about SiteProof <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <Shield className="mx-auto h-10 w-10 text-pa-accent" />
          <h2 className="mt-4 text-2xl font-bold">Marketplace trust</h2>
          <p className="mx-auto mt-3 max-w-xl text-pa-text-sec">
            Verification workflows, reviews, audit trails, and transparent procurement — designed for residential homeowners who deserve confidence in their build team.
          </p>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold">Simple pricing preview</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { name: "Homeowners", price: "Free", desc: "Post projects and compare bids" },
            { name: "Contractors", price: "From $49/mo", desc: "Bid on projects and manage procurement" },
            { name: "Suppliers", price: "From $29/mo", desc: "Respond to RFQs and fulfill POs" },
          ].map((plan) => (
            <Card key={plan.name}>
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <p className="text-2xl font-bold text-pa-accent">{plan.price}</p>
              </CardHeader>
              <CardContent><CardDescription>{plan.desc}</CardDescription></CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button variant="link" asChild><Link href="/pricing">View full pricing</Link></Button>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl bg-pa-accent px-8 py-12 text-center text-pa-accent-fg md:px-16">
          <h2 className="text-2xl font-bold md:text-3xl">Ready to start your project?</h2>
          <p className="mx-auto mt-3 max-w-lg opacity-90">Join homeowners, contractors, and suppliers building smarter residential projects.</p>
          <Button size="lg" variant="secondary" className="mt-8" asChild>
            <Link href="/register">Create free account</Link>
          </Button>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
