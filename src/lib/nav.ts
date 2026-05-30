import {
  Home,
  Store,
  TrendingUp,
  Swords,
  Wallet,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** Mobile bottom nav: Home, Market, Predict, Rooms, Portfolio. */
export const BOTTOM_NAV: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/marketplace", label: "Market", icon: Store },
  { href: "/predict", label: "Predict", icon: TrendingUp },
  { href: "/games", label: "Rooms", icon: Swords },
  { href: "/portfolio", label: "Portfolio", icon: Wallet },
];

/** Desktop top-nav links. */
export const TOP_NAV: NavItem[] = [
  { href: "/marketplace", label: "Marketplace", icon: Store },
  { href: "/predict", label: "Predict", icon: TrendingUp },
  { href: "/games", label: "Arena", icon: Swords },
  { href: "/portfolio", label: "Portfolio", icon: Wallet },
];

/** Primary platform action — fractionalization. */
export const PRIMARY_ACTION: NavItem = {
  href: "/fractionalize",
  label: "Fractionalize",
  icon: Sparkles,
};
