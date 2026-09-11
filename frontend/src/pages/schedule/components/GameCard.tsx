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
        gap-1.5
        border-b
        border-slate-800
        bg-slate-900/90
        px-3
        py-4
        transition-colors
        last:border-b-0
        hover:bg-slate-800/80
        sm:px-4
        sm:py-5
      "
    >
      {/* Matchup */}
      <div className="flex w-full items-center justify-between sm:justify-center sm:gap-4">

        {/* Away */}
        <div className="flex flex-1 items-center justify-end gap-2 sm:w-32 sm:flex-initial sm:gap-3">
          <span className="truncate text-xs font-bold text-white group-hover:text-sky-300 sm:text-sm">
            {game.away_team.abbreviation}
          </span>

          <img
            src={getTeamLogo(game.away_team.name)}
            alt={game.away_team.name}
            className="h-7 w-7 object-contain sm:h-8 sm:w-8"
          />
        </div>

        {/* Score or @ */}
        <div className="mx-2 shrink-0 sm:mx-0">
          {game.status === "final" ? (
            <div className="flex flex-col items-center">
              <span className="text-xs font-black text-white sm:text-sm">
                {game.away_score} - {game.home_score}
              </span>

              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 sm:text-[10px]">
                Final
              </span>
            </div>
          ) : (
            <span className="text-xs font-black text-sky-400 sm:text-sm">
              @
            </span>
          )}
        </div>

        {/* Home */}
        <div className="flex flex-1 items-center gap-2 sm:w-32 sm:flex-initial sm:gap-3">
          <img
            src={getTeamLogo(game.home_team.name)}
            alt={game.home_team.name}
            className="h-7 w-7 object-contain sm:h-8 sm:w-8"
          />

          <span className="truncate text-xs font-bold text-white group-hover:text-sky-300 sm:text-sm">
            {game.home_team.abbreviation}
          </span>
        </div>

      </div>

      {kickoff ? (
        <>
          {/* Date */}
          <p className="mt-0.5 text-[11px] font-medium text-slate-400 sm:mt-1 sm:text-xs">
            {kickoff.toLocaleDateString("en-US", {
              timeZone: userTimeZone,
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </p>

          {/* Time (24-Hour Format) */}
          <p className="text-[11px] font-semibold text-slate-300 sm:text-xs">
            {kickoff.toLocaleTimeString("en-GB", {
              timeZone: userTimeZone,
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            })}
          </p>
        </>
      ) : (
        <p className="mt-0.5 text-[11px] font-medium text-slate-500 sm:mt-1 sm:text-xs">TBD</p>
      )}
    </div>
  )
}