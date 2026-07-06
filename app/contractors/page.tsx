import Link from "next/link";
import { MarketingNav, MarketingFooter } from "@/components/layout/marketing";
import { ContractorCard } from "@/components/marketplace/contractor-card";
import { Button } from "@/components/ui/button";
import { getDirectoryContractors } from "@/server/actions/procurement";

export default async function ContractorsPage() {
  const contractors = await getDirectoryContractors();

  return (
    <div className="min-h-screen bg-pa-bg">
      <MarketingNav />

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-pa-text md:text-5xl">
            Contractor directory
          </h1>
          <p className="mt-4 text-lg text-pa-text-sec">
            Browse verified residential contractors by service area and specialty.
          </p>
        </div>
      </section>

      <section className="bg-pa-surface-0 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-pa-text">Featured contractors</h2>
          <p className="mt-2 text-pa-text-sec">
            {contractors.length} verified contractors in Central Texas
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {contractors.map((contractor) => (
              <ContractorCard key={contractor.id} contractor={contractor} />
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
