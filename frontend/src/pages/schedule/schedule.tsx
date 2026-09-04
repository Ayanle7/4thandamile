import { useState } from "react"

import { Card } from "@/components/ui/card"

import { useSchedule } from "./hooks/useSchedule"
import { useTeams } from "./hooks/useTeams"

import WeekNavigation from "./components/WeekNavigation"
import ScheduleFilters from "./components/ScheduleFilters"
import ScheduleList from "./components/ScheduleList"

export default function Schedule() {
  const [week, setWeek] = useState(1)
  const [selectedTeams, setSelectedTeams] = useState<string[]>([])

  const {
    games,
    loading: gamesLoading,
  } = useSchedule(week)

  const {
    teams,
    loading: teamsLoading,
  } = useTeams()

  const filteredGames = games.filter((game) => {
    if (selectedTeams.length === 0) {
      return true
    }

    return (
      selectedTeams.includes(game.home_team.abbreviation) ||
      selectedTeams.includes(game.away_team.abbreviation)
    )
  })


  const teamsWithGames = selectedTeams.filter((team) =>
    games.some(
      (game) =>
        game.home_team.abbreviation === team ||
        game.away_team.abbreviation === team
    )
  )

  const teamsOnBye = selectedTeams.filter(
    (team) => !teamsWithGames.includes(team)
  )

  const byeTeamNames = teams
    .filter((team) => teamsOnBye.includes(team.abbreviation))
    .map((team) => team.name)

  if (teamsLoading) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-5xl text-center">
          Loading schedule...
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-orange-50 px-4 pt-24 pb-12">
      <div className="mx-auto w-full max-w-5xl">

        {/* Page heading */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-blue-950 text-white shadow-lg">
          <div className="px-6 py-8 sm:px-8 sm:py-10">

            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-orange-500 sm:w-12" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                2026 Season
              </span>

              <span className="h-px w-8 bg-orange-500 sm:w-12" />
            </div>

            <h1 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
              NFL Schedule
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-center text-sm text-gray-300 sm:text-base">
              Follow every game of the regular season, organised by week.
            </p>

          </div>
        </div>

        <Card className="overflow-hidden bg-slate-900">

          {/* Week navigation */}
          <WeekNavigation
            week={week}
            setWeek={setWeek}
          />

          {/* Current week */}
          <div className="border-b border-slate-700 bg-slate-900 px-6 py-5">

            <div className="text-center">

              <h2 className="text-xl font-bold text-white">
                Week {week}
              </h2>

              <p className="text-sm text-slate-400">
                {gamesLoading
                  ? "Loading games..."
                  : `${filteredGames.length} games`}
              </p>

            </div>

            {/* Team filters */}
            <ScheduleFilters
              teams={teams}
              selectedTeams={selectedTeams}
              setSelectedTeams={setSelectedTeams}
            />

          </div>

          {/* Games */}
          {gamesLoading ? (
            <div className="flex items-center justify-center bg-slate-900 py-12">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-600 border-t-orange-500" />
            </div>
          ) : (
            <div className="bg-slate-900">

              {/* Bye message */}
              {selectedTeams.length > 0 && teamsOnBye.length > 0 && (
                <div className="border-b border-slate-700 px-6 py-6 text-center">
                  <h3 className="text-lg font-bold text-white">
                    {byeTeamNames.length === 1
                      ? `${byeTeamNames[0]} are on a bye this week.`
                      : "Some selected teams are on a bye this week."}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {byeTeamNames.length === 1
                      ? `${byeTeamNames[0]} don't have a game scheduled for Week ${week}.`
                      : `${byeTeamNames.join(", ")} don't have a game scheduled for Week ${week}.`}
                  </p>
                </div>
              )}

              {/* Games */}
              {filteredGames.length > 0 ? (
                <ScheduleList games={filteredGames} />
              ) : (
                <div className="px-6 py-10 text-center text-slate-400">
                  None of your selected teams have a game this week.
                </div>
              )}

            </div>
          )}

        </Card>

      </div>
    </main>
  )
}