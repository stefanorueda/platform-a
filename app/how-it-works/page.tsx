import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const STEPS = [
  {
    step: "1",
    title: "Post your project",
    desc: "Describe your remodel or new build with our guided posting flow. Add photos, scope details, and timeline expectations.",
  },
  {
    step: "2",
    title: "Compare bids",
    desc: "Receive proposals from verified contractors. Review line items side by side and ask clarifying questions before you decide.",
  },
  {
    step: "3",
    title: "Award & procure",
    desc: "Your contractor sources materials through supplier RFQs and purchase orders — transparent pricing from bid to build.",
  },
  {
    step: "4",
    title: "Move to SiteProof",
    desc: "When construction starts, hand off to SiteProof for inspections, daily reports, and full project operations.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">How Platform A works</h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            From project idea to construction operations — a clear path for homeowners, contractors, and suppliers.
          </p>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold text-pa-text">Four steps to a smarter build</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <Card key={item.step}>
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pa-accent text-sm font-bold text-pa-accent-fg">
                    {item.step}
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold text-pa-text">Why homeowners choose us</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            "Verified contractor marketplace with license and review checks",
            "Transparent bid comparison with AI-assisted scope insights",
            "Integrated material procurement so nothing falls through the cracks",
            "Seamless handoff to SiteProof when shovels hit dirt",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-pa-text-sec">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-pa-success" />
              {item}
            </li>
          ))}
        </ul>
        <Button className="mt-8" asChild>
          <Link href="/register">
            Get started <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </section>

      <MarketingFooter />
    </div>
  );
}
