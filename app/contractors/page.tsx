import Link from "next/link";
import { Hammer, MapPin, Star } from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PLACEHOLDER_CONTRACTORS = [
  { name: "Summit Build Co.", area: "Denver, CO", specialty: "Kitchen & bath remodels", rating: "4.9" },
  { name: "Oakline Construction", area: "Austin, TX", specialty: "Custom homes", rating: "4.8" },
  { name: "Harbor Renovations", area: "Seattle, WA", specialty: "Whole-home renovations", rating: "4.7" },
];

export default function ContractorsPage() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">Contractor directory</h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Browse verified residential contractors by service area and specialty. Full search and filters coming soon.
          </p>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">Featured contractors</h2>
          <p className="mt-2 text-pa-text-sec">Sample listings — connect with real profiles after launch.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PLACEHOLDER_CONTRACTORS.map((contractor) => (
              <Card key={contractor.name}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Hammer className="h-8 w-8 text-pa-warm" />
                    <Badge variant="success">Verified</Badge>
                  </div>
                  <CardTitle className="text-lg">{contractor.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {contractor.area}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-pa-text-sec">
                  <p>{contractor.specialty}</p>
                  <p className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-pa-warm text-pa-warm" /> {contractor.rating} rating
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-pa-text">Are you a contractor?</h2>
        <p className="mx-auto mt-3 max-w-lg text-pa-text-sec">
          Create a verified profile to appear in the directory and receive bid invitations from homeowners.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/for-contractors">Learn more for contractors</Link>
        </Button>
      </section>

      <MarketingFooter />
    </div>
  );
}
