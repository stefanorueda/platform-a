import { cn } from "@/lib/utils";

const variants: Record<string, string> = {
  default: "bg-pa-surface-0 text-pa-text-sec",
  accent: "bg-pa-accent-muted text-teal-800",
  warm: "bg-pa-warm-muted text-amber-900",
  success: "bg-emerald-100 text-emerald-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-800",
  outline: "border border-pa-border text-pa-text-sec",
};

export function Badge({
  className,
  variant = "default",
  children,
}: {
  className?: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
