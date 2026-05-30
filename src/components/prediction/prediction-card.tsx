"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Flame, Clock, Droplets } from "lucide-react";
import type { PredictionMarket } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatCompact } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { pulseNetwork } from "@/lib/network-signal";

const CATEGORY: Record<PredictionMarket["category"], string> = {
  tcg: "TCG",
  watch: "Watches",
  sports: "Sports",
  culture: "Culture",
};

function timeLeft(iso: string) {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return "Resolved";
  const days = Math.floor(ms / 86_400_000);
  if (days > 0) return `${days}d left`;
  const hrs = Math.floor(ms / 3_600_000);
  return `${hrs}h left`;
}

export function PredictionCard({ market }: { market: PredictionMarket }) {
  const yes = Math.round(market.yesPrice * 100);
  const no = 100 - yes;

  // Velocity drives heat-map glow intensity.
  const glow = 0.2 + market.velocity * 0.8;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={spring.snappy}
      className="relative flex flex-col gap-4 rounded-3xl glass-strong p-5"
      style={{
        boxShadow: `0 0 ${20 + market.velocity * 40}px -10px hsl(var(--neon-orange) / ${glow})`,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug">
          {market.question}
        </h3>
        {market.velocity > 0.7 && (
          <Badge variant="orange" className="shrink-0">
            <Flame className="h-3 w-3" /> Hot
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <Badge>{CATEGORY[market.category]}</Badge>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" /> {timeLeft(market.endsAt)}
        </span>
        <span className="flex items-center gap-1">
          <Droplets className="h-3 w-3" /> ${formatCompact(market.liquidity)}
        </span>
      </div>

      {/* Vertical flow pipeline — Yes/No share prices flowing upward */}
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-rose-500/15">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${yes}%` }}
          viewport={{ once: true }}
          transition={spring.soft}
          className="relative h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
        >
          <motion.span
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
            }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 2 - market.velocity,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <OutcomeButton
          side="yes"
          price={yes}
          onClick={() => pulseNetwork(0.4)}
        />
        <OutcomeButton
          side="no"
          price={no}
          onClick={() => pulseNetwork(0.4)}
        />
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        ${formatCompact(market.volume)} traded · oracle-resolved
      </p>
    </motion.article>
  );
}

function OutcomeButton({
  side,
  price,
  onClick,
}: {
  side: "yes" | "no";
  price: number;
  onClick?: () => void;
}) {
  const yes = side === "yes";
  return (
    <Button
      onClick={onClick}
      variant="glass"
      className={cn(
        "h-14 flex-col gap-0 border",
        yes
          ? "border-emerald-400/30 hover:border-emerald-400/60 hover:bg-emerald-400/10"
          : "border-rose-400/30 hover:border-rose-400/60 hover:bg-rose-400/10"
      )}
    >
      <span
        className={cn(
          "text-xs font-semibold uppercase",
          yes ? "text-emerald-300" : "text-rose-300"
        )}
      >
        {yes ? "Yes" : "No"}
      </span>
      <span className="text-base font-bold">{price}¢</span>
    </Button>
  );
}
