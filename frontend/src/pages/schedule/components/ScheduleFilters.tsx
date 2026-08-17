import { Team } from "@/types/team"

type Props = {
  teams: Team[]
  selectedTeam: string
  selectedConference: string
  setSelectedTeam: (team: string) => void
  setSelectedConference: (conference: string) => void
}

export default function ScheduleFilters({
  teams,
  selectedTeam,
  selectedConference,
  setSelectedTeam,
  setSelectedConference,
}: Props) {
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-4">

      {/* Team */}
      <select
        value={selectedTeam}
        onChange={(event) =>
          setSelectedTeam(event.target.value)
        }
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
        <option value="">
          All Teams
        </option>

        {teams.map((team) => (
          <option
            key={team.id}
            value={team.abbreviation}
          >
            {team.name}
          </option>
        ))}
      </select>

      {/* Conference */}
      <select
        value={selectedConference}
        onChange={(event) =>
          setSelectedConference(event.target.value)
        }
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
        <option value="">
          All Conferences
        </option>

        <option value="AFC">
          AFC
        </option>

        <option value="NFC">
          NFC
        </option>
      </select>

    </div>
  )
}