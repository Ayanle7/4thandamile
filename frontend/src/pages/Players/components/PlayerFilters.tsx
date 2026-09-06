import { Team } from "@/types/team"

interface PlayerPosition {
  value: string
  label: string
}

interface PlayerFiltersProps {
  teams: Team[]
  positions: PlayerPosition[]
  selectedTeam: string
  selectedPosition: string
  selectedStatus: string
  onTeamChange: (value: string) => void
  onPositionChange: (value: string) => void
  onStatusChange: (value: string) => void
}

export default function PlayerFilters({
  teams,
  positions,
  selectedTeam,
  selectedPosition,
  selectedStatus,
  onTeamChange,
  onPositionChange,
  onStatusChange,
}: PlayerFiltersProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4">

      {/* Team */}
      <select
        value={selectedTeam}
        onChange={(event) => onTeamChange(event.target.value)}
        className="
          rounded-md
          border
          bg-white
          px-3
          py-2
          text-sm
          shadow-sm
          outline-none
          focus:ring-2
          focus:ring-gray-300
        "
      >
        <option value="">All Teams</option>

        {teams.map((team) => (
          <option key={team.id} value={team.abbreviation}>
            {team.name}
          </option>
        ))}
      </select>

      {/* Position */}
      <select
        value={selectedPosition}
        onChange={(event) => onPositionChange(event.target.value)}
        className="
          rounded-md
          border
          bg-white
          px-3
          py-2
          text-sm
          shadow-sm
          outline-none
          focus:ring-2
          focus:ring-gray-300
        "
      >
        <option value="">All Positions</option>

        {positions.map((position) => (
          <option key={position.value} value={position.value}>
            {position.label}
          </option>
        ))}
      </select>

      {/* Status */}
      <select
        value={selectedStatus}
        onChange={(event) => onStatusChange(event.target.value)}
        className="
          rounded-md
          border
          bg-white
          px-3
          py-2
          text-sm
          shadow-sm
          outline-none
          focus:ring-2
          focus:ring-gray-300
        "
      >
        
        <option value="active">Active Roster</option>
        <option value="ir">Injured Reserve</option>
        <option value="practice">Practice Squad</option>
        <option value="">All Players</option>
        
      </select>

    </div>
  )
}