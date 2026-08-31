import { Player } from "@/types/player"
import PlayerCard from "@/pages/Players/components/PlayerCard"

interface TeamRosterProps {
  players: Player[]
}

export default function TeamRoster({
  players,
}: TeamRosterProps) {
  const offense = players.filter((player) =>
    ["QB", "RB", "FB", "WR", "TE", "OL"].includes(player.position)
  )

  const defense = players.filter((player) =>
    ["DL", "LB", "DB"].includes(player.position)
  )

  const specialTeams = players.filter((player) =>
    ["K", "P", "LS", "KR"].includes(player.position)
  )

  const renderPlayers = (players: Player[]) => {
    if (players.length === 0) {
      return (
        <p className="py-8 text-center text-sm text-gray-500">
          No players found.
        </p>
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

  return (
    <div className="space-y-10">
      {/* Offense */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">
          Offense
        </h2>

        {renderPlayers(offense)}
      </section>

      {/* Defense */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">
          Defense
        </h2>

        {renderPlayers(defense)}
      </section>

      {/* Special Teams */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">
          Special Teams
        </h2>

        {renderPlayers(specialTeams)}
      </section>
    </div>
  )
}