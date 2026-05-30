import { cn } from "@/lib/utils";

/** Loading placeholder with a neon network-pulse shimmer. */
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-white/5",
        "after:absolute after:inset-0 after:-translate-x-full after:animate-shimmer",
        "after:bg-gradient-to-r after:from-transparent after:via-neon-orange/10 after:to-transparent",
        className
      )}
      {...props}
    />
  );
}
