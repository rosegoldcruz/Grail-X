import type { Metadata, Viewport } from "next";
import "./globals.css";
import { WalletProvider } from "@/components/wallet/wallet-provider";
import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { NetworkBackground } from "@/components/background/network-background";

export const metadata: Metadata = {
  title: "Grail-X · Fractionalize Legend",
  description:
    "Own provable fractions of graded TCG, grail watches and blue-chip art. Trade predictions and battle in the arena — a cyber-lux Web3 fractional ownership platform.",
  keywords: [
    "Web3",
    "fractional ownership",
    "TCG",
    "Rolex",
    "prediction market",
    "NFT",
  ],
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">
        <WalletProvider>
          <NetworkBackground />
          <Navbar />
          {children}
          <BottomNav />
        </WalletProvider>
      </body>
    </html>
  );
}
