# Grail-X — Fractionalize Legend

A cinematic, mobile-first **Web3 fractional ownership platform** for graded TCG
cards, grail watches and blue-chip art — fused with a **Polymarket-style
prediction arena** and **real-time game rooms**. Dark cyber-lux aesthetic: deep
voids, neon orange/cyan accents, glassmorphism, spring physics everywhere.

> Think OpenSea × Polymarket × Rolex.com × Discord — but sexier and thumb-first.

## Stack

- **Next.js 15** App Router + **TypeScript**
- **Tailwind CSS** (custom cyber-lux design tokens) + shadcn-style primitives
- **Framer Motion** — spring-only motion system
- **Vaul** — bottom sheets (Apex Mobile)
- Canvas-based **fiber-optic network background** (adaptive, low-power aware)
- Wallet/multi-chain + data layers behind swappable interfaces (mock today)

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in when wiring real services
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

The app runs fully offline against the mock data layer
(`NEXT_PUBLIC_USE_MOCKS=true`).

## Experience pillars

| Route            | What it delivers                                                        |
| ---------------- | ----------------------------------------------------------------------- |
| `/`              | Cinematic parallax hero, breathing 3D fractional card, featured strips  |
| `/marketplace`   | Infinite-style asset grid + live fraction-ownership bars                |
| `/fractionalize` | Fractionalization Studio bottom sheet (supply, lock, revenue, mint)     |
| `/predict`       | Prediction market cards with velocity heat-map glow + oracle resolution |
| `/games`         | Game-room lobby, seat-fill, spectate, rank leaderboard                  |
| `/portfolio`     | Health orb, velocity speedometer, waterfall revenue attribution         |

## Design & motion system

- **Persistent network background** (`components/background/network-background.tsx`)
  — glowing orange nodes, pulsing connection lines and fractional data packets
  behind ALL UI at ~12% opacity. Demand-based intensity via
  `lib/network-signal.ts`: scroll pressure, mints and live games pulse it.
- **Spring-only motion** (`lib/motion.ts`) — no eased duration tweens on
  interactive elements; magnetic hovers and origin-continuous bottom sheets.
- **Apex Mobile laws** — bottom-heavy actions, raised central Fractionalize FAB,
  ≥44px touch targets (`.touch`), edge-to-edge cards, generous whitespace.
- **Adaptive compression** — particle count scales down on small/low-power
  devices; `prefers-reduced-motion` renders a single static frame.

## Project structure

```
src/
  app/                      # App Router routes (home, marketplace, predict, games, portfolio, fractionalize)
  components/
    background/             # Fiber-optic network canvas
    layout/                 # Navbar, BottomNav, PageShell
    marketing/              # Cinematic Hero + 3D fractional card
    marketplace/            # MarketplaceCard, MarketplaceGrid, FractionalStudio sheet
    prediction/             # PredictionCard
    games/                  # GameRoomCard, Leaderboard
    portfolio/              # PortfolioDashboard (health orb, speedometer, waterfall)
    wallet/                 # WalletProvider + ConnectWallet (mock WalletConnect flow)
    ui/                     # Button, Badge, Card, Skeleton primitives
  data/mock.ts              # Fixture data
  lib/
    data.ts                 # Data access layer — swap mocks for subgraph/API here
    types.ts                # Domain types (mirror on-chain / indexed shapes)
    motion.ts, nav.ts, utils.ts, network-signal.ts
```

## Production integration points

These are scaffolded as clean interfaces so the UI is wired and ready:

- **Wallet / multi-chain** — replace the mock in `components/wallet/wallet-provider.tsx`
  with wagmi + WalletConnect (Ethereum / Polygon / Base). Consumer API is stable.
- **Data / indexing** — `lib/data.ts` getters resolve from fixtures today; point
  them at a subgraph (The Graph) or API routes (`NEXT_PUBLIC_USE_MOCKS=false`).
- **Realtime** — game rooms / live prices expect a Socket.io stream
  (`NEXT_PUBLIC_SOCKET_URL`).
- **Metadata** — asset metadata via IPFS gateway (`NEXT_PUBLIC_IPFS_GATEWAY`).
- **Backend** — PostgreSQL + Prisma + Redis envs are stubbed in `.env.example`.

See `.env.example` for the full configuration surface.
