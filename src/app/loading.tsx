import { Skeleton } from "@/components/ui/skeleton";
import { PageShell } from "@/components/layout/page-shell";

/** Global loading state with neon network-pulse shimmer. */
export default function Loading() {
  return (
    <PageShell>
      <Skeleton className="mb-6 h-10 w-64" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[420px] rounded-3xl" />
        ))}
      </div>
    </PageShell>
  );
}
