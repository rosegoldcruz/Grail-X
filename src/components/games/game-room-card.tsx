"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Users, Swords, Trophy, Radio } from "lucide-react";
import type { GameRoom } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatUSD } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { pulseNetwork } from "@/lib/network-signal";

const STATUS: Record<
  GameRoom["status"],
  { label: string; variant: "orange" | "cyan" | "up" }
> = {
  live: { label: "Live", variant: "orange" },
  filling: { label: "Filling", variant: "cyan" },
  starting: { label: "Starting", variant: "up" },
};

export function GameRoomCard({ room }: { room: GameRoom }) {
  const full = room.players >= room.capacity;
  const fillPct = (room.players / room.capacity) * 100;
  const status = STATUS[room.status];

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={spring.snappy}
      className={cn(
        "relative flex flex-col gap-4 rounded-3xl glass-strong p-5",
        room.status === "live" && "ring-1 ring-neon-orange/30"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          {room.mode === "tcg-battle" ? (
            <Swords className="h-5 w-5 text-neon-orange" />
          ) : (
            <Trophy className="h-5 w-5 text-neon-cyan" />
          )}
          <div>
            <h3 className="text-sm font-semibold">{room.name}</h3>
            <p className="text-[11px] text-muted-foreground">{room.region}</p>
          </div>
        </div>
        <Badge variant={status.variant}>
          {room.status === "live" && <Radio className="h-3 w-3 animate-pulse-glow" />}
          {status.label}
        </Badge>
      </div>

      {/* Seat fill */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" /> Seats
          </span>
          <span className="font-medium text-foreground">
            {room.players}/{room.capacity}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${fillPct}%` }}
            viewport={{ once: true }}
            transition={spring.soft}
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-blue-400"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div>
          <p className="text-[10px] uppercase text-muted-foreground">Buy-in</p>
          <p className="font-semibold">
            {room.buyIn === 0 ? "Free" : formatUSD(room.buyIn)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase text-muted-foreground">Pot</p>
          <p className="font-semibold text-neon-orange">
            {room.prizePool === 0 ? "—" : formatUSD(room.prizePool)}
          </p>
        </div>
      </div>

      <Button
        onClick={() => pulseNetwork(0.6)}
        disabled={full && room.status !== "live"}
        className="w-full"
      >
        {full && room.status !== "live"
          ? "Room full"
          : room.status === "live"
            ? "Spectate"
            : "Join room"}
      </Button>
    </motion.article>
  );
}
