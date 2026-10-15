import { useState, useMemo } from "react"
import { Shield, AlertCircle, RefreshCw, Search, X } from "lucide-react"

import { Card } from "@/components/ui/card"
import RosterTeam from "./components/RosterTeam"
import { useDivisions } from "../Division/hooks/useDivisions"

const conferences = ["AFC", "NFC"]

export default function Roster() {
  const { divisions, loading, error } = useDivisions()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedConference, setSelectedConference] = useState<string>("ALL")

  const filteredDivisions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return divisions
      .filter((division) => {
        if (selectedConference !== "ALL" && division.conference !== selectedConference) {
          return false
        }
        return true
      })
      .map((division) => {
        const matchingTeams = division.teams.filter((team: any) => {
          if (!query) return true

          const nameMatches = team.name?.toLowerCase().includes(query)
          const abbrevMatches = team.abbreviation?.toLowerCase().includes(query)
          
          // Match against full name, city, or location if available in team object
          const fullNameMatches = team.full_name?.toLowerCase().includes(query)
          const cityMatches = team.city?.toLowerCase().includes(query)
          const locationMatches = team.location?.toLowerCase().includes(query)

          return (
            nameMatches ||
            abbrevMatches ||
            fullNameMatches ||
            cityMatches ||
            locationMatches
          )
        })

        return {
          ...division,
          teams: matchingTeams,
        }
      })
      .filter((division) => division.teams.length > 0)
  }, [divisions, searchQuery, selectedConference])

  const isAfc = selectedConference === "AFC"
  const glowColor = isAfc ? "bg-red-500/10" : "bg-sky-500/10"
  const badgeBorder = isAfc ? "border-red-400/30 bg-red-950/80 text-red-300" : "border-sky-400/30 bg-sky-950/80 text-sky-300"
  const badgeIconColor = isAfc ? "text-red-400" : "text-sky-400"
  const searchFocusStyles = isAfc
    ? "focus:border-red-500 focus:ring-red-500"
    : "focus:border-sky-500 focus:ring-sky-500"

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
        <div className="mx-auto w-full max-w-7xl space-y-4 sm:space-y-8">
          {/* Header Skeleton */}
          <div className="mx-auto flex flex-col items-center space-y-3 text-center">
            <div className="h-7 w-36 animate-pulse rounded-2xl bg-slate-900 sm:h-10 sm:w-56" />
            <div className="h-4 w-64 animate-pulse rounded-xl bg-slate-900 sm:h-5 sm:w-80" />
          </div>

          {/* Search & Filter Skeleton */}
          <div className="h-11 w-full animate-pulse rounded-xl bg-slate-900 sm:rounded-2xl" />

          {/* Main Content Skeleton */}
          <Card className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-3 sm:space-y-4">
                  <div className="h-5 w-28 animate-pulse rounded-lg bg-slate-800 sm:h-6 sm:w-32" />
                  <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, teamIndex) => (
                      <div
                        key={teamIndex}
                        className="h-12 animate-pulse rounded-xl bg-slate-950/80 border border-slate-800/50 sm:h-14"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center backdrop-blur-md sm:rounded-3xl sm:p-8">
          <div className="mb-3 rounded-full bg-red-500/10 p-2.5 text-red-400 sm:p-3">
            <AlertCircle className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <h2 className="text-base font-bold text-white sm:text-xl">Failed to Load Rosters</h2>
          <p className="mt-1.5 text-xs text-slate-400 sm:mt-2 sm:text-sm">
            {error ?? "Unable to retrieve NFL division roster data at this time."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 active:scale-95 sm:mt-6 sm:text-sm"
          >
            <RefreshCw className="h-4 w-4" /> Try Again
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
      <div className="mx-auto w-full max-w-7xl space-y-4 sm:space-y-8">

        {/* HERO PAGE HEADING */}
        <header className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80 px-4 py-5 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:px-10 sm:py-10 text-center">
          {/* Ambient Lighting Glow */}
          <div className={`pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full opacity-45 blur-3xl transition-all duration-500 sm:h-72 sm:w-96 ${glowColor}`} />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className={`mb-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-black uppercase tracking-widest shadow-sm transition-all duration-300 sm:mb-3 sm:px-3.5 sm:py-1 sm:text-xs ${badgeBorder}`}>
              <Shield className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${badgeIconColor}`} />
              League Directory
            </div>

            <h1 className="text-xl font-black tracking-tight text-white sm:text-5xl">
              NFL Rosters
            </h1>

            <p className="mt-1 text-[11px] font-medium text-slate-400 sm:mt-2 sm:text-base">
              Select any team to explore active player rosters, positions, and details.
            </p>
          </div>
        </header>

        {/* FILTER & SEARCH CONTROLS */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          
          {/* SEARCH BAR */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search team city, name or abbreviation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2.5 pl-10 pr-10 text-xs sm:text-sm text-white placeholder-slate-500 shadow-inner backdrop-blur transition outline-none ring-1 ring-transparent ${searchFocusStyles}`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* CONFERENCE FILTER PILLS */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {["ALL", ...conferences].map((conf) => {
              const isSelected = selectedConference === conf
              let activeStyles = "border-sky-500 bg-sky-500 text-slate-950 shadow-md shadow-sky-950/50"
              
              if (isSelected) {
                if (conf === "AFC") {
                  activeStyles = "border-red-500 bg-red-500 text-white shadow-md shadow-red-950/50"
                } else if (conf === "NFC") {
                  activeStyles = "border-sky-500 bg-sky-500 text-slate-950 shadow-md shadow-sky-950/50"
                }
              }

              return (
                <button
                  key={conf}
                  onClick={() => setSelectedConference(conf)}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                    isSelected
                      ? activeStyles
                      : "border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {conf === "ALL" ? "All Conferences" : conf}
                </button>
              )
            })}
          </div>
        </div>

        {/* ROSTERS CONTAINER */}
        <Card className="rounded-2xl border border-slate-800/80 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-10">

          {filteredDivisions.length === 0 ? (
            <div className="py-12 sm:py-16 text-center">
              <p className="text-sm font-bold text-slate-300 sm:text-base">No teams found</p>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                Try adjusting your search query or conference filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedConference("ALL")
                }}
                className="mt-4 cursor-pointer rounded-xl bg-slate-800 px-3.5 py-2 text-[11px] sm:text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            conferences.map((conference) => {
              const conferenceDivisions = filteredDivisions.filter(
                (division) => division.conference === conference
              )

              if (conferenceDivisions.length === 0) return null

              const indicatorColor = conference === "AFC" ? "bg-red-500 shadow-red-500/50" : "bg-sky-400 shadow-sky-400/50"
              const headingColor = conference === "AFC" ? "text-red-400" : "text-sky-400"

              return (
                <section
                  key={conference}
                  className="mb-8 last:mb-0 sm:mb-10"
                >
                  {/* CONFERENCE HEADER */}
                  <div className="mb-4 flex items-center gap-2.5 border-b border-slate-800/80 pb-2.5 sm:mb-5 sm:gap-3 sm:pb-3">
                    <div className={`h-4 w-1 rounded-full shadow-sm sm:h-6 sm:w-1.5 ${indicatorColor}`} />
                    <h2 className="text-lg font-black tracking-wider text-white sm:text-3xl">
                      {conference}
                    </h2>
                    <span className="ml-auto rounded-full border border-slate-800 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:px-3 sm:py-1 sm:text-xs">
                      {conferenceDivisions.length} {conferenceDivisions.length === 1 ? "Division" : "Divisions"}
                    </span>
                  </div>

                  {/* DIVISIONS GRID */}
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
                    {conferenceDivisions.map((division) => (
                      <div key={division.region} className="space-y-2.5 sm:space-y-3">

                        {/* DIVISION HEADING */}
                        <h3 className={`text-[11px] font-extrabold uppercase tracking-wider sm:text-sm ${headingColor}`}>
                          {conference} {division.region}
                        </h3>

                        {/* TEAMS LIST */}
                        <div className="space-y-2">
                          {division.teams.map((team) => (
                            <RosterTeam
                              key={team.abbreviation}
                              team={team}
                            />
                          ))}
                        </div>

                      </div>
                    ))}
                  </div>
                </section>
              )
            })
          )}

        </Card>

      </div>
    </main>
  )
}