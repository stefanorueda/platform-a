import Link from "next/link";
import { BookOpen, MessageCircle, Search } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TOPICS = [
  { title: "Getting started", items: ["Creating an account", "Posting your first project", "Choosing your role"] },
  { title: "Bidding & awards", items: ["How contractors submit bids", "Comparing proposals", "Awarding a project"] },
  { title: "Procurement", items: ["Sending supplier RFQs", "Managing purchase orders", "Tracking deliveries"] },
];

const FAQ = [
  { q: "Is Platform A free for homeowners?", a: "Yes — posting projects and comparing bids is always free for homeowners." },
  { q: "How does contractor verification work?", a: "We verify licenses, insurance, and reviews before contractors appear in the marketplace." },
  { q: "What is SiteProof?", a: "SiteProof is our sister operations platform for inspections, daily reports, and project management after construction starts." },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">Help center</h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Guides and answers for homeowners, contractors, and suppliers using Platform A.
          </p>
          <div className="relative mt-8">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pa-muted" />
            <input
              type="search"
              placeholder="Search help articles..."
              className="h-11 w-full rounded-xl border border-pa-border bg-pa-card pl-10 pr-4 text-sm text-pa-text placeholder:text-pa-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pa-accent"
              disabled
            />
          </div>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">Browse by topic</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TOPICS.map((topic) => (
              <Card key={topic.title}>
                <CardHeader>
                  <BookOpen className="h-6 w-6 text-pa-accent" />
                  <CardTitle className="text-base">{topic.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-pa-text-sec">
                    {topic.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold text-pa-text">Frequently asked questions</h2>
        <div className="mt-8 space-y-6">
          {FAQ.map((item) => (
            <div key={item.q} className="rounded-2xl border border-pa-border bg-pa-card p-6">
              <h3 className="font-semibold text-pa-text">{item.q}</h3>
              <p className="mt-2 text-sm text-pa-text-sec">{item.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex items-center gap-3 rounded-2xl border border-pa-border bg-pa-accent-muted/20 p-6">
          <MessageCircle className="h-8 w-8 shrink-0 text-pa-accent" />
          <div>
            <p className="font-medium text-pa-text">Still need help?</p>
            <p className="text-sm text-pa-text-sec">Our support team is here for account and project questions.</p>
          </div>
          <Button className="ml-auto shrink-0" variant="secondary" asChild>
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
