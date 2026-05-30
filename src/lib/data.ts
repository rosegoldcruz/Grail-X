import {
  ASSETS,
  MARKETS,
  ROOMS,
  POSITIONS,
  LEADERBOARD,
} from "@/data/mock";
import type {
  FractionalAsset,
  PredictionMarket,
  GameRoom,
  PortfolioPosition,
  LeaderEntry,
} from "@/lib/types";

/**
 * Data access layer.
 *
 * Today these resolve from the mock fixtures. To go live, replace each body
 * with a subgraph query (The Graph), an API route, or a Socket.io stream —
 * the component-facing signatures stay identical.
 */

const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS !== "false";

async function resolve<T>(value: T): Promise<T> {
  if (!useMocks) {
    // Integration point: fetch from subgraph / API / cache here.
  }
  return value;
}

export const getAssets = (): Promise<FractionalAsset[]> => resolve(ASSETS);

export const getAsset = (id: string): Promise<FractionalAsset | undefined> =>
  resolve(ASSETS.find((a) => a.id === id));

export const getMarkets = (): Promise<PredictionMarket[]> => resolve(MARKETS);

export const getRooms = (): Promise<GameRoom[]> => resolve(ROOMS);

export const getPositions = (): Promise<PortfolioPosition[]> =>
  resolve(POSITIONS);

export const getLeaderboard = (): Promise<LeaderEntry[]> =>
  resolve(LEADERBOARD);
