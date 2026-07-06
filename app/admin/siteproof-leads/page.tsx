import { getSiteProofLeads } from "@/server/actions/procurement";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

export default async function SiteProofLeadsPage() {
  const leads = await getSiteProofLeads();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">SiteProof leads</h1>
      <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-pa-text-sec">
              <th className="p-4">Project</th>
              <th className="p-4">Homeowner</th>
              <th className="p-4">Contractor</th>
              <th className="p-4">Value</th>
              <th className="p-4">Score</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {(leads ?? []).map((lead) => (
              <tr key={lead.id} className="border-b border-pa-border">
                <td className="p-4">{lead.projects?.title}</td>
                <td className="p-4">{lead.homeowner?.full_name}</td>
                <td className="p-4">{lead.contractor?.full_name}</td>
                <td className="p-4">{formatCurrency(lead.project_value)}</td>
                <td className="p-4 font-semibold text-pa-accent">{lead.lead_score}</td>
                <td className="p-4"><Badge>{lead.conversion_status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
