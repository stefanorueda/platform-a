import Link from "next/link";
import {
  FileText,
  MessageSquare,
  Package,
  Star,
  Trophy,
} from "lucide-react";
import type { MarketplaceActivity } from "@/lib/demo/repository";
import { formatRelativeDate } from "@/lib/utils";

const ICONS = {
  bid: FileText,
  award: Trophy,
  rfq: Package,
  review: Star,
  project: MessageSquare,
} as const;

type ActivityFeedProps = {
  items: MarketplaceActivity[];
  title?: string;
  compact?: boolean;
};

export function ActivityFeed({
  items,
  title = "Recent activity",
  compact = false,
}: ActivityFeedProps) {
  if (!items.length) return null;

  return (
    <div className="space-y-3">
      {title && <h3 className="text-lg font-semibold text-pa-text">{title}</h3>}
      <div className="divide-y divide-pa-border rounded-2xl border border-pa-border bg-pa-card">
        {items.map((item) => {
          const Icon = ICONS[item.type];
          const inner = (
            <div
              className={`flex items-start gap-3 ${compact ? "p-3" : "p-4"} ${item.href ? "hover:bg-pa-surface-0 transition-colors" : ""}`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pa-accent-muted text-pa-accent">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-pa-text line-clamp-1">{item.title}</p>
                <p className="text-sm text-pa-text-sec line-clamp-2">{item.subtitle}</p>
              </div>
              <time className="shrink-0 text-xs text-pa-muted">
                {formatRelativeDate(item.timestamp)}
              </time>
            </div>
          );

          return item.href ? (
            <Link key={item.id} href={item.href}>
              {inner}
            </Link>
          ) : (
            <div key={item.id}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}
