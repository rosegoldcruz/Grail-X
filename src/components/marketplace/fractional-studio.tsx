"use client";

import * as React from "react";
import { Drawer } from "vaul";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, CheckCircle2, Lock, Coins, Percent } from "lucide-react";
import type { FractionalAsset } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatUSD, cn } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { pulseNetwork } from "@/lib/network-signal";

type Phase = "config" | "minting" | "success";

const LOCK_OPTIONS = [0, 30, 90, 180] as const;

export interface FractionalStudioProps {
  asset: FractionalAsset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Fractionalization Studio — a bottom sheet (Apex Mobile) where a holder sets
 * share count, lock period and revenue share, previews the resulting ERC-1155
 * tokens in real time, and mints. Success triggers a particle cascade and a
 * network pulse into the global background.
 */
export function FractionalStudio({
  asset,
  open,
  onOpenChange,
}: FractionalStudioProps) {
  const [shares, setShares] = React.useState(100_000);
  const [lock, setLock] = React.useState<number>(90);
  const [revShare, setRevShare] = React.useState(70);
  const [phase, setPhase] = React.useState<Phase>("config");

  React.useEffect(() => {
    if (open) {
      setPhase("config");
      setShares(asset ? asset.totalShares : 100_000);
    }
  }, [open, asset]);

  if (!asset) return null;

  const pricePerShare = asset.valuation / shares;
  const gasEstimate = 0.0021 + shares / 1_000_000_000; // illustrative

  async function mint() {
    setPhase("minting");
    pulseNetwork(0.5);
    await new Promise((r) => setTimeout(r, 1800));
    setPhase("success");
    pulseNetwork(1); // particle burst into the network background
  }

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mt-24 flex max-h-[92vh] flex-col rounded-t-3xl glass-strong outline-none">
          <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-white/20" />

          <div className="overflow-y-auto px-5 pb-8 pt-4 no-scrollbar">
            <AnimatePresence mode="wait">
              {phase === "success" ? (
                <SuccessView
                  key="success"
                  asset={asset}
                  shares={shares}
                  pricePerShare={pricePerShare}
                  onDone={() => onOpenChange(false)}
                />
              ) : (
                <motion.div
                  key="config"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Drawer.Title className="flex items-center gap-2 text-lg font-semibold">
                    <Sparkles className="h-5 w-5 text-neon-orange" />
                    Fractionalization Studio
                  </Drawer.Title>
                  <Drawer.Description className="mt-1 text-sm text-muted-foreground">
                    {asset.name} · {formatUSD(asset.valuation, {
                      maximumFractionDigits: 0,
                    })}{" "}
                    valuation
                  </Drawer.Description>

                  {/* Biomorphic token preview */}
                  <TokenPreview shares={shares} category={asset.category} />

                  {/* Share count */}
                  <Field
                    icon={<Coins className="h-4 w-4" />}
                    label="Share supply"
                    value={shares.toLocaleString()}
                  >
                    <input
                      type="range"
                      min={1000}
                      max={1_000_000}
                      step={1000}
                      value={shares}
                      onChange={(e) => setShares(Number(e.target.value))}
                      className="w-full accent-[hsl(var(--neon-orange))]"
                      aria-label="Share supply"
                    />
                  </Field>

                  {/* Lock period */}
                  <Field
                    icon={<Lock className="h-4 w-4" />}
                    label="Lock period"
                    value={lock === 0 ? "None" : `${lock} days`}
                  >
                    <div className="flex gap-2">
                      {LOCK_OPTIONS.map((d) => (
                        <button
                          key={d}
                          onClick={() => setLock(d)}
                          className={cn(
                            "touch flex-1 rounded-xl border px-2 py-2 text-xs font-medium transition-colors",
                            lock === d
                              ? "border-neon-orange/50 bg-neon-orange/10 text-neon-orange"
                              : "border-white/10 text-muted-foreground hover:border-white/20"
                          )}
                        >
                          {d === 0 ? "None" : `${d}d`}
                        </button>
                      ))}
                    </div>
                  </Field>

                  {/* Revenue share */}
                  <Field
                    icon={<Percent className="h-4 w-4" />}
                    label="Holder revenue share"
                    value={`${revShare}%`}
                  >
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={revShare}
                      onChange={(e) => setRevShare(Number(e.target.value))}
                      className="w-full accent-[hsl(var(--neon-cyan))]"
                      aria-label="Holder revenue share"
                    />
                  </Field>

                  {/* Summary */}
                  <dl className="mt-5 space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm">
                    <Row
                      k="Price / share"
                      v={formatUSD(pricePerShare)}
                      accent
                    />
                    <Row k="Token standard" v="ERC-1155" />
                    <Row k="Network" v={asset.chain} />
                    <Row
                      k="Est. gas"
                      v={`~${gasEstimate.toFixed(4)} ETH`}
                    />
                  </dl>

                  <Button
                    onClick={mint}
                    disabled={phase === "minting"}
                    size="lg"
                    className="mt-5 w-full"
                  >
                    {phase === "minting" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Minting fractions…
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5" />
                        Mint {shares.toLocaleString()} fractions
                      </>
                    )}
                  </Button>
                  <p className="mt-2 text-center text-[11px] text-muted-foreground">
                    You&apos;ll confirm this transaction in your wallet.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

function Field({
  icon,
  label,
  value,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          {icon}
          {label}
        </span>
        <span className="text-sm font-semibold">{value}</span>
      </div>
      {children}
    </div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{k}</dt>
      <dd
        className={cn(
          "font-medium capitalize",
          accent && "text-neon-orange"
        )}
      >
        {v}
      </dd>
    </div>
  );
}

/** Biomorphic growth preview — orbs multiply as supply increases. */
function TokenPreview({
  shares,
  category,
}: {
  shares: number;
  category: FractionalAsset["category"];
}) {
  const count = Math.max(6, Math.min(48, Math.round(shares / 22000)));
  const orbs = React.useMemo(() => Array.from({ length: count }), [count]);
  return (
    <div className="relative mt-4 grid h-28 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-carbon-700/60 to-carbon-900">
      <div className="flex flex-wrap items-center justify-center gap-1.5 p-3">
        <AnimatePresence>
          {orbs.map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ ...spring.bouncy, delay: i * 0.01 }}
              className="h-2.5 w-2.5 rounded-full bg-neon-orange shadow-neon-orange"
            />
          ))}
        </AnimatePresence>
      </div>
      <Badge variant="cyan" className="absolute right-3 top-3">
        {category.toUpperCase()} · {shares.toLocaleString()} tokens
      </Badge>
    </div>
  );
}

/** Closed-won style orange particle cascade + confirmation. */
function SuccessView({
  asset,
  shares,
  pricePerShare,
  onDone,
}: {
  asset: FractionalAsset;
  shares: number;
  pricePerShare: number;
  onDone: () => void;
}) {
  const particles = React.useMemo(() => Array.from({ length: 28 }), []);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={spring.soft}
      className="relative flex flex-col items-center py-6 text-center"
    >
      {/* Particle cascade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {particles.map((_, i) => (
          <motion.span
            key={i}
            initial={{ x: "50%", y: "40%", opacity: 1, scale: 1 }}
            animate={{
              x: `${50 + (Math.random() - 0.5) * 160}%`,
              y: `${40 + (Math.random() - 0.2) * 120}%`,
              opacity: 0,
              scale: 0,
            }}
            transition={{ duration: 1.1 + Math.random(), ease: "easeOut" }}
            className="absolute h-1.5 w-1.5 rounded-full bg-neon-orange shadow-neon-orange"
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={spring.bouncy}
      >
        <CheckCircle2 className="h-16 w-16 text-emerald-400" />
      </motion.div>
      <h3 className="mt-4 text-xl font-bold">Fractions minted</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {shares.toLocaleString()} shares of {asset.name} are now live at{" "}
        {formatUSD(pricePerShare)} each.
      </p>

      <div className="mt-5 flex w-full gap-3">
        <Button variant="glass" className="flex-1" onClick={onDone}>
          Close
        </Button>
        <Button className="flex-1" onClick={onDone}>
          View listing
        </Button>
      </div>
    </motion.div>
  );
}
