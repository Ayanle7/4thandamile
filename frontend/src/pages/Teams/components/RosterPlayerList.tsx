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
      <p className="py-8 text-center text-sm text-slate-500">
        No players found.
      </p>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      {players.map((player) => (
        <RosterPlayerRow
          key={player.id}
          player={player}
        />
      ))}
    </div>
  )
}