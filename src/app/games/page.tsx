import { PageShell, SectionHeader } from "@/components/layout/page-shell";
import { GameRoomCard } from "@/components/games/game-room-card";
import { Leaderboard } from "@/components/games/leaderboard";
import { getRooms, getLeaderboard } from "@/lib/data";

export const metadata = { title: "Arena · Grail-X" };

export default async function GamesPage() {
  const [rooms, leaderboard] = await Promise.all([
    getRooms(),
    getLeaderboard(),
  ]);

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Game Rooms"
        title="Enter the arena"
        description="Real-time TCG battle rooms and prediction tournaments. The network background intensifies as games go live. Spectate, climb the ranks, win the pot."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
          {rooms.map((r) => (
            <GameRoomCard key={r.id} room={r} />
          ))}
        </div>
        <div className="lg:col-span-1">
          <Leaderboard entries={leaderboard} />
        </div>
      </div>
    </PageShell>
  );
}
