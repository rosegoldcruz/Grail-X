"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Route-level error boundary with a retry action. */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Integration point: forward to Sentry / logging here.
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-[70svh] place-items-center px-4 pt-24">
      <div className="flex max-w-md flex-col items-center gap-4 rounded-3xl glass-strong p-8 text-center">
        <AlertTriangle className="h-12 w-12 text-neon-orange" />
        <h2 className="text-xl font-bold">Connection interrupted</h2>
        <p className="text-sm text-muted-foreground">
          Something glitched in the network. Re-sync to continue.
        </p>
        <Button onClick={reset}>Retry</Button>
      </div>
    </main>
  );
}
