"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ChevronUp, ChevronDown, Minus, Crown } from "lucide-react";
import type { LeaderEntry } from "@/lib/types";
import { cn, formatUSD } from "@/lib/utils";
import { spring } from "@/lib/motion";

export function Leaderboard({ entries }: { entries: LeaderEntry[] }) {
  return (
    <div className="rounded-3xl glass-strong p-4">
      <h3 className="mb-3 flex items-center gap-2 px-1 text-sm font-semibold">
        <Crown className="h-4 w-4 text-neon-orange" /> Arena Leaderboard
      </h3>
      <ul className="space-y-1">
        {entries.map((e, i) => (
          <motion.li
            key={e.handle}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring.soft, delay: i * 0.05 }}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-3 py-2.5",
              e.rank === 1 && "bg-neon-orange/10"
            )}
          >
            <span
              className={cn(
                "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                e.rank === 1
                  ? "bg-neon-orange text-primary-foreground"
                  : "bg-white/5 text-muted-foreground"
              )}
            >
              {e.rank}
            </span>
            <span className="flex-1 truncate font-mono text-sm">{e.handle}</span>
            <span className="text-sm font-semibold">
              {formatUSD(e.winnings, { maximumFractionDigits: 0 })}
            </span>
            <span className="w-10 text-right">
              {e.delta > 0 ? (
                <span className="inline-flex items-center text-emerald-300">
                  <ChevronUp className="h-4 w-4" />
                  {e.delta}
                </span>
              ) : e.delta < 0 ? (
                <span className="inline-flex items-center text-rose-300">
                  <ChevronDown className="h-4 w-4" />
                  {Math.abs(e.delta)}
                </span>
              ) : (
                <Minus className="ml-auto h-4 w-4 text-muted-foreground" />
              )}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
