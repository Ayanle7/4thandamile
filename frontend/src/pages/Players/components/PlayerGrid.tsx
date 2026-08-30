import { Player } from "@/types/player"
import PlayerCard from "./PlayerCard"

interface PlayerGridProps {
  players: Player[]
}

export default function PlayerGrid({ players }: PlayerGridProps) {
  if (players.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        No players found.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {players.map((player) => (
        <PlayerCard
          key={player.id}
          player={player}
        />
      ))}
    </div>
  )
}