"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { spring, stagger } from "@/lib/motion";
import { pulseNetwork } from "@/lib/network-signal";
import { formatCompact } from "@/lib/utils";

/**
 * Breathing, subtly-rotating 3D fractional asset card. Tilts toward the
 * pointer (and device gyro on mobile) for premium depth without R3F weight.
 */
function FractionalCard3D() {
  const rx = useSpring(useMotionValue(0), spring.soft);
  const ry = useSpring(useMotionValue(0), spring.soft);

  React.useEffect(() => {
    function onOrient(e: DeviceOrientationEvent) {
      if (e.gamma == null || e.beta == null) return;
      ry.set(Math.max(-12, Math.min(12, e.gamma * 0.4)));
      rx.set(Math.max(-12, Math.min(12, (e.beta - 45) * -0.25)));
    }
    window.addEventListener("deviceorientation", onOrient);
    return () => window.removeEventListener("deviceorientation", onOrient);
  }, [rx, ry]);

  function onPointer(e: React.PointerEvent) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 18);
    rx.set(py * -18);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <div
      className="relative [perspective:1200px]"
      onPointerMove={onPointer}
      onPointerLeave={reset}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative aspect-[3/4] w-[260px] sm:w-[320px] rounded-[1.75rem] glass-strong p-1 shadow-[0_30px_80px_-20px_rgba(255,120,20,0.4)]"
      >
        {/* Card face */}
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-carbon-700 to-carbon-900">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-900 via-carbon-900/40 to-transparent" />

          {/* Sheen */}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.18) 48%, transparent 60%)",
            }}
            animate={{ x: ["-60%", "60%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-4">
            <Badge variant="orange">
              <Sparkles className="h-3 w-3" /> Fraction #4,312
            </Badge>
            <span className="font-mono text-[10px] text-neon-cyan">
              ERC-1155
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-xs text-muted-foreground">Rolex Daytona</p>
            <p className="text-sm font-semibold">
              &apos;Paul Newman&apos; · 6239
            </p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase text-muted-foreground">
                  Price / share
                </p>
                <p className="text-lg font-bold text-neon-orange">$18.50</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase text-muted-foreground">
                  Owned
                </p>
                <p className="text-sm font-semibold">73.4%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating glow under the card */}
      <div className="absolute -bottom-8 left-1/2 h-16 w-3/4 -translate-x-1/2 rounded-full bg-neon-orange/30 blur-3xl" />
    </div>
  );
}

export function Hero() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Layered parallax — each layer drifts at a different rate.
  const yHeadline = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yGlow = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Scroll-pressure mapping: faster scroll → faster packet flow.
  React.useEffect(() => {
    return scrollYProgress.on("change", () => pulseNetwork(0.04));
  }, [scrollYProgress]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pt-20"
    >
      {/* Parallax ambient glows (the global fiber network sits behind this). */}
      <motion.div
        style={{ y: yGlow }}
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-neon-orange/20 blur-[120px]"
      />
      <motion.div
        style={{ y: yGlow }}
        className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-neon-cyan/15 blur-[120px]"
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-10 py-10 md:flex-row md:justify-between"
      >
        {/* Copy + staggered spring reveal */}
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="show"
          style={{ y: yHeadline }}
          className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left"
        >
          <motion.div variants={stagger.item}>
            <Badge variant="cyan" className="mb-5">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-neon-cyan" />
              Live on Ethereum · Polygon · Base
            </Badge>
          </motion.div>

          <motion.h1
            variants={stagger.item}
            className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="block">Fractionalize</span>
            <span className="block text-grad">Legend</span>
          </motion.h1>

          <motion.p
            variants={stagger.item}
            className="mt-5 max-w-md text-balance text-base text-muted-foreground sm:text-lg"
          >
            Own provable fractions of graded TCG, grail watches and blue-chip
            art. Trade predictions. Battle in the arena. All on-chain, all
            dangerously smooth.
          </motion.p>

          <motion.div
            variants={stagger.item}
            className="mt-7 hidden items-center gap-6 md:flex"
          >
            <Stat label="Assets vaulted" value="1,284" />
            <div className="h-8 w-px bg-white/10" />
            <Stat label="Volume" value={`$${formatCompact(48_200_000)}`} />
            <div className="h-8 w-px bg-white/10" />
            <Stat label="Fraction holders" value="92K" />
          </motion.div>
        </motion.div>

        {/* Breathing 3D fractional card */}
        <motion.div
          style={{ y: yCard }}
          variants={stagger.item}
          initial="hidden"
          animate="show"
          className="shrink-0"
        >
          <FractionalCard3D />
        </motion.div>
      </motion.div>

      {/* Bottom-third CTAs — thumb-first per Apex Mobile laws */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mb-10 flex w-full max-w-md flex-col gap-3 sm:mb-16 sm:flex-row"
      >
        <Button asChild size="lg" className="flex-1">
          <Link href="/fractionalize" onClick={() => pulseNetwork(0.8)}>
            <Sparkles className="h-5 w-5" />
            Fractionalize an asset
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="glass" className="flex-1">
          <Link href="/predict">
            <TrendingUp className="h-5 w-5 text-neon-cyan" />
            Trade predictions
          </Link>
        </Button>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
