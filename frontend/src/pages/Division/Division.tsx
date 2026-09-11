import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { RefreshCw, Trophy, AlertCircle } from "lucide-react"

import ConferenceTabs from "./components/ConferenceTabs"
import DivisionTabs from "./components/DivisionTabs"
import StandingsTable from "./components/StandingsTable"
import { useDivisions } from "./hooks/useDivisions"
import { useDivisionStandings } from "./hooks/useDivisionStandings"

export default function Division() {
  const { divisions, loading, error } = useDivisions()

  const [activeConference, setActiveConference] = useState("NFC")
  const [activeDivision, setActiveDivision] = useState("North")

  // Sync active division selection when switching conferences
  const conferenceDivisions = divisions.filter(
    (division) => division.conference === activeConference
  )

  const divisionNames = conferenceDivisions.map(
    (division) => division.region
  )

  useEffect(() => {
    if (
      divisionNames.length > 0 &&
      !divisionNames.includes(activeDivision)
    ) {
      setActiveDivision(divisionNames[0])
    }
  }, [activeConference, divisionNames, activeDivision])

  const selectedDivision = conferenceDivisions.find(
    (division) => division.region === activeDivision
  )

  // Fetch standings for the selected division
  const {
    teams,
    loading: standingsLoading,
    error: standingsError,
  } = useDivisionStandings(
    selectedDivision?.id,
    2026
  )

  // Dynamic theme accents based on active conference
  const isAfc = activeConference === "AFC"
  const glowColor = isAfc ? "bg-red-500/10" : "bg-sky-500/10"
  const badgeBorder = isAfc ? "border-red-400/30 bg-red-950/80 text-red-300" : "border-sky-400/30 bg-sky-950/80 text-sky-300"
  const badgeIconColor = isAfc ? "text-red-400" : "text-sky-400"
  const spinnerColor = isAfc ? "text-red-500" : "text-sky-400"
  const headingColor = isAfc ? "text-red-400" : "text-sky-400"

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 antialiased sm:pt-36">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/80 py-24 shadow-2xl">
            <RefreshCw className="h-8 w-8 animate-spin text-sky-400" />

            <p className="mt-4 text-xs font-bold text-slate-400">
              Loading Division Standings...
            </p>
          </div>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 antialiased sm:pt-36">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-rose-500/30 bg-rose-500/10 p-12 text-center text-rose-200">
            <AlertCircle className="mb-2 h-8 w-8 text-rose-400" />

            <p className="text-base font-bold">
              {error}
            </p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 antialiased sm:pt-36">
      <div className="mx-auto w-full max-w-5xl relative">

        {/* Ambient Lighting Glow (Dynamic transition between Red and Sky) */}
        <div className={`pointer-events-none absolute -top-12 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full opacity-40 blur-3xl transition-all duration-500 sm:h-72 sm:w-96 ${glowColor}`} />

        {/* Page Heading */}
        <div className="relative z-10 mb-8 text-center">
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-black tracking-widest uppercase shadow-sm transition-all duration-300 ${badgeBorder}`}>
            <Trophy className={`h-3.5 w-3.5 ${badgeIconColor}`} />
            Division Standings
          </div>

          <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Division Standings
          </h1>

          <p className="mt-2 text-xs font-semibold text-slate-400 sm:text-sm">
            Track real-time division leadership across the AFC and NFC.
          </p>
        </div>

        {/* Main Glass Card */}
        <Card className="relative z-10 overflow-hidden border-slate-800/80 bg-slate-900/90 shadow-2xl backdrop-blur-xl">

          <ConferenceTabs
            activeConference={activeConference}
            onConferenceChange={setActiveConference}
          />

          <DivisionTabs
            divisions={divisionNames}
            activeDivision={activeDivision}
            onDivisionChange={setActiveDivision}
            activeConference={activeConference}
          />

          <div className="p-6 sm:p-8">
            {selectedDivision ? (
              <>
                <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <h2 className={`text-xl font-black ${headingColor}`}>
                    {activeConference} {activeDivision}
                  </h2>

                  <span className="text-xs font-bold text-slate-400">
                    {selectedDivision.teams.length} Teams
                  </span>
                </div>

                {standingsLoading ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <RefreshCw className={`h-6 w-6 animate-spin ${spinnerColor}`} />

                    <p className="mt-3 text-xs font-bold text-slate-500">
                      Loading standings...
                    </p>
                  </div>
                ) : standingsError ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center text-rose-200">
                    <AlertCircle className="mb-2 h-6 w-6 text-rose-400" />

                    <p className="text-sm font-bold">
                      {standingsError}
                    </p>
                  </div>
                ) : (
                  <StandingsTable teams={teams} />
                )}
              </>
            ) : (
              <div className="py-12 text-center text-xs font-bold text-slate-500">
                No division data available.
              </div>
            )}
          </div>
        </Card>
      </div>
    </main>
  )
}