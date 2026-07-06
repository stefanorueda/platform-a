import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/demo/config";
import { demoGetAdminTableData } from "@/lib/demo/repository";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";

interface AdminTablePageProps {
  title: string;
  table: string;
  columns: { key: string; label: string }[];
}

export async function AdminTablePage({ title, table, columns }: AdminTablePageProps) {
  let data: Record<string, unknown>[] | null = null;
  let error: { message: string } | null = null;

  if (isDemoMode()) {
    data = await demoGetAdminTableData(table);
  } else {
    const supabase = await createServerSupabaseClient();
    const result = await supabase.from(table).select("*").order("created_at", { ascending: false }).limit(50);
    data = result.data;
    error = result.error;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      {error ? (
        <EmptyState title="Unable to load data" description={error.message} />
      ) : !data?.length ? (
        <EmptyState title="No records" description="Data will appear as users interact with the platform." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-pa-text-sec">
                {columns.map((c) => <th key={c.key} className="p-4 font-medium">{c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.map((row: Record<string, unknown>) => (
                <tr key={String(row.id)} className="border-b border-pa-border">
                  {columns.map((c) => (
                    <td key={c.key} className="p-4">
                      {c.key === "status" || c.key === "verification_status" ? (
                        <Badge>{String(row[c.key] ?? "—")}</Badge>
                      ) : (
                        String(row[c.key] ?? "—").slice(0, 80)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
