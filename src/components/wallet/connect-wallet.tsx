"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, ChevronDown, Power, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/components/wallet/wallet-provider";
import { shortAddress, cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

const CHAINS: { id: "ethereum" | "polygon" | "base"; label: string; dot: string }[] = [
  { id: "ethereum", label: "Ethereum", dot: "bg-indigo-400" },
  { id: "polygon", label: "Polygon", dot: "bg-purple-400" },
  { id: "base", label: "Base", dot: "bg-blue-400" },
];

export function ConnectWallet({ compact = false }: { compact?: boolean }) {
  const { address, chain, connecting, connect, disconnect, switchChain } =
    useWallet();
  const [open, setOpen] = React.useState(false);

  if (!address) {
    return (
      <Button
        onClick={connect}
        disabled={connecting}
        size={compact ? "sm" : "default"}
        className="gap-2"
      >
        {connecting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Wallet className="h-4 w-4" />
        )}
        {connecting ? "Connecting…" : "Connect"}
      </Button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="touch flex items-center gap-2 rounded-2xl glass px-3 py-2 text-sm font-medium hover:border-white/20"
      >
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            CHAINS.find((c) => c.id === chain)?.dot
          )}
        />
        <span className="font-mono text-xs">{shortAddress(address)}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={spring.snappy}
              className="absolute right-0 z-50 mt-2 w-52 glass-strong rounded-2xl p-2"
            >
              <p className="px-2 pb-1 pt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                Network
              </p>
              {CHAINS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    switchChain(c.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "touch flex w-full items-center gap-2 rounded-xl px-2 py-2 text-sm hover:bg-white/5",
                    chain === c.id && "bg-white/5"
                  )}
                >
                  <span className={cn("h-2 w-2 rounded-full", c.dot)} />
                  {c.label}
                  {chain === c.id && (
                    <span className="ml-auto text-[10px] text-neon-orange">
                      active
                    </span>
                  )}
                </button>
              ))}
              <div className="my-1 h-px bg-white/10" />
              <button
                onClick={() => {
                  disconnect();
                  setOpen(false);
                }}
                className="touch flex w-full items-center gap-2 rounded-xl px-2 py-2 text-sm text-rose-300 hover:bg-rose-500/10"
              >
                <Power className="h-4 w-4" />
                Disconnect
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
