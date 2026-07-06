import Link from "next/link";
import { Search, FileText, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getPublishedProjects } from "@/server/actions/projects";
import { getContractorBids } from "@/server/actions/bids";
import { getAwardedProjects } from "@/server/actions/procurement";

export default async function ContractorDashboardPage() {
  const [projects, bids, awarded] = await Promise.all([
    getPublishedProjects(),
    getContractorBids(),
    getAwardedProjects(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Contractor dashboard</h1>
        <p className="text-pa-text-sec">Discover projects, manage bids, and procure materials.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="p-6"><p className="text-sm text-pa-text-sec">Open projects</p><p className="text-3xl font-bold">{projects.length}</p></CardContent></Card>
        <Card><CardContent className="p-6"><p className="text-sm text-pa-text-sec">Active bids</p><p className="text-3xl font-bold">{bids.filter((b) => !["withdrawn", "rejected"].includes(b.status)).length}</p></CardContent></Card>
        <Card><CardContent className="p-6"><p className="text-sm text-pa-text-sec">Awarded</p><p className="text-3xl font-bold">{awarded.length}</p></CardContent></Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/contractor/projects"><Card className="hover:shadow-pa-lg transition-shadow"><CardContent className="flex items-center gap-3 p-6"><Search className="h-8 w-8 text-pa-accent" /><div><p className="font-semibold">Discover projects</p></div></CardContent></Card></Link>
        <Link href="/contractor/bids"><Card className="hover:shadow-pa-lg transition-shadow"><CardContent className="flex items-center gap-3 p-6"><FileText className="h-8 w-8 text-pa-warm" /><div><p className="font-semibold">My bids</p></div></CardContent></Card></Link>
        <Link href="/contractor/awarded"><Card className="hover:shadow-pa-lg transition-shadow"><CardContent className="flex items-center gap-3 p-6"><Trophy className="h-8 w-8 text-pa-success" /><div><p className="font-semibold">Awarded projects</p></div></CardContent></Card></Link>
      </div>
    </div>
  );
}
