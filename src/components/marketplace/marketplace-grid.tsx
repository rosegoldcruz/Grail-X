"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import type { FractionalAsset, AssetCategory } from "@/lib/types";
import { MarketplaceCard } from "@/components/marketplace/marketplace-card";
import { FractionalStudio } from "@/components/marketplace/fractional-studio";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

const FILTERS: { id: AssetCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "watch", label: "Watches" },
  { id: "tcg", label: "TCG" },
  { id: "art", label: "Art" },
];

export function MarketplaceGrid({ assets }: { assets: FractionalAsset[] }) {
  const [filter, setFilter] = React.useState<AssetCategory | "all">("all");
  const [active, setActive] = React.useState<FractionalAsset | null>(null);
  const [open, setOpen] = React.useState(false);

  const visible = React.useMemo(
    () => (filter === "all" ? assets : assets.filter((a) => a.category === filter)),
    [assets, filter]
  );

  function openStudio(asset: FractionalAsset) {
    setActive(asset);
    setOpen(true);
  }

  return (
    <div>
      {/* Filter rail — horizontally scrollable, thumb-friendly */}
      <div className="sticky top-16 z-20 -mx-4 mb-5 bg-background/60 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "touch shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === f.id
                  ? "border-neon-orange/50 bg-neon-orange/10 text-neon-orange"
                  : "border-white/10 text-muted-foreground hover:border-white/20"
              )}
            >
              {f.label}
            </button>
          ))}
          <Button variant="glass" size="sm" className="ml-auto shrink-0">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
          </Button>
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((asset, i) => (
          <motion.div
            key={asset.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ ...spring.soft, delay: (i % 3) * 0.05 }}
          >
            <MarketplaceCard asset={asset} onFractionalize={openStudio} />
          </motion.div>
        ))}
      </motion.div>

      <FractionalStudio asset={active} open={open} onOpenChange={setOpen} />
    </div>
  );
}
