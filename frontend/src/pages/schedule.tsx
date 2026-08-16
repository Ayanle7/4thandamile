import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { getGames } from "@/api/schedules/scheduleApi"
import { Game } from "@/types/game"
import { Card } from "@/components/ui/card"
import { getTeamLogo } from "@/assets/teamLogos"
import { Team } from "@/types/team"
import { getTeams } from "@/api/teams/teamApi"


export default function Schedule() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [week, setWeek] = useState(1)
  const [selectedTeam, setSelectedTeam] = useState("")
  const [selectedConference, setSelectedConference] = useState("")
  const [teams, setTeams] = useState<Team[]>([])

  const weeks = Array.from({ length: 18 }, (_, index) => index + 1)

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true)

        const data = await getGames(2026, week)
        setGames(data)
      } catch (error) {
        console.error("Failed to fetch games:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [week])

  const filteredGames = games.filter((game) => {
  const matchesTeam =
    !selectedTeam ||
    game.home_team.abbreviation === selectedTeam ||
    game.away_team.abbreviation === selectedTeam

  const matchesConference =
    !selectedConference ||
    game.home_team.conference === selectedConference ||
    game.away_team.conference === selectedConference

  return matchesTeam && matchesConference
  })

  useEffect(() => {
  const fetchTeams = async () => {
    try {
      const data = await getTeams()
      setTeams(data)
    } catch (error) {
      console.error("Failed to fetch teams:", error)
    }
  }

  fetchTeams()
  }, [])
  

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-5xl text-center">
          Loading schedule...
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">

      <div className="mx-auto w-full max-w-5xl">

        {/* Page heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            2026 NFL Schedule
          </h1>

          <p className="mt-2 text-gray-600">
            View the regular season schedule by week.
          </p>
        </div>

        <Card className="overflow-hidden bg-white">

          {/* Week navigation */}
          <div className="flex items-center border-b">

            {/* Previous week */}
            <button
              onClick={() =>
                setWeek((current) => Math.max(1, current - 1))
              }
              disabled={week === 1}
              aria-label="Previous week"
              className="
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                transition-colors
                hover:bg-gray-100
                disabled:cursor-not-allowed
                disabled:opacity-30
              "
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Weeks */}
            <div className="flex flex-1 overflow-x-auto">
              {weeks.map((weekNumber) => (
                <button
                  key={weekNumber}
                  onClick={() => setWeek(weekNumber)}
                  className={`
                    whitespace-nowrap
                    px-4
                    py-4
                    text-sm
                    font-semibold
                    transition-colors
                    ${
                      week === weekNumber
                        ? "border-b-2 border-black text-black"
                        : "text-gray-500 hover:text-black"
                    }
                  `}
                >
                  Week {weekNumber}
                </button>
              ))}
            </div>

            {/* Next week */}
            <button
              onClick={() =>
                setWeek((current) => Math.min(18, current + 1))
              }
              disabled={week === 18}
              aria-label="Next week"
              className="
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                transition-colors
                hover:bg-gray-100
                disabled:cursor-not-allowed
                disabled:opacity-30
              "
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>

          {/* Current week */}
          <div className="border-b px-6 py-5">

            {/* Week heading */}
            <div className="text-center">
              <h2 className="text-xl font-bold">
                Week {week}
              </h2>

              <p className="text-sm text-gray-500">
                {filteredGames.length} games
              </p>
            </div>

            {/* Filters */}
            <div className="mt-4 flex flex-wrap justify-center gap-4">

              {/* Team filter */}
              <select
                value={selectedTeam}
                onChange={(event) => setSelectedTeam(event.target.value)}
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

              {/* Conference filter */}
              <select
                value={selectedConference}
                onChange={(event) => setSelectedConference(event.target.value)}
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
                <option value="">All Conferences</option>
                <option value="AFC">AFC</option>
                <option value="NFC">NFC</option>
              </select>

            </div>

          </div>

          {/* Fixtures */}
          <div>
            {filteredGames.map((game) => (
              <div
                key={game.id}
                className="
                  flex
                  w-full
                  cursor-pointer
                  flex-col
                  items-center
                  justify-center
                  gap-1
                  border-b
                  px-4
                  py-4
                  transition-colors
                  last:border-b-0
                  hover:bg-gray-100
                "
              >

                {/* Matchup */}
                <div className="flex items-center justify-center gap-4">

                  {/* Away team */}
                  <div className="flex w-32 items-center justify-end gap-3">
                    <span className="text-sm font-semibold">
                      {game.away_team.abbreviation}
                    </span>

                    <img
                      src={getTeamLogo(game.away_team.name)}
                      alt={game.away_team.name}
                      className="h-8 w-8 object-contain"
                    />
                  </div>

                  {/* @ */}
                  <span className="text-sm font-bold text-gray-400">
                    @
                  </span>

                  {/* Home team */}
                  <div className="flex w-32 items-center gap-3">
                    <img
                      src={getTeamLogo(game.home_team.name)}
                      alt={game.home_team.name}
                      className="h-8 w-8 object-contain"
                    />

                    <span className="text-sm font-semibold">
                      {game.home_team.abbreviation}
                    </span>
                  </div>

                </div>

                {/* Date */}
                <p className="text-xs text-gray-500">
                  {new Date(game.kickoff).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </p>

                {/* Time */}
                <p className="text-xs font-medium text-gray-600">
                  {new Date(game.kickoff).toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>

              </div>
            ))}
          </div>

        </Card>

      </div>

    </main>
  )
}