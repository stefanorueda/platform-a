import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Hammer, Home, Package, Sparkles, Star } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { ActivityFeed } from "@/components/marketplace/activity-feed";
import { ContractorCard } from "@/components/marketplace/contractor-card";
import { MarketplaceSearch } from "@/components/marketplace/marketplace-search";
import { ProjectCard } from "@/components/marketplace/project-card";
import { StatBar } from "@/components/marketplace/stat-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HERO_IMAGE } from "@/lib/images";
import {
  getFeaturedReviews,
  getMarketplaceActivity,
  getMarketplaceStats,
  getPublishedProjectsWithStats,
} from "@/server/actions/projects";
import { getDirectoryContractors } from "@/server/actions/procurement";

export default async function HomePage() {
  const [stats, projects, contractors, activity, reviews] = await Promise.all([
    getMarketplaceStats(),
    getPublishedProjectsWithStats(),
    getDirectoryContractors(),
    getMarketplaceActivity(6),
    getFeaturedReviews(2),
  ]);

  const topContractors = [...contractors]
    .sort((a, b) => b.average_rating - a.average_rating)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-pa-bg">
        <div className="grid lg:grid-cols-2">
          <div className="relative z-10 flex items-center px-4 py-16 md:py-24 lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-pa-surface-0 px-3 py-1 text-xs font-medium text-pa-accent shadow-pa">
                <Sparkles className="h-3.5 w-3.5" /> Live marketplace · {stats.open_projects} open projects
              </p>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-pa-text md:text-5xl lg:text-6xl">
                Find verified contractors, compare bids, source materials smarter
              </h1>
              <p className="mt-6 text-lg text-pa-text-sec md:text-xl">
                Browse open residential projects, connect with verified pros, and move into SiteProof when construction starts.
              </p>
              <div className="mt-8 space-y-4">
                <MarketplaceSearch />
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" asChild>
                    <Link href="/register">
                      Post your project <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/for-contractors">I&apos;m a contractor</Link>
                  </Button>
                </div>
                <StatBar stats={stats} />
              </div>
            </div>
          </div>
          <div className="relative hidden min-h-[520px] lg:block">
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

      {/* Open projects */}
      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-pa-text">Open projects right now</h2>
              <p className="mt-2 text-pa-text-sec">
                Real residential remodels and builds accepting bids across Central Texas
              </p>
            </div>
            <Button variant="secondary" asChild>
              <Link href="/projects">
                Browse all projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Top contractors */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-pa-text">Top-rated contractors</h2>
            <p className="mt-2 text-pa-text-sec">
              Verified residential pros with reviews from real homeowners
            </p>
          </div>
          <Button variant="link" asChild>
            <Link href="/contractors">View all contractors</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {topContractors.map((contractor) => (
            <ContractorCard key={contractor.id} contractor={contractor} href="/contractors" />
          ))}
        </div>
      </section>

      {/* Activity + reviews */}
      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-2">
            <ActivityFeed items={activity} title="Recent marketplace activity" />
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-pa-text">What homeowners are saying</h3>
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-1 text-pa-warm">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-pa-warm" />
                      ))}
                    </div>
                    <CardTitle className="text-base">{review.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-pa-text-sec">
                      &ldquo;{review.comment}&rdquo;
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-pa-text">How it works</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-pa-text-sec">
          From project idea to construction operations in four clear steps.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {[
            { step: "1", title: "Post your project", desc: "Describe your remodel or build with our guided posting flow." },
            { step: "2", title: "Compare bids", desc: "Receive proposals from verified contractors and compare side by side." },
            { step: "3", title: "Award & procure", desc: "Your contractor sources materials through supplier RFQs and purchase orders." },
            { step: "4", title: "Move to SiteProof", desc: "When construction starts, hand off to SiteProof for full operations." },
          ].map((item) => (
            <Card key={item.step} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-pa-accent text-pa-accent-fg font-bold">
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
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Verified contractor marketplace
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Transparent bid comparison
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> AI-assisted scope and bid insights
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Hammer className="h-8 w-8 text-pa-warm" />
                <CardTitle>Contractor benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-pa-text-sec">
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Qualified residential leads
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Professional bid workspace
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Integrated material procurement
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Package className="h-8 w-8 text-pa-info" />
                <CardTitle>Supplier benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-pa-text-sec">
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> RFQ invitations from active projects
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Digital quotes and POs
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pa-success" /> Delivery and invoice tracking
                </p>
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
            <Link href="/siteproof">
              Learn about SiteProof <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl bg-pa-accent px-8 py-12 text-center text-pa-accent-fg md:px-16">
          <h2 className="text-2xl font-bold md:text-3xl">Ready to start your project?</h2>
          <p className="mx-auto mt-3 max-w-lg opacity-90">
            Join homeowners, contractors, and suppliers building smarter residential projects.
          </p>
          <Button size="lg" variant="secondary" className="mt-8" asChild>
            <Link href="/register">Create free account</Link>
          </Button>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
