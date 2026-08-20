import { Game } from "@/types/game"
import { getTeamLogo } from "@/assets/teamLogos"

type Props = {
  game: Game
}

export default function GameCard({ game }: Props) {
  const kickoff = new Date(game.kickoff)

  return (
    <div
      className="
        flex
        w-full
        cursor-pointer
        flex-col
        items-center
        justify-center
        gap-1
        border-b
        px-4
        py-4
        transition-colors
        last:border-b-0
        hover:bg-gray-100
      "
    >

      {/* Matchup */}
      <div className="flex items-center justify-center gap-4">

        {/* Away */}
        <div className="flex w-32 items-center justify-end gap-3">
          <span className="text-sm font-semibold">
            {game.away_team.abbreviation}
          </span>

          <img
            src={getTeamLogo(game.away_team.name)}
            alt={game.away_team.name}
            className="h-8 w-8 object-contain"
          />
        </div>

        {/* @ */}
        <span className="text-sm font-bold text-gray-400">
          @
        </span>

        {/* Home */}
        <div className="flex w-32 items-center gap-3">
          <img
            src={getTeamLogo(game.home_team.name)}
            alt={game.home_team.name}
            className="h-8 w-8 object-contain"
          />

          <span className="text-sm font-semibold">
            {game.home_team.abbreviation}
          </span>
        </div>

      </div>

      {/* Date */}
      <p className="text-xs text-gray-500">
        {kickoff.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })}
      </p>

      {/* Time */}
      <p className="text-xs font-medium text-gray-600">
        {kickoff.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })}
      </p>

    </div>
  )
}