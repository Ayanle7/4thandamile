import { DivisionTeam } from "@/types/division"
import { getTeamLogo } from "@/assets/teamLogos"
import { Link } from "react-router-dom"

type StandingsTableProps = {
  teams: DivisionTeam[]
}

export default function StandingsTable({ teams }: StandingsTableProps) {
  // Sort teams by wins descending
  const sortedTeams = [...teams].sort((a, b) => b.wins - a.wins)

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60">
      {/* Header */}
      <div className="grid grid-cols-[1fr_50px_50px_70px_80px] sm:grid-cols-[1fr_60px_60px_80px_120px] items-center border-b border-slate-800/80 bg-slate-950/80 px-4 py-3 text-xs font-black tracking-wider text-slate-400 uppercase">
        <span>Team</span>
        <span className="text-center">W</span>
        <span className="text-center">L</span>
        <span className="text-center">PCT</span>
        <span className="text-center">Form</span>
      </div>

      {/* Rows */}
      {sortedTeams.map((team, index) => {
        const totalGames = team.wins + team.losses
        const pct = totalGames > 0 ? (team.wins / totalGames).toFixed(3) : ".000"
        const winPercentage = totalGames > 0 ? (team.wins / totalGames) * 100 : 0

        return (
          <div
            key={team.team}
            className="grid grid-cols-[1fr_50px_50px_70px_80px] sm:grid-cols-[1fr_60px_60px_80px_120px] items-center border-b border-slate-800/60 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-slate-800/50"
          >
            {/* Team Info */}
            <Link
              to={`/teams/${team.abbreviation.toLowerCase()}`}
              className="group flex items-center gap-3 overflow-hidden"
            >
              <span className="w-4 text-xs font-bold text-slate-500">
                {index + 1}
              </span>

              <img
                src={getTeamLogo(team.team)}
                alt={team.team}
                className="h-8 w-8 object-contain transition-transform group-hover:scale-110"
              />

              <div className="flex flex-col truncate">
                <span className="truncate text-sm font-bold text-white group-hover:text-sky-300">
                  {team.team}
                </span>
                <span className="text-[10px] font-bold text-slate-500 sm:hidden">
                  {team.abbreviation}
                </span>
              </div>
            </Link>

            {/* Wins */}
            <span className="text-center text-sm font-black text-white">
              {team.wins}
            </span>

            {/* Losses */}
            <span className="text-center text-sm font-medium text-slate-400">
              {team.losses}
            </span>

            {/* Win Percentage */}
            <span className="text-center text-xs font-bold text-sky-400">
              {pct}
            </span>

            {/* Win Bar Indicator */}
            <div className="px-2">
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