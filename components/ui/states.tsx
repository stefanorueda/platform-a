import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-pa-surface-2", className)} />;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-pa-border bg-pa-surface-0/50 px-6 py-16 text-center">
      {icon && <div className="mb-4 text-pa-muted">{icon}</div>}
      <h3 className="text-lg font-semibold text-pa-text">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-pa-text-sec">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center">
      <h3 className="text-lg font-semibold text-red-800">{title}</h3>
      {description && <p className="mt-2 text-sm text-red-700">{description}</p>}
    </div>
  );
}
