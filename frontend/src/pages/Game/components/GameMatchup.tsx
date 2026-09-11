import { getTeamLogo } from "@/assets/teamLogos"
import { Game } from "@/types/game"

interface GameMatchupProps {
  game: Game
  userTimeZone?: string
}

export default function GameMatchup({ game, userTimeZone }: GameMatchupProps) {
  const { home_team, away_team, home_score, away_score, kickoff } = game
  const kickoffDate = kickoff ? new Date(kickoff) : null

  return (
    <div className="grid grid-cols-3 items-center">
      {/* Away team */}
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 p-2.5 shadow-inner sm:h-28 sm:w-28 sm:rounded-2xl sm:p-3">
          <img
            src={getTeamLogo(away_team.name)}
            alt={away_team.name}
            className="h-full w-full object-contain"
          />
        </div>

        <h2 className="mt-2 text-xs font-black text-white sm:mt-3 sm:text-2xl">
          {away_team.name}
        </h2>

        <span className="mt-0.5 text-[10px] font-bold text-slate-500 sm:text-xs">
          {away_team.abbreviation}
        </span>

        <p className="mt-2 text-2xl font-black text-sky-400 sm:mt-3 sm:text-5xl">
          {away_score ?? "-"}
        </p>
      </div>

      {/* Center Details / VS */}
      <div className="flex flex-col items-center justify-center text-center">
        <span className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-0.5 text-[10px] font-black text-slate-500 sm:px-3 sm:py-1 sm:text-xs">
          VS
        </span>

        {kickoffDate && (
          <div className="mt-3 flex flex-col items-center gap-0.5 sm:mt-4">
            <span className="text-[10px] font-bold text-slate-400 sm:text-xs">
              {kickoffDate.toLocaleDateString("en-US", {
                timeZone: userTimeZone,
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
            <span className="text-xs font-black text-slate-200 sm:text-sm">
              {kickoffDate.toLocaleTimeString("en-GB", {
                timeZone: userTimeZone,
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              })}
            </span>
          </div>
        )}
      </div>

      {/* Home team */}
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 p-2.5 shadow-inner sm:h-28 sm:w-28 sm:rounded-2xl sm:p-3">
          <img
            src={getTeamLogo(home_team.name)}
            alt={home_team.name}
            className="h-full w-full object-contain"
          />
        </div>

        <h2 className="mt-2 text-xs font-black text-white sm:mt-3 sm:text-2xl">
          {home_team.name}
        </h2>

        <span className="mt-0.5 text-[10px] font-bold text-slate-500 sm:text-xs">
          {home_team.abbreviation}
        </span>

        <p className="mt-2 text-2xl font-black text-sky-400 sm:mt-3 sm:text-5xl">
          {home_score ?? "-"}
        </p>
      </div>
    </div>
  )
}