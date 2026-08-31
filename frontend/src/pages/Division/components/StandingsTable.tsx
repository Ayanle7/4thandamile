import { DivisionTeam } from "@/types/division"
import { getTeamLogo } from "@/assets/teamLogos"
import { Link } from "react-router-dom"


type StandingsTableProps = {
  teams: DivisionTeam[]
}

export default function StandingsTable({
  teams,
}: StandingsTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border">
      {/* Header */}
      <div className="grid grid-cols-[1fr_60px_60px] border-b bg-gray-50 px-4 py-3 text-sm font-semibold">
        <span>Team</span>
        <span className="text-center">W</span>
        <span className="text-center">L</span>
      </div>

      {/* Teams */}
      {teams.map((team) => (
        <div
          key={team.name}
          className="grid grid-cols-[1fr_60px_60px] items-center border-b px-4 py-3 last:border-b-0"
        >
         <Link
            to={`/teams/${team.abbreviation.toLowerCase()}`}
            className="flex items-center gap-3 transition-opacity hover:opacity-70"
          >
            <img
              src={getTeamLogo(team.name)}
              alt={team.name}
              className="h-8 w-8 object-contain"
            />

            <span className="text-sm font-semibold">
              {team.name}
            </span>
          </Link>

          <span className="text-center text-sm">
            {team.wins}
          </span>

          <span className="text-center text-sm">
            {team.losses}
          </span>
        </div>
      ))}
    </div>
  )
}