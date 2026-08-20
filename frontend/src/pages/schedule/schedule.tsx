import { useState } from "react"

import { Card } from "@/components/ui/card"

import { useSchedule } from "./hooks/useSchedule"
import { useTeams } from "./hooks/useTeams"

import WeekNavigation from "./components/WeekNavigation"
import ScheduleFilters from "./components/ScheduleFilters"
import ScheduleList from "./components/ScheduleList"

export default function Schedule() {
  const [week, setWeek] = useState(1)
  const [selectedTeam, setSelectedTeam] = useState("")
  const [selectedConference, setSelectedConference] = useState("")

  const {
    games,
    loading: gamesLoading,
  } = useSchedule(week)

  const {
    teams,
    loading: teamsLoading,
  } = useTeams()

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

  if (gamesLoading || teamsLoading) {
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
          <WeekNavigation
            week={week}
            setWeek={setWeek}
          />

          {/* Current week */}
          <div className="border-b px-6 py-5">

            <div className="text-center">
              <h2 className="text-xl font-bold">
                Week {week}
              </h2>

              <p className="text-sm text-gray-500">
                {filteredGames.length} games
              </p>
            </div>

            <ScheduleFilters
              teams={teams}
              selectedTeam={selectedTeam}
              selectedConference={selectedConference}
              setSelectedTeam={setSelectedTeam}
              setSelectedConference={setSelectedConference}
            />

          </div>

          {/* Games */}
          <ScheduleList games={filteredGames} />

        </Card>

      </div>

    </main>
  )
}