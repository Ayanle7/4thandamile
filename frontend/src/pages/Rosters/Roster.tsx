import { Shield, AlertCircle, RefreshCw } from "lucide-react"

import { Card } from "@/components/ui/card"
import RosterTeam from "./components/RosterTeam"
import { useDivisions } from "../Division/hooks/useDivisions"

const conferences = ["AFC", "NFC"]

export default function Roster() {
  const { divisions, loading, error } = useDivisions()

  // Skeleton Loader State
  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 sm:pt-36">
        <div className="mx-auto w-full max-w-7xl space-y-8 p-2 sm:p-6">
          {/* Header Skeleton */}
          <div className="mx-auto flex flex-col items-center space-y-3 text-center">
            <div className="h-10 w-56 animate-pulse rounded-2xl bg-slate-900" />
            <div className="h-5 w-80 animate-pulse rounded-xl bg-slate-900" />
          </div>

          {/* Main Content Skeleton */}
          <Card className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <div className="h-7 w-36 animate-pulse rounded-lg bg-slate-800" />

                  <div className="space-y-2">
                    {Array.from({ length: 4 }).map((_, teamIndex) => (
                      <div
                        key={teamIndex}
                        className="h-14 animate-pulse rounded-xl bg-slate-950/80 border border-slate-800/50"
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

  // Error State
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 pt-32 pb-12 text-slate-100 sm:pt-36">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center backdrop-blur-md">
          <div className="mb-4 rounded-full bg-red-500/10 p-3 text-red-400">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Failed to Load Rosters</h2>
          <p className="mt-2 text-sm text-slate-400">
            {error ?? "Unable to retrieve NFL division roster data at this time."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4" /> Try Again
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 antialiased sm:pt-36">
      <div className="mx-auto w-full max-w-7xl space-y-8">

        {/* HERO PAGE HEADING */}
        <header className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/80 px-6 py-8 shadow-2xl backdrop-blur-xl sm:px-10 sm:py-10 text-center">
          {/* Ambient Lighting Glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-sky-500/10 opacity-40 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-950/80 px-3.5 py-1 text-xs font-black uppercase tracking-widest text-sky-300 shadow-sm">
              <Shield className="h-3.5 w-3.5 text-sky-400" />
              League Directory
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              NFL Rosters
            </h1>

            <p className="mt-2 text-base font-medium text-slate-400">
              Select any team to explore active player rosters, positions, and details.
            </p>
          </div>
        </header>

        {/* ROSTERS CONTAINER */}
        <Card className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-xl sm:p-10">

          {conferences.map((conference) => {
            const conferenceDivisions = divisions.filter(
              (division) => division.conference === conference
            )

            return (
              <section
                key={conference}
                className="mb-12 last:mb-0"
              >
                {/* CONFERENCE HEADER */}
                <div className="mb-6 flex items-center gap-3 border-b border-slate-800/80 pb-3">
                  <div className="h-6 w-1.5 rounded-full bg-sky-400 shadow-sm shadow-sky-400/50" />
                  <h2 className="text-2xl font-black tracking-wider text-white sm:text-3xl">
                    {conference}
                  </h2>
                  <span className="ml-auto rounded-full border border-slate-800 bg-slate-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                    4 Divisions
                  </span>
                </div>

                {/* DIVISIONS GRID */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {conferenceDivisions.map((division) => (
                    <div key={division.region} className="space-y-3">

                      {/* DIVISION HEADING */}
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-400">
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
          })}

        </Card>

      </div>
    </main>
  )
}