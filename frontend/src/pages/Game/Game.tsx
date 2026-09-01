import { useState } from "react"
import { useParams } from "react-router-dom"

import GameHeader from "./components/GameHeader"
import TeamSelector from "./components/TeamSelector"
import GameStats from "./components/GameStats"

import { useGame } from "./hooks/useGame"
import { useGameStats } from "./components/useGameStats"

export default function Game() {
  const { gameId } = useParams()

  const { game, loading, error } = useGame(gameId)

  const {
    stats,
    loading: statsLoading,
    error: statsError,
  } = useGameStats(gameId)

  const [selectedTeam, setSelectedTeam] =
    useState<"home" | "away">("home")

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-6xl text-center">
          Loading game...
        </div>
      </main>
    )
  }

  if (error || !game) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
        <div className="mx-auto max-w-6xl text-center text-red-600">
          {error ?? "Game not found."}
        </div>
      </main>
    )
  }

  const selectedStats = stats.find(
    (stat) =>
      stat.team ===
      (selectedTeam === "home"
        ? game.home_team.id
        : game.away_team.id)
  )

  return (
    <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
      <div className="mx-auto w-full max-w-6xl space-y-6">

        <GameHeader game={game} />

        <TeamSelector
          homeTeam={game.home_team}
          awayTeam={game.away_team}
          selectedTeam={selectedTeam}
          onSelect={setSelectedTeam}
        />

        {statsLoading ? (
          <div className="rounded-xl bg-white p-6 text-center shadow-sm">
            Loading statistics...
          </div>
        ) : statsError ? (
          <div className="rounded-xl bg-white p-6 text-center text-red-600 shadow-sm">
            {statsError}
          </div>
        ) : selectedStats ? (
          <GameStats stats={selectedStats} />
        ) : (
          <div className="rounded-xl bg-white p-6 text-center text-gray-500 shadow-sm">
            No statistics available.
          </div>
        )}

      </div>
    </main>
  )
}