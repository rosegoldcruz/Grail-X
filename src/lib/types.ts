/**
 * Core domain types for Grail-X.
 * These mirror the on-chain / indexed shapes so the UI can be wired to
 * a real subgraph (The Graph) or backend with minimal changes.
 */

export type ChainId = "ethereum" | "polygon" | "base";

export type AssetCategory = "tcg" | "watch" | "art";

export interface FractionalAsset {
  id: string;
  name: string;
  category: AssetCategory;
  subtitle: string;
  image: string;
  /** Total appraised value in USD. */
  valuation: number;
  /** Current price per fraction in USD. */
  pricePerShare: number;
  /** Total shares minted (ERC-1155 style). */
  totalShares: number;
  /** Shares already owned by the community. */
  sharesOwned: number;
  /** 24h price change percentage. */
  change24h: number;
  chain: ChainId;
  verified: boolean;
}

export interface PredictionMarket {
  id: string;
  question: string;
  category: "tcg" | "watch" | "sports" | "culture";
  yesPrice: number; // 0..1
  volume: number;
  liquidity: number;
  endsAt: string; // ISO
  /** Trading velocity 0..1 — drives heat-map glow intensity. */
  velocity: number;
}

export type RoomStatus = "live" | "filling" | "starting";

export interface GameRoom {
  id: string;
  name: string;
  mode: "tcg-battle" | "prediction-tournament";
  status: RoomStatus;
  players: number;
  capacity: number;
  buyIn: number;
  prizePool: number;
  region: string;
}

export interface PortfolioPosition {
  assetId: string;
  name: string;
  category: AssetCategory;
  shares: number;
  pricePerShare: number;
  costBasis: number;
  revenueShareYtd: number;
}

export interface LeaderEntry {
  rank: number;
  handle: string;
  winnings: number;
  delta: number; // rank change
}
