import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const PLANS = [
  {
    name: "Homeowners",
    price: "Free",
    period: "forever",
    desc: "Post projects and compare bids from verified contractors.",
    features: ["Unlimited project posts", "Bid comparison tools", "AI scope insights", "SiteProof handoff"],
  },
  {
    name: "Contractors",
    price: "$49",
    period: "/month",
    desc: "Bid on residential projects and manage material procurement.",
    features: ["Qualified lead access", "Professional bid workspace", "Supplier RFQ tools", "Verified profile badge"],
    highlighted: true,
  },
  {
    name: "Suppliers",
    price: "$29",
    period: "/month",
    desc: "Respond to RFQs and fulfill purchase orders digitally.",
    features: ["RFQ invitations", "Digital quotes & POs", "Delivery tracking", "Invoice management"],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">Simple, transparent pricing</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pa-text-sec">
          Homeowners post for free. Contractors and suppliers pay monthly for marketplace access and tools.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={plan.highlighted ? "border-pa-accent shadow-pa-lg" : undefined}
            >
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <p className="text-3xl font-bold text-pa-accent">
                  {plan.price}
                  <span className="text-base font-normal text-pa-text-sec">{plan.period}</span>
                </p>
                <CardDescription>{plan.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-pa-text-sec">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full" variant={plan.highlighted ? "default" : "secondary"} asChild>
                  <Link href="/register">Get started</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-2xl font-bold text-pa-text">Questions about pricing?</h2>
          <p className="mx-auto mt-3 max-w-lg text-pa-text-sec">
            Enterprise and volume plans for larger contractor firms and supplier networks are available on request.
          </p>
          <Button className="mt-6" variant="link" asChild>
            <Link href="/contact">Contact sales</Link>
          </Button>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
