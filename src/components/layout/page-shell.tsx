import { cn } from "@/lib/utils";

/**
 * Page shell that provides consistent gutters and reserves space for the
 * mobile bottom nav (pb) and fixed top navbar (pt).
 */
export function PageShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main
      className={cn(
        "mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6",
        // leave room for the floating bottom nav on mobile
        "pb-28 md:pb-12",
        className
      )}
    >
      {children}
    </main>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-6">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-neon-orange">
          {eyebrow}
        </p>
      )}
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {description && (
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </header>
  );
}
