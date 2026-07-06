"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface AiPanelProps {
  title: string;
  description: string;
  configured: boolean;
  loading?: boolean;
  output?: Record<string, unknown> | null;
  onRun?: () => void;
}

export function AiPanel({
  title,
  description,
  configured,
  loading,
  output,
  onRun,
}: AiPanelProps) {
  return (
    <Card className="border-pa-accent/20 bg-gradient-to-br from-pa-accent-muted/30 to-pa-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-pa-accent" />
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!configured ? (
          <div className="rounded-xl border border-pa-border bg-pa-surface-0/80 p-4 text-sm text-pa-text-sec">
            AI assistant is not configured. Add <code className="text-xs">AI_API_KEY</code> to your environment to enable smart suggestions. No placeholder output is shown.
          </div>
        ) : (
          <>
            <Button onClick={onRun} disabled={loading} size="sm">
              {loading ? "Analyzing…" : "Run AI analysis"}
            </Button>
            {output && (
              <div className="rounded-xl border border-pa-border bg-pa-card p-4 text-sm">
                <pre className="whitespace-pre-wrap font-inter text-pa-text-sec">
                  {JSON.stringify(output, null, 2)}
                </pre>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
