import { useState } from "react"

import PlayerFilters from "./components/PlayerFilters"
import PlayerGrid from "./components/PlayerGrid"
import { usePlayers } from "./hooks/usePlayers"

export default function Player() {
  const [selectedTeam, setSelectedTeam] = useState("")
  const [selectedPosition, setSelectedPosition] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")

  const {
    players,
    teams,
    positions,
    loading,
    error,
    page,
    setPage,
    totalPlayers,
  } = usePlayers({
    team: selectedTeam,
    position: selectedPosition,
    status: selectedStatus,
  })

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-6xl text-center">
          Loading players...
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-6xl text-center text-red-600">
          {error}
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
      <div className="mx-auto w-full max-w-6xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            NFL Players
          </h1>

          <p className="mt-2 text-gray-600">
            Browse NFL players by team, position and status.
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">

          <div className="mb-8">
            <PlayerFilters
              teams={teams}
              positions={positions}
              selectedTeam={selectedTeam}
              selectedPosition={selectedPosition}
              selectedStatus={selectedStatus}
              onTeamChange={setSelectedTeam}
              onPositionChange={setSelectedPosition}
              onStatusChange={setSelectedStatus}
            />
          </div>

          <div className="mb-6 text-center">
            <p className="text-sm text-gray-500">
              {totalPlayers} players
            </p>
          </div>

          <PlayerGrid players={players} />

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
              className="rounded-md border px-4 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-4 py-2">
              Page {page}
            </span>

            <button
              onClick={() => setPage((current) => current + 1)}
              disabled={players.length === 0}
              className="rounded-md border px-4 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </main>
  )
}