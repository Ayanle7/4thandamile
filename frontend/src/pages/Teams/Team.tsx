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
      <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
        <div className="mx-auto w-full max-w-6xl space-y-4 sm:space-y-6">
          {/* Hero Banner Skeleton */}
          <div className="h-40 w-full animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:rounded-3xl sm:h-48 sm:p-8" />
          {/* Roster Skeleton */}
          <div className="h-80 w-full animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:rounded-3xl sm:h-96 sm:p-8" />
        </div>
      </main>
    )
  }

  // Error State
  if (error || !team) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center backdrop-blur-md sm:rounded-3xl sm:p-8">
          <div className="mb-3 rounded-full bg-red-500/10 p-2.5 text-red-400 sm:p-3">
            <AlertCircle className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <h2 className="text-base font-bold text-white sm:text-xl">Team Not Found</h2>
          <p className="mt-1.5 text-xs text-slate-400 sm:mt-2 sm:text-sm">
            {error ?? "We couldn't retrieve the details for this team."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 active:scale-95 sm:mt-6 sm:text-sm"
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
    <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
      <div className="mx-auto w-full max-w-6xl space-y-4 sm:space-y-8">
        
        {/* TEAM HERO BANNER */}
        <header className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-8">
          {/* Ambient Team Color Radial Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: teamColor }}
          />

          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              
              {/* Logo Badge Frame */}
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950/80 p-2 text-xl font-black tracking-wider text-white shadow-lg sm:h-20 sm:w-20 sm:rounded-2xl sm:text-2xl"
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
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/60 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300 sm:text-xs">
                    <Shield className="h-3 w-3 text-sky-400" />
                    {team.abbreviation}
                  </span>
                  {currentDivision && (
                    <span className="text-[11px] font-medium text-slate-400 sm:text-xs">
                      • {currentDivision.conference} {currentDivision.region}
                    </span>
                  )}
                </div>

                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {team.name}
                </h1>

                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-slate-400 sm:mt-1 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 text-slate-500 sm:h-4 sm:w-4" />
                  {team.city}
                </p>
              </div>
            </div>

            {/* Quick Stats Pill */}
            {team.record && (
              <div className="flex shrink-0 items-center justify-between sm:justify-end gap-4 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2.5 text-left sm:rounded-2xl sm:px-5 sm:py-3 sm:text-right">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                  Record
                </div>
                <div className="text-base font-bold text-white sm:text-lg">{team.record}</div>
              </div>
            )}
          </div>
        </header>

        {/* ROSTER SECTION */}
        <section className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 shadow-xl backdrop-blur-md sm:rounded-3xl sm:p-8">
          <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:border-b sm:border-slate-800/80 sm:pb-4">
            <div>
              <h2 className="text-lg font-bold text-white sm:text-2xl">
                Team Roster
              </h2>
              <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                Active players listed for this season
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1 text-xs font-semibold text-slate-300 sm:self-auto sm:px-3.5 sm:py-1.5">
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