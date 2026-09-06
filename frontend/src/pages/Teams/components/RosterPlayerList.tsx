import { Player } from "@/types/player"
import RosterPlayerRow from "./RosterPlayerRow"

interface RosterPlayerListProps {
  players: Player[]
}

export default function RosterPlayerList({
  players,
}: RosterPlayerListProps) {
  if (players.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-500">
        No players found.
      </p>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {players.map((player) => (
        <RosterPlayerRow
          key={player.id}
          player={player}
        />
      ))}
    </div>
  )
}