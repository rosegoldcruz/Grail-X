import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-[70svh] place-items-center px-4 pt-24 text-center">
      <div>
        <p className="text-7xl font-black text-grad">404</p>
        <p className="mt-3 text-muted-foreground">
          This vault doesn&apos;t exist.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Back to Grail-X</Link>
        </Button>
      </div>
    </main>
  );
}
