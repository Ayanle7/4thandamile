import { useState, useMemo } from "react"
import { Calendar, RefreshCw, AlertCircle, Sparkles, X, Clock } from "lucide-react"

import { Card } from "@/components/ui/card"
import { Game } from "@/types/game"

import { useSchedule } from "./hooks/useSchedule"
import { useTeams } from "./hooks/useTeams"

import WeekNavigation from "./components/WeekNavigation"
import ScheduleFilters from "./components/ScheduleFilters"
import ScheduleList from "./components/ScheduleList"

// 1. Define distinct slot keys
const SLOTS = {
  ALL: "ALL",
  UK_1800: "18:00 Slate",
  UK_2125: "21:05 / 21:25 Slate",
  PRIMETIME: "Primetime (Overnight)",
  EUROPE_1430: "14:30 Europe Slate",
} as const

// 2. Map UTC hours directly from game.kickoff
function getTimeSlot(game: Game): string {
  if (!game.kickoff) return SLOTS.UK_1800

  const date = new Date(game.kickoff)
  const utcHours = date.getUTCHours()

  if (utcHours >= 12 && utcHours <= 14) {
    return SLOTS.EUROPE_1430
  }

  if (utcHours >= 16 && utcHours <= 18) {
    return SLOTS.UK_1800
  }

  if (utcHours >= 19 && utcHours <= 22) {
    return SLOTS.UK_2125
  }

  return SLOTS.PRIMETIME
}

export default function Schedule() {
  const [week, setWeek] = useState(1)
  const [selectedTeams, setSelectedTeams] = useState<string[]>([])
  const [activeSlot, setActiveSlot] = useState<string>(SLOTS.ALL)

  const { games, loading: gamesLoading } = useSchedule(week)
  const { teams, loading: teamsLoading } = useTeams()

  // Helper handler when team selection changes
  const handleTeamsChange = (teams: string[]) => {
    setSelectedTeams(teams)
    setActiveSlot(SLOTS.ALL) // Reset time slot filter on team change
  }

  // Filter games by Selected Teams
  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      if (selectedTeams.length === 0) return true
      return (
        selectedTeams.includes(game.home_team.abbreviation) ||
        selectedTeams.includes(game.away_team.abbreviation)
      )
    })
  }, [games, selectedTeams])

  // Group games dynamically into time slot buckets
  const groupedGames = useMemo(() => {
    const groups: Record<string, Game[]> = {
      [SLOTS.EUROPE_1430]: [],
      [SLOTS.UK_1800]: [],
      [SLOTS.UK_2125]: [],
      [SLOTS.PRIMETIME]: [],
    }

    filteredGames.forEach((game) => {
      const slot = getTimeSlot(game)
      if (!groups[slot]) {
        groups[slot] = []
      }
      groups[slot].push(game)
    })

    return groups
  }, [filteredGames])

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
      <main className="min-h-screen bg-slate-950 px-3 pt-24 pb-12 text-slate-100 sm:px-6 sm:pt-36">
        <div className="mx-auto w-full max-w-5xl space-y-6 sm:space-y-8">
          <div className="mx-auto flex flex-col items-center space-y-3 text-center">
            <div className="h-6 w-32 animate-pulse rounded-full bg-slate-900" />
            <div className="h-10 w-64 animate-pulse rounded-2xl bg-slate-900" />
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-3 pt-24 pb-12 text-slate-100 antialiased sm:px-6 sm:pt-36">
      <div className="mx-auto w-full max-w-5xl space-y-6 sm:space-y-8">

        {/* HERO HEADER */}
        <header className="relative mt-12 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80 px-4 py-6 shadow-2xl backdrop-blur-xl sm:mt-16 sm:rounded-3xl sm:px-10 sm:py-10 text-center">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-sky-500/10 opacity-40 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-950/80 px-3 py-1 text-[10px] sm:text-xs font-black uppercase tracking-widest text-sky-300 shadow-sm">
              <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-sky-400" />
              2026 Season
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white sm:text-5xl">
              NFL Schedule
            </h1>
          </div>
        </header>

        {/* SCHEDULE CONTAINER */}
        <Card className="rounded-2xl border border-slate-800/80 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-8">

          {/* WEEK NAVIGATION */}
          <div className="mb-4 sm:mb-6 flex justify-center">
            <WeekNavigation week={week} setWeek={setWeek} />
          </div>

          {/* FILTER & TIME SLOT BUTTONS */}
          <div className="mb-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 shadow-inner sm:px-6 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-400 shadow-sm shadow-sky-400/50" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-300">
                  Week {week} Matchups
                </span>
                <span className="ml-1 rounded-full border border-slate-800 bg-slate-900 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-400">
                  {gamesLoading ? "..." : filteredGames.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedTeams.length > 0 && (
                  <button
                    onClick={() => handleTeamsChange([])}
                    className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition"
                  >
                    <X className="h-3.5 w-3.5" /> Clear ({selectedTeams.length})
                  </button>
                )}

                <ScheduleFilters
                  teams={teams}
                  selectedTeams={selectedTeams}
                  setSelectedTeams={handleTeamsChange}
                />
              </div>
            </div>

            {/* UK TIME QUICK FILTER TABS - HIDDEN WHEN TEAMS ARE FILTERED */}
            {selectedTeams.length === 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-800/60 no-scrollbar sm:flex-wrap">
                <span className="hidden text-xs font-bold text-slate-500 mr-1 sm:flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> UK Time:
                </span>

                {[
                  { label: "All Games", key: SLOTS.ALL },
                  { label: "18:00", key: SLOTS.UK_1800 },
                  { label: "21:25", key: SLOTS.UK_2125 },
                  { label: "Primetime", key: SLOTS.PRIMETIME },
                ].map((slot) => {
                  const isActive = activeSlot === slot.key
                  return (
                    <button
                      key={slot.key}
                      type="button"
                      onClick={() => setActiveSlot(slot.key)}
                      className={`
                        shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-all sm:py-1
                        ${
                          isActive
                            ? "bg-sky-500 text-slate-950 font-black shadow-sm shadow-sky-500/20"
                            : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
                        }
                      `}
                    >
                      {slot.label}
                    </button>
                  )
                })}
              </div>
            )}

          </div>

          {/* GAME LIST */}
          {gamesLoading ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/50 py-16 text-center">
              <RefreshCw className="h-8 w-8 animate-spin text-sky-400" />
            </div>
          ) : (
            <div className="space-y-6">

              {/* BYE WARNING */}
              {selectedTeams.length > 0 && teamsOnBye.length > 0 && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-amber-200 sm:p-5">
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-white sm:text-sm">
                      Some selected teams are on a bye this week.
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-300 sm:text-xs">
                      {byeTeamNames.join(", ")} do not have games scheduled for Week {week}.
                    </p>
                  </div>
                </div>
              )}

              {/* RENDER MATCHUPS BY FILTERED SLOTS */}
              {filteredGames.length > 0 ? (
                <div className="space-y-6">
                  {Object.entries(groupedGames).map(([slotTitle, slotGames]) => {
                    if (slotGames.length === 0) return null

                    if (selectedTeams.length === 0 && activeSlot !== SLOTS.ALL && activeSlot !== slotTitle) {
                      return null
                    }

                    return (
                      <div key={slotTitle} className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2">
                          <span className="h-2 w-2 rounded-full bg-sky-400" />
                          <h2 className="text-[11px] font-black uppercase tracking-wider text-sky-400 sm:text-xs">
                            {slotTitle}
                          </h2>
                          <span className="text-xs text-slate-500 font-semibold">
                            ({slotGames.length})
                          </span>
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 shadow-inner">
                          <ScheduleList games={slotGames} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-950/50 py-16 text-center">
                  <Sparkles className="h-8 w-8 text-slate-600 mb-2" />
                  <p className="text-sm font-bold text-white sm:text-base">No Matchups Found</p>
                </div>
              )}

            </div>
          )}

        </Card>

      </div>
    </main>
  )
}