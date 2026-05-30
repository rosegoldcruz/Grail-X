"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import type { FractionalAsset } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatUSD, formatPct, formatCompact } from "@/lib/utils";
import { spring } from "@/lib/motion";

const CATEGORY_LABEL: Record<FractionalAsset["category"], string> = {
  tcg: "Graded TCG",
  watch: "Grail Watch",
  art: "Blue-chip Art",
};

export interface MarketplaceCardProps {
  asset: FractionalAsset;
  /** Opens the Fractionalization Studio bottom sheet for this asset. */
  onFractionalize?: (asset: FractionalAsset) => void;
}

/**
 * Marketplace asset card. Magnetic hover lift, live fraction-ownership bar,
 * 24h delta, and a bottom-anchored Fractionalize action. Edge-to-edge and
 * thumb-friendly on mobile.
 */
export function MarketplaceCard({
  asset,
  onFractionalize,
}: MarketplaceCardProps) {
  const ownedPct = Math.min(
    100,
    (asset.sharesOwned / asset.totalShares) * 100
  );
  const up = asset.change24h >= 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={spring.snappy}
      className="group relative flex flex-col overflow-hidden rounded-3xl glass-strong shadow-glass"
    >
      {/* Hover glow ring */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-transparent transition-colors duration-300 group-hover:ring-neon-orange/40" />

      {/* Media */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={asset.image}
          alt={asset.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-900 via-carbon-900/10 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge variant="orange">{CATEGORY_LABEL[asset.category]}</Badge>
          {asset.verified && (
            <Badge variant="cyan">
              <ShieldCheck className="h-3 w-3" /> Vaulted
            </Badge>
          )}
        </div>

        <div className="absolute right-3 top-3">
          <Badge variant={up ? "up" : "down"}>
            {up ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {formatPct(asset.change24h)}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="truncate text-base font-semibold">{asset.name}</h3>
          <p className="truncate text-xs text-muted-foreground">
            {asset.subtitle}
          </p>
        </div>

        {/* Fraction ownership bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Community owned</span>
            <span className="font-medium text-foreground">
              {ownedPct.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${ownedPct}%` }}
              viewport={{ once: true }}
              transition={spring.soft}
              className="h-full rounded-full bg-gradient-to-r from-neon-orange to-amber-300 shadow-neon-orange"
            />
          </div>
          <p className="text-[10px] text-muted-foreground">
            {formatCompact(asset.sharesOwned)} /{" "}
            {formatCompact(asset.totalShares)} shares
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between pt-1">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
              Per share
            </p>
            <p className="text-lg font-bold text-neon-orange">
              {formatUSD(asset.pricePerShare)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
              Valuation
            </p>
            <p className="text-sm font-semibold">
              {formatUSD(asset.valuation, { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        <Button
          onClick={() => onFractionalize?.(asset)}
          className={cn("w-full")}
          size="default"
        >
          <Sparkles className="h-4 w-4" />
          Fractionalize
        </Button>
      </div>
    </motion.article>
  );
}
