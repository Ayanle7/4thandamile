import { getTeamLogo } from "@/assets/teamLogos"
import { GameTeam } from "@/types/game"

interface GameMatchupProps {
  homeTeam: GameTeam
  awayTeam: GameTeam
  homeScore: number | null
  awayScore: number | null
}

export default function GameMatchup({
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
}: GameMatchupProps) {
  return (
    <div className="grid grid-cols-3 items-center">
      {/* Away team */}
      <div className="flex flex-col items-center text-center">
        <img
          src={getTeamLogo(awayTeam.name)}
          alt={awayTeam.name}
          className="h-24 w-24 object-contain"
        />

        <h2 className="mt-3 text-lg font-bold">
          {awayTeam.name}
        </h2>

        <span className="mt-1 text-sm text-gray-500">
          {awayTeam.abbreviation}
        </span>

        <p className="mt-2 text-4xl font-bold">
          {awayScore ?? "-"}
        </p>
      </div>

      {/* VS */}
      <div className="flex justify-center">
        <span className="text-sm font-semibold text-gray-400">
          VS
        </span>
      </div>

      {/* Home team */}
      <div className="flex flex-col items-center text-center">
        <img
          src={getTeamLogo(homeTeam.name)}
          alt={homeTeam.name}
          className="h-24 w-24 object-contain"
        />

        <h2 className="mt-3 text-lg font-bold">
          {homeTeam.name}
        </h2>

        <span className="mt-1 text-sm text-gray-500">
          {homeTeam.abbreviation}
        </span>

        <p className="mt-2 text-4xl font-bold">
          {homeScore ?? "-"}
        </p>
      </div>
    </div>
  )
}