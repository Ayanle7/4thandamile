import { getTeamLogo } from "@/assets/teamLogos"
import { DivisionTeam } from "@/types/division"

type StandingsTableProps = {
  teams: DivisionTeam[]
}

export default function StandingsTable({
  teams,
}: StandingsTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_80px_80px] border-b bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-500">
        <span>Team</span>
        <span className="text-center">W</span>
        <span className="text-center">L</span>
      </div>

      {/* Teams */}
      {teams.map((team) => (
        <div
          key={team.name}
          className="
            grid
            grid-cols-[1fr_80px_80px]
            items-center
            border-b
            px-4
            py-3
            last:border-b-0
            hover:bg-gray-50
          "
        >
          <div className="flex items-center gap-3">
            <img
              src={getTeamLogo(team.name)}
              alt={team.name}
              className="h-8 w-8 object-contain"
            />

            <span className="font-medium">
              {team.name}
            </span>
          </div>

          <span className="text-center font-semibold">
            {team.wins}
          </span>

          <span className="text-center font-semibold">
            {team.losses}
          </span>
        </div>
      ))}
    </div>
  )
}