"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Hexagon, Sparkles } from "lucide-react";
import { TOP_NAV, PRIMARY_ACTION } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ConnectWallet } from "@/components/wallet/connect-wallet";

/**
 * Top navbar. Stays out of the thumb zone on mobile (brand + wallet only);
 * full link set appears on md+. Background condenses as the user scrolls.
 */
export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = React.useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setCondensed(y > 24);
  });

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        condensed
          ? "border-b border-white/10 bg-background/70 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="relative grid h-9 w-9 place-items-center">
            <Hexagon className="h-9 w-9 text-neon-orange" strokeWidth={1.5} />
            <Sparkles className="absolute h-4 w-4 text-neon-cyan" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Grail<span className="text-neon-orange">-X</span>
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 md:flex">
          {TOP_NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Link href={PRIMARY_ACTION.href}>
              <Sparkles className="h-4 w-4 text-neon-orange" />
              {PRIMARY_ACTION.label}
            </Link>
          </Button>
          <ConnectWallet />
        </div>
      </div>
    </motion.header>
  );
}
