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

  // Determine if all selected teams belong exclusively to the AFC conference
  const isAfcFilter = useMemo(() => {
    if (selectedTeams.length === 0) return false
    return selectedTeams.every((abbreviation) => {
      const teamObj = teams.find((t) => t.abbreviation === abbreviation)
      return teamObj?.conference === "AFC"
    })
  }, [selectedTeams, teams])

  // Dynamic theme variables based on conference filter state
  const themeAccentText = isAfcFilter ? "text-red-400" : "text-sky-400"
  const badgeBorder = isAfcFilter ? "border-red-400/35 bg-red-950/80 text-red-300 shadow-sm shadow-red-950" : "border-sky-400/30 bg-sky-950/80 text-sky-300 shadow-sm"
  const themeDot = isAfcFilter ? "bg-red-500 shadow-sm shadow-red-500/50" : "bg-sky-400 shadow-sm shadow-sky-400/50"
  const activeSlotStyles = isAfcFilter
    ? "bg-red-500 text-white font-black shadow-sm shadow-red-500/20"
    : "bg-sky-500 text-slate-950 font-black shadow-sm shadow-sky-500/20"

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
      <main className="min-h-screen bg-slate-950 px-2 pt-36 pb-8 text-slate-100 sm:px-6 sm:pt-28 sm:pb-12">
        <div className="mx-auto w-full max-w-5xl space-y-3 sm:space-y-6">
          <div className="mx-auto flex flex-col items-center space-y-3 text-center">
            <div className="h-6 w-32 animate-pulse rounded-full bg-slate-900" />
            <div className="h-10 w-64 animate-pulse rounded-2xl bg-slate-900" />
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-2 pt-36 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-28 sm:pb-12">
      <div className="mx-auto w-full max-w-5xl space-y-3 sm:space-y-6">

        {/* HERO HEADER */}
        <header className="relative mt-2 overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/80 px-3 py-3 shadow-2xl backdrop-blur-xl sm:mt-6 sm:rounded-3xl sm:px-10 sm:py-6 text-center">
          <div className={`pointer-events-none absolute -top-24 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full opacity-40 blur-3xl transition-colors duration-300 ${isAfcFilter ? "bg-red-500/10" : "bg-sky-500/10"}`} />
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className={`mb-1.5 sm:mb-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] sm:text-xs font-black uppercase tracking-widest transition-colors duration-300 ${badgeBorder}`}>
              <Calendar className={`h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 ${themeAccentText}`} />
              2026 Season
            </div>
            <h1 className="text-xl font-black tracking-tight text-white sm:text-4xl">
              NFL Schedule
            </h1>
          </div>
        </header>

        {/* SCHEDULE CONTAINER */}
        <Card className="rounded-xl border border-slate-800/80 bg-slate-900/90 p-2.5 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-8">

          {/* WEEK NAVIGATION */}
          <div className="mb-2.5 sm:mb-4 flex justify-center">
            <WeekNavigation
              week={week}
              setWeek={setWeek}
              selectedTeams={selectedTeams}
              teams={teams}
            />
          </div>

          {/* FILTER & TIME SLOT BUTTONS */}
          <div className="mb-4 space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 shadow-inner sm:space-y-3 sm:rounded-2xl sm:px-6 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full transition-colors duration-300 ${themeDot}`} />
                <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-300">
                  Week {week} Matchups
                </span>
                <span className={`ml-0.5 rounded-full border border-slate-800 bg-slate-900 px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold transition-colors duration-300 ${themeAccentText}`}>
                  {gamesLoading ? "..." : filteredGames.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {selectedTeams.length > 0 && (
                  <button
                    onClick={() => handleTeamsChange([])}
                    className="flex items-center gap-1 rounded-lg sm:rounded-xl border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] sm:text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition"
                  >
                    <X className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Clear ({selectedTeams.length})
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
              <div className="flex items-center gap-1 overflow-x-auto pt-2 border-t border-slate-800/60 no-scrollbar sm:flex-wrap sm:gap-1.5">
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
                        shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] sm:text-xs font-bold transition-all sm:py-1
                        ${
                          isActive
                            ? activeSlotStyles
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
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950/50 py-12 sm:rounded-2xl sm:py-16 text-center">
              <RefreshCw className={`h-7 w-7 sm:h-8 sm:w-8 animate-spin transition-colors duration-300 ${themeAccentText}`} />
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">

              {/* BYE WARNING */}
              {selectedTeams.length > 0 && teamsOnBye.length > 0 && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200 sm:rounded-2xl sm:p-5 sm:gap-3">
                  <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-amber-400 mt-0.5" />
                  <div>
                    <h3 className="text-[11px] font-bold text-white sm:text-sm">
                      Some selected teams are on a bye this week.
                    </h3>
                    <p className="mt-0.5 text-[10px] text-slate-300 sm:mt-1 sm:text-xs">
                      {byeTeamNames.join(", ")} do not have games scheduled for Week {week}.
                    </p>
                  </div>
                </div>
              )}

              {/* RENDER MATCHUPS BY FILTERED SLOTS */}
              {filteredGames.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  {Object.entries(groupedGames).map(([slotTitle, slotGames]) => {
                    if (slotGames.length === 0) return null

                    if (selectedTeams.length === 0 && activeSlot !== SLOTS.ALL && activeSlot !== slotTitle) {
                      return null
                    }

                    return (
                      <div key={slotTitle} className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-1.5 border-b border-slate-800/80 pb-1.5 sm:gap-2 sm:pb-2">
                          <span className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full transition-colors duration-300 ${themeDot}`} />
                          <h2 className={`text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors duration-300 sm:text-xs ${themeAccentText}`}>
                            {slotTitle}
                          </h2>
                          <span className="text-[11px] sm:text-xs text-slate-500 font-semibold">
                            ({slotGames.length})
                          </span>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 shadow-inner sm:rounded-2xl">
                          <ScheduleList games={slotGames} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-950/50 py-12 sm:rounded-2xl sm:py-16 text-center">
                  <Sparkles className="h-7 w-7 sm:h-8 sm:w-8 text-slate-600 mb-2" />
                  <p className="text-xs sm:text-sm font-bold text-white sm:text-base">No Matchups Found</p>
                </div>
              )}

            </div>
          )}

        </Card>

      </div>
    </main>
  )
}