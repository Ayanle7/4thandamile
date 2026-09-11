import { Game } from "@/types/game"
import { getTeamLogo } from "@/assets/teamLogos"

type Props = {
  game: Game
  userTimeZone?: string
}

export default function GameCard({ game, userTimeZone }: Props) {
  const kickoff = game.kickoff ? new Date(game.kickoff) : null

  return (
    <div
      className="
        group
        flex
        w-full
        cursor-pointer
        flex-col
        items-center
        justify-center
        gap-1
        border-b
        border-slate-800
        bg-slate-900/90
        px-4
        py-5
        transition-colors
        last:border-b-0
        hover:bg-slate-800/80
      "
    >
      {/* Matchup */}
      <div className="flex items-center justify-center gap-4">

        {/* Away */}
        <div className="flex w-32 items-center justify-end gap-3">
          <span className="text-sm font-bold text-white group-hover:text-sky-300">
            {game.away_team.abbreviation}
          </span>

          <img
            src={getTeamLogo(game.away_team.name)}
            alt={game.away_team.name}
            className="h-8 w-8 object-contain"
          />
        </div>

        {/* @ */}
        {game.status === "final" ? (
          <div className="flex flex-col items-center">
            <span className="text-sm font-black text-white">
              {game.away_score} - {game.home_score}
            </span>

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Final
            </span>
          </div>
        ) : (
          <span className="text-sm font-black text-sky-400">
            @
          </span>
        )}

        {/* Home */}
        <div className="flex w-32 items-center gap-3">
          <img
            src={getTeamLogo(game.home_team.name)}
            alt={game.home_team.name}
            className="h-8 w-8 object-contain"
          />

          <span className="text-sm font-bold text-white group-hover:text-sky-300">
            {game.home_team.abbreviation}
          </span>
        </div>

      </div>

      {kickoff ? (
        <>
          {/* Date */}
          <p className="mt-1 text-xs font-medium text-slate-400">
            {kickoff.toLocaleDateString("en-US", {
              timeZone: userTimeZone,
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </p>

          {/* Time (24-Hour Format) */}
          <p className="text-xs font-semibold text-slate-300">
            {kickoff.toLocaleTimeString("en-GB", {
              timeZone: userTimeZone,
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            })}
          </p>
        </>
      ) : (
        <p className="mt-1 text-xs font-medium text-slate-500">TBD</p>
      )}
    </div>
  )
}