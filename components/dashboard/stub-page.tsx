import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StubPage({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      <Card>
        <CardHeader><CardTitle>Live data</CardTitle></CardHeader>
        <CardContent className="text-sm text-pa-text-sec">
          This section loads records from Supabase when they exist in your project.
        </CardContent>
      </Card>
    </div>
  );
}
