import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, FileText, HardHat, Shield } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITEPROOF_FIELD, SITEPROOF_HERO, SITEPROOF_INSPECTION } from "@/lib/images";

const HANDOFF_STEPS = [
  {
    icon: ClipboardCheck,
    title: "Award & procurement complete",
    desc: "Once a contractor is awarded and materials are sourced on BidProof, your project data is ready for operations.",
  },
  {
    icon: HardHat,
    title: "Activate SiteProof",
    desc: "Your project team gets access to SiteProof — the construction control room for day-to-day field work.",
  },
  {
    icon: FileText,
    title: "Run operations",
    desc: "Manage inspections, daily reports, punch lists, and stakeholder updates from one operations platform.",
  },
];

export default function SiteProofPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 scale-105">
          <Image
            src={SITEPROOF_HERO}
            alt=""
            fill
            className="object-cover blur-[3px]"
            priority
            sizes="100vw"
            aria-hidden
          />
        </div>
        <div className="absolute inset-0 bg-pa-bg/70 backdrop-blur-md" />
        <div className="absolute inset-0 bg-gradient-to-r from-pa-bg/95 via-pa-bg/88 to-pa-bg/75" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="max-w-2xl rounded-3xl border border-pa-border/50 bg-pa-card/85 p-8 shadow-pa-lg backdrop-blur-sm md:p-10">
            <p className="mb-4 text-sm font-medium text-pa-accent">Sister product</p>
            <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">
              BidProof hands off to SiteProof
            </h1>
            <p className="mt-4 text-lg text-pa-text-sec">
              BidProof is your friendly marketplace front door — find contractors, compare bids, and source materials. When construction starts, move into SiteProof for full project operations.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold text-pa-text">What is SiteProof?</h2>
        <p className="mt-4 max-w-3xl text-pa-text-sec">
          SiteProof is the construction operations platform where awarded projects live day to day. While BidProof handles discovery, bidding, and procurement, SiteProof is the control room for inspections, daily field reports, compliance documentation, and stakeholder communication once shovels hit dirt.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { title: "Inspections", desc: "Schedule, track, and document inspections with photo evidence and sign-offs.", image: SITEPROOF_INSPECTION },
            { title: "Daily reports", desc: "Capture weather, crew, progress, and issues from the field in real time.", image: SITEPROOF_FIELD },
            { title: "Project operations", desc: "Punch lists, change orders, and full visibility for owners and project teams.", image: SITEPROOF_HERO },
          ].map((item) => (
            <Card key={item.title} className="overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardHeader>
                <Shield className="h-6 w-6 text-pa-accent" />
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-pa-text-sec">{item.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">How the handoff works</h2>
          <p className="mt-3 max-w-2xl text-pa-text-sec">
            No duplicate data entry — project scope, awarded contractor, and procurement records flow from BidProof into SiteProof when you&apos;re ready to build.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {HANDOFF_STEPS.map((step, i) => (
              <Card key={step.title}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pa-accent text-sm font-bold text-pa-accent-fg">
                      {i + 1}
                    </span>
                    <step.icon className="h-5 w-5 text-pa-accent" />
                  </div>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-pa-text-sec">{step.desc}</CardContent>
              </Card>
            ))}
          </div>
          <Button className="mt-10" asChild>
            <Link href="/register">
              Start on BidProof <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
