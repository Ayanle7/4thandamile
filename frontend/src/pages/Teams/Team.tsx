import { useParams } from "react-router-dom"

import TeamRoster from "./components/TeamRoster"
import { useTeam } from "./hooks/useTeam"

export default function Team() {
  const { teamAbbreviation } = useParams()

  const {
    team,
    players,
    loading,
    error,
  } = useTeam(teamAbbreviation)

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-6xl text-center">
          Loading team...
        </div>
      </main>
    )
  }

  if (error || !team) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-6xl text-center text-red-600">
          {error ?? "Team not found."}
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
      <div className="mx-auto w-full max-w-6xl">

        {/* Team header */}
        <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold">
            {team.name}
          </h1>

          <p className="mt-1 text-gray-500">
            {team.city} · {team.abbreviation}
          </p>
        </div>

        {/* Roster */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold">
              Roster
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {players.length} players
            </p>
          </div>

          <TeamRoster
            players={players} 
          />
        </div>

      </div>
    </main>
  )
}