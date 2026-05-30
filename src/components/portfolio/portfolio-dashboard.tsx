"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Activity, TrendingUp, Droplets } from "lucide-react";
import type { PortfolioPosition } from "@/lib/types";
import { useWallet } from "@/components/wallet/wallet-provider";
import { Badge } from "@/components/ui/badge";
import { cn, formatUSD, formatPct } from "@/lib/utils";
import { spring } from "@/lib/motion";

/** Pulsing connection-health orb driven by wallet/network status. */
function HealthOrb({ health }: { health: number }) {
  const ok = health > 0.5;
  return (
    <div className="relative grid h-16 w-16 place-items-center">
      <motion.span
        className={cn(
          "absolute h-full w-full rounded-full",
          ok ? "bg-emerald-400/20" : "bg-rose-400/20"
        )}
        animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <span
        className={cn(
          "h-8 w-8 rounded-full",
          ok ? "bg-emerald-400 shadow-[0_0_20px] shadow-emerald-400/60" : "bg-rose-400"
        )}
      />
    </div>
  );
}

/** Velocity speedometer for portfolio performance. */
function Speedometer({ pct }: { pct: number }) {
  const clamped = Math.max(-30, Math.min(30, pct));
  const angle = (clamped / 30) * 80; // -80..80deg
  return (
    <div className="relative h-24 w-44 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 h-20 w-40 -translate-x-1/2 rounded-t-full border-8 border-b-0 border-white/10" />
      <motion.div
        className="absolute bottom-0 left-1/2 h-16 w-0.5 origin-bottom bg-neon-orange shadow-neon-orange"
        initial={{ rotate: -80 }}
        animate={{ rotate: angle }}
        transition={spring.bouncy}
      />
      <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-neon-orange" />
      <div className="absolute bottom-1 left-0 right-0 text-center">
        <span
          className={cn(
            "text-lg font-bold",
            pct >= 0 ? "text-emerald-300" : "text-rose-300"
          )}
        >
          {formatPct(pct)}
        </span>
      </div>
    </div>
  );
}

export function PortfolioDashboard({
  positions,
}: {
  positions: PortfolioPosition[];
}) {
  const { health, address } = useWallet();

  const totals = React.useMemo(() => {
    let value = 0;
    let cost = 0;
    let revenue = 0;
    for (const p of positions) {
      value += p.shares * p.pricePerShare;
      cost += p.shares * p.costBasis;
      revenue += p.revenueShareYtd;
    }
    const pnlPct = cost > 0 ? ((value - cost) / cost) * 100 : 0;
    return { value, cost, revenue, pnlPct };
  }, [positions]);

  return (
    <div className="space-y-5">
      {/* Top KPI band */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl glass-strong p-5">
          <p className="text-xs text-muted-foreground">Portfolio value</p>
          <motion.p
            key={totals.value}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={spring.bouncy}
            className="mt-1 text-3xl font-black text-grad"
          >
            {formatUSD(totals.value)}
          </motion.p>
          <Badge variant={totals.pnlPct >= 0 ? "up" : "down"} className="mt-2">
            <TrendingUp className="h-3 w-3" /> {formatPct(totals.pnlPct)} all-time
          </Badge>
        </div>

        <div className="flex items-center justify-between rounded-3xl glass-strong p-5">
          <div>
            <p className="text-xs text-muted-foreground">Performance</p>
            <p className="mt-1 text-sm font-medium">Velocity</p>
          </div>
          <Speedometer pct={totals.pnlPct} />
        </div>

        <div className="flex items-center gap-4 rounded-3xl glass-strong p-5">
          <HealthOrb health={address ? health : 0} />
          <div>
            <p className="text-xs text-muted-foreground">Connection health</p>
            <p className="mt-1 flex items-center gap-1 text-sm font-medium">
              <Activity className="h-4 w-4 text-emerald-400" />
              {address ? "Synced" : "Wallet offline"}
            </p>
          </div>
        </div>
      </div>

      {/* Waterfall revenue attribution */}
      <div className="rounded-3xl glass-strong p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Droplets className="h-4 w-4 text-neon-orange" />
            Revenue attribution (YTD)
          </h3>
          <span className="text-sm font-bold text-neon-orange">
            {formatUSD(totals.revenue)}
          </span>
        </div>
        <div className="space-y-3">
          {positions.map((p, i) => {
            const share = totals.revenue > 0 ? (p.revenueShareYtd / totals.revenue) * 100 : 0;
            return (
              <div key={p.assetId}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="truncate">{p.name}</span>
                  <span className="text-muted-foreground">
                    {formatUSD(p.revenueShareYtd)}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${share}%` }}
                    viewport={{ once: true }}
                    transition={{ ...spring.soft, delay: i * 0.08 }}
                    className="h-full rounded-full bg-gradient-to-r from-neon-orange via-amber-300 to-neon-cyan"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Positions */}
      <div className="rounded-3xl glass-strong p-5">
        <h3 className="mb-3 text-sm font-semibold">Fractional positions</h3>
        <div className="space-y-2">
          {positions.map((p) => {
            const value = p.shares * p.pricePerShare;
            const pnl = ((p.pricePerShare - p.costBasis) / p.costBasis) * 100;
            return (
              <div
                key={p.assetId}
                className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-3"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {p.shares.toLocaleString()} shares ·{" "}
                    {formatUSD(p.pricePerShare)}/ea
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatUSD(value)}</p>
                  <Badge variant={pnl >= 0 ? "up" : "down"}>
                    {formatPct(pnl)}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
