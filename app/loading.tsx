import { Skeleton } from "@/components/ui/states";

export default function Loading() {
  return (
    <div className="min-h-screen bg-pa-bg">
      <div className="border-b border-pa-border/60 bg-pa-bg/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Skeleton className="h-9 w-32" />
          <div className="hidden gap-4 md:flex">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-8 w-24" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Skeleton className="h-10 w-2/3 max-w-lg" />
        <Skeleton className="mt-4 h-6 w-full max-w-xl" />
        <Skeleton className="mt-2 h-6 w-3/4 max-w-md" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    </div>
  );
}
