"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BOTTOM_NAV, PRIMARY_ACTION } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

/**
 * Apex Mobile bottom navigation. Bottom-heavy, thumb-first, ≥44px targets,
 * spring physics. A raised central Fractionalize FAB is the platform's
 * primary action. Hidden on md+ where the top Navbar takes over.
 */
export function BottomNav() {
  const pathname = usePathname();
  const PrimaryIcon = PRIMARY_ACTION.icon;

  // Split the five tabs around the centered FAB (2 + FAB + 2 last? )
  // We render all five tabs, with the FAB floating above the bar center.
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      {/* Raised primary action */}
      <div className="pointer-events-none absolute inset-x-0 -top-7 flex justify-center">
        <Link
          href={PRIMARY_ACTION.href}
          className="pointer-events-auto touch flex h-14 w-14 items-center justify-center rounded-full bg-neon-orange text-primary-foreground shadow-neon-orange ring-4 ring-background active:scale-95 transition-transform"
          aria-label={PRIMARY_ACTION.label}
        >
          <PrimaryIcon className="h-6 w-6" />
        </Link>
      </div>

      <div className="glass-strong border-t border-white/10">
        <ul className="mx-auto grid max-w-lg grid-cols-5 px-2">
          {BOTTOM_NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <li key={item.href} className="flex justify-center">
                <Link
                  href={item.href}
                  className="touch relative flex w-full flex-col items-center gap-1 py-2.5"
                  aria-current={active ? "page" : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="bottomnav-active"
                      transition={spring.snappy}
                      className="absolute -top-px h-0.5 w-8 rounded-full bg-neon-orange shadow-neon-orange"
                    />
                  )}
                  <Icon
                    className={cn(
                      "h-5 w-5 transition-colors",
                      active ? "text-neon-orange" : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-[10px] font-medium transition-colors",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
