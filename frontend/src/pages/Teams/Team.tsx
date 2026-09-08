import { useParams } from "react-router-dom"
import { Shield, Users, MapPin, AlertCircle, RefreshCw } from "lucide-react"

import TeamRoster from "./components/TeamRoster"
import { useTeam } from "./hooks/useTeam"
import { getTeamLogo } from "@/assets/teamLogos"
import { useDivisions } from "../Division/hooks/useDivisions"

export default function Team() {
  const { teamAbbreviation } = useParams()

  const { team, players, loading, error } = useTeam(teamAbbreviation)
  const { divisions } = useDivisions()

  const currentDivision = divisions.find((division) =>
    division.teams.some(
      (divisionTeam) => divisionTeam.abbreviation === team?.abbreviation
    )
  )

  // Skeleton Loader State
  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 sm:pt-36">
        <div className="mx-auto w-full max-w-6xl space-y-6">
          {/* Hero Banner Skeleton */}
          <div className="h-48 w-full animate-pulse rounded-3xl border border-slate-800 bg-slate-900/60 p-8" />
          {/* Roster Skeleton */}
          <div className="h-96 w-full animate-pulse rounded-3xl border border-slate-800 bg-slate-900/60 p-8" />
        </div>
      </main>
    )
  }

  // Error State
  if (error || !team) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 pt-32 pb-12 text-slate-100 sm:pt-36">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center backdrop-blur-md">
          <div className="mb-4 rounded-full bg-red-500/10 p-3 text-red-400">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Team Not Found</h2>
          <p className="mt-2 text-sm text-slate-400">
            {error ?? "We couldn't retrieve the details for this team."}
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

  // Extract primary team color if available, or fallback to default primary accent
  const teamColor = team.primaryColor || "#3b82f6"

  return (
    <main className="min-h-screen bg-slate-950 px-4 pt-32 pb-12 text-slate-100 antialiased sm:pt-36">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        
        {/* TEAM HERO BANNER */}
        <header className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          {/* Ambient Team Color Radial Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: teamColor }}
          />

          <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              
              {/* Logo Badge Frame */}
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-2 text-2xl font-black tracking-wider text-white shadow-lg"
                style={{
                  boxShadow: `0 10px 25px -5px ${teamColor}40`,
                }}
              >
                <img
                  src={getTeamLogo(team.name)}
                  alt={team.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/60 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Shield className="h-3 w-3 text-sky-400" />
                    {team.abbreviation}
                  </span>
                  {currentDivision && (
                    <span className="text-xs font-medium text-slate-400">
                      • {currentDivision.conference} {currentDivision.region}
                    </span>
                  )}
                </div>

                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {team.name}
                </h1>

                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-400">
                  <MapPin className="h-4 w-4 text-slate-500" />
                  {team.city}
                </p>
              </div>
            </div>

            {/* Quick Stats Pill */}
            {team.record && (
              <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 px-5 py-3 text-center sm:text-right">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Record
                  </div>
                  <div className="text-lg font-bold text-white">{team.record}</div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* ROSTER SECTION */}
        <section className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-xl backdrop-blur-md sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Team Roster
              </h2>
              <p className="mt-0.5 text-sm text-slate-400">
                Active players listed for this season
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-slate-300">
              <Users className="h-3.5 w-3.5 text-sky-400" />
              <span>
                {players.filter((player) =>
                  ["ACT", "RES", "PUP", "DEV"].includes(player.roster_status)
                ).length} Players
              </span>
            </div>
          </div>

          <TeamRoster players={players} />
        </section>

      </div>
    </main>
  )
}