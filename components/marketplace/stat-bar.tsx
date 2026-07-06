import type { MarketplaceStats } from "@/lib/demo/repository";
import { formatCurrency } from "@/lib/utils";

type StatBarProps = {
  stats: MarketplaceStats;
};

export function StatBar({ stats }: StatBarProps) {
  const items = [
    { value: stats.open_projects, label: "open projects" },
    { value: stats.verified_contractors, label: "verified pros" },
    { value: stats.total_bids, label: "bids submitted" },
    { value: formatCurrency(stats.bid_volume), label: "in active bids", isFormatted: true },
    { value: stats.awarded_projects, label: "projects awarded" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-pa-border bg-pa-card px-6 py-4 text-sm shadow-pa">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          {i > 0 && (
            <span className="hidden text-pa-border-2 sm:inline" aria-hidden>
              ·
            </span>
          )}
          <span>
            <strong className="font-bold text-pa-text">
              {item.isFormatted ? item.value : item.value.toLocaleString()}
            </strong>{" "}
            <span className="text-pa-text-sec">{item.label}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
