import { DivisionTeam } from "@/types/division"
import { getTeamLogo } from "@/assets/teamLogos"
import { Link } from "react-router-dom"

type StandingsTableProps = {
  teams: DivisionTeam[]
}

export default function StandingsTable({ teams }: StandingsTableProps) {
  // Sort by Wins, then by Ties
  const sortedTeams = [...teams].sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins
    return (b.ties || 0) - (a.ties || 0)
  })

  // Helper to extract team nickname (e.g., "Minnesota Vikings" -> "Vikings")
  const getTeamNickname = (fullName: string) => {
    const parts = fullName.trim().split(" ")
    return parts.length > 1 ? parts[parts.length - 1] : fullName
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60">
      {/* Header */}
      <div className="grid grid-cols-[1fr_28px_28px_28px_48px] items-center border-b border-slate-800/80 bg-slate-950/80 px-2 py-3 text-[11px] font-black tracking-wider text-slate-400 uppercase sm:grid-cols-[1fr_50px_50px_50px_70px_110px] sm:px-4 sm:text-xs">
        <span>Team</span>
        <span className="text-center">W</span>
        <span className="text-center">L</span>
        <span className="text-center">T</span>
        <span className="text-center">PCT</span>
        <span className="hidden text-center sm:block">Form</span>
      </div>

      {/* Rows */}
      {sortedTeams.map((team, index) => {
        const ties = team.ties || 0
        const totalGames = team.wins + team.losses + ties
        
        // NFL Win Percentage formula including ties as 0.5 wins
        const effectiveWins = team.wins + 0.5 * ties
        const pct = totalGames > 0 ? (effectiveWins / totalGames).toFixed(3) : ".000"
        const winPercentage = totalGames > 0 ? (effectiveWins / totalGames) * 100 : 0
        const nickname = getTeamNickname(team.team)

        return (
          <div
            key={team.team}
            className="grid grid-cols-[1fr_28px_28px_28px_48px] items-center border-b border-slate-800/60 px-2 py-3 transition-colors last:border-b-0 hover:bg-slate-800/50 sm:grid-cols-[1fr_50px_50px_50px_70px_110px] sm:px-4 sm:py-3.5"
          >
            {/* Team Info */}
            <Link
              to={`/teams/${team.abbreviation.toLowerCase()}`}
              className="group flex min-w-0 items-center gap-1.5 overflow-hidden sm:gap-3"
            >
              <span className="w-3 shrink-0 text-[10px] font-bold text-slate-500 sm:w-4 sm:text-xs">
                {index + 1}
              </span>

              <img
                src={getTeamLogo(team.team)}
                alt={team.team}
                className="h-5 w-5 shrink-0 object-contain transition-transform group-hover:scale-110 sm:h-8 sm:w-8"
              />

              <div className="min-w-0 flex-1 truncate">
                {/* Full Team Name on Desktop */}
                <span className="hidden truncate text-sm font-bold text-white group-hover:text-sky-300 sm:inline">
                  {team.team}
                </span>
                {/* Team Nickname (e.g. Vikings) on Mobile */}
                <span className="truncate text-xs font-extrabold text-white group-hover:text-sky-300 sm:hidden">
                  {nickname}
                </span>
              </div>
            </Link>

            {/* Wins */}
            <span className="text-center text-xs font-black text-white sm:text-sm">
              {team.wins}
            </span>

            {/* Losses */}
            <span className="text-center text-xs font-medium text-slate-400 sm:text-sm">
              {team.losses}
            </span>

            {/* Ties */}
            <span className="text-center text-xs font-medium text-slate-400 sm:text-sm">
              {ties}
            </span>

            {/* Win Percentage */}
            <span className="text-center text-[10px] font-bold text-sky-400 sm:text-xs">
              {pct}
            </span>

            {/* Win Bar Indicator (Desktop Only) */}
            <div className="hidden px-2 sm:block">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all duration-500"
                  style={{ width: `${winPercentage}%` }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}