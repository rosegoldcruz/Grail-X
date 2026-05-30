"use client";

import * as React from "react";

export interface WalletState {
  address: string | null;
  chain: "ethereum" | "polygon" | "base";
  connecting: boolean;
  /** Network/connection health 0..1 — drives the dashboard health orb. */
  health: number;
}

interface WalletContextValue extends WalletState {
  connect: () => Promise<void>;
  disconnect: () => void;
  switchChain: (chain: WalletState["chain"]) => void;
}

const WalletContext = React.createContext<WalletContextValue | null>(null);

const SAMPLE = "0x9F4cAa1b27e3D8e6c9A2b7F5d1E0a3C4b8D5e2F1";

/**
 * Lightweight wallet provider. This mocks a WalletConnect/multi-chain flow so
 * the UI is fully interactive offline. Replace `connect`/`switchChain` with
 * wagmi + WalletConnect calls — the consumer API stays the same.
 */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<WalletState>({
    address: null,
    chain: "base",
    connecting: false,
    health: 1,
  });

  const connect = React.useCallback(async () => {
    setState((s) => ({ ...s, connecting: true }));
    await new Promise((r) => setTimeout(r, 850));
    setState((s) => ({ ...s, address: SAMPLE, connecting: false }));
  }, []);

  const disconnect = React.useCallback(() => {
    setState((s) => ({ ...s, address: null }));
  }, []);

  const switchChain = React.useCallback((chain: WalletState["chain"]) => {
    setState((s) => ({ ...s, chain }));
  }, []);

  const value = React.useMemo(
    () => ({ ...state, connect, disconnect, switchChain }),
    [state, connect, disconnect, switchChain]
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = React.useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within WalletProvider");
  return ctx;
}
