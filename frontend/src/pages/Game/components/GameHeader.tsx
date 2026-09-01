import { Game } from "@/types/game"
import GameMatchup from "./GameMatchup"

interface GameHeaderProps {
  game: Game
}

export default function GameHeader({ game }: GameHeaderProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="bg-black px-6 py-4 text-white">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold">
            {game.away_team.name} vs {game.home_team.name}
          </h1>

          <span className="text-sm text-gray-300">
            Week {game.week}
          </span>
        </div>
      </div>

      <div className="px-6 py-8">
        <GameMatchup
          homeTeam={game.home_team}
          awayTeam={game.away_team}
          homeScore={game.home_score}
          awayScore={game.away_score}
        />
      </div>
    </div>
  )
}