import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/marketing/hero";
import { MarketplaceGrid } from "@/components/marketplace/marketplace-grid";
import { PredictionCard } from "@/components/prediction/prediction-card";
import { Button } from "@/components/ui/button";
import { getAssets, getMarkets } from "@/lib/data";

export default async function HomePage() {
  const [assets, markets] = await Promise.all([getAssets(), getMarkets()]);

  return (
    <>
      <Hero />

      <section className="mx-auto w-full max-w-7xl px-4 pb-28 sm:px-6 md:pb-16">
        {/* Featured assets */}
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-neon-orange">
              Trending vaults
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Fractionalize a legend
            </h2>
          </div>
          <Button asChild variant="ghost" size="sm" className="hidden sm:flex">
            <Link href="/marketplace">
              All assets <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <MarketplaceGrid assets={assets.slice(0, 6)} />

        {/* Prediction strip */}
        <div className="mb-5 mt-14 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-neon-cyan">
              Prediction arena
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Trade the outcome
            </h2>
          </div>
          <Button asChild variant="ghost" size="sm" className="hidden sm:flex">
            <Link href="/predict">
              All markets <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {markets.slice(0, 3).map((m) => (
            <PredictionCard key={m.id} market={m} />
          ))}
        </div>
      </section>
    </>
  );
}
