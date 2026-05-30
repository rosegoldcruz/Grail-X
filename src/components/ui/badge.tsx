import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
  {
    variants: {
      variant: {
        default: "border-white/10 bg-white/5 text-muted-foreground",
        orange:
          "border-neon-orange/30 bg-neon-orange/10 text-neon-orange",
        cyan: "border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan",
        up: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
        down: "border-rose-400/30 bg-rose-400/10 text-rose-300",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
