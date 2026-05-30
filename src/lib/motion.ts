import type { Transition } from "framer-motion";

/**
 * Spring-only motion system. Per the design language, every transition uses
 * physics springs — no eased duration tweens for interactive elements.
 */
export const spring = {
  soft: { type: "spring", stiffness: 220, damping: 28, mass: 0.9 },
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.7 },
  bouncy: { type: "spring", stiffness: 380, damping: 18, mass: 0.8 },
  sheet: { type: "spring", stiffness: 300, damping: 34 },
} satisfies Record<string, Transition>;

/** Staggered reveal container/child for hero + grids. */
export const stagger = {
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: spring.soft,
    },
  },
};
