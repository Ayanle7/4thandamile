// Game.tsx
import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ChevronLeft, RefreshCw, AlertCircle } from "lucide-react"

import GameHeader from "./components/GameHeader"
import TeamSelector from "./components/TeamSelector"
import GameStats from "./components/GameStats"

import { useGame } from "./hooks/useGame"
import { useGameStats } from "./hooks/useGameStats"

export default function Game() {
  const { gameId } = useParams()
  const [userTimeZone, setUserTimeZone] = useState<string>("UTC")

  const { game, loading, error } = useGame(gameId)
  const {
    stats,
    loading: statsLoading,
    error: statsError,
  } = useGameStats(gameId)

  const [selectedTeam, setSelectedTeam] = useState<"home" | "away">("home")

  // Auto-detect user timezone
  useEffect(() => {
    setUserTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
        <div className="mx-auto max-w-5xl space-y-4 sm:space-y-6">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 py-16 sm:rounded-3xl sm:py-24 shadow-2xl">
            <RefreshCw className="h-7 w-7 sm:h-8 sm:w-8 animate-spin text-sky-400" />
            <p className="mt-3 text-xs font-bold text-slate-400">Loading Game Details...</p>
          </div>
        </div>
      </main>
    )
  }

  if (error || !game) {
    return (
      <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
        <div className="mx-auto max-w-5xl space-y-4 sm:space-y-6">
          <Link
            to="/schedule"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:underline"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Schedule
          </Link>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center text-rose-200 sm:rounded-3xl sm:p-12">
            <AlertCircle className="h-7 w-7 sm:h-8 sm:w-8 text-rose-400 mb-2" />
            <p className="text-sm font-bold sm:text-base">{error ?? "Game not found."}</p>
          </div>
        </div>
      </main>
    )
  }

  const selectedStats = stats.find(
    (stat) =>
      stat.team ===
      (selectedTeam === "home" ? game.home_team.id : game.away_team.id)
  )

  return (
    <main className="min-h-screen bg-slate-950 px-3 pt-40 pb-8 text-slate-100 antialiased sm:px-6 sm:pt-36 sm:pb-12">
      <div className="mx-auto w-full max-w-5xl space-y-4 sm:space-y-6">

        {/* Back Link */}
        <Link
          to="/schedule"
          className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-slate-400 hover:text-sky-400 transition"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Schedule
        </Link>

        {/* Main Header */}
        <GameHeader game={game} userTimeZone={userTimeZone} />

        {/* Team Stats Switcher */}
        <TeamSelector
          homeTeam={game.home_team}
          awayTeam={game.away_team}
          selectedTeam={selectedTeam}
          onSelect={setSelectedTeam}
        />

        {/* Game Stats View */}
        {statsLoading ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 py-12 sm:rounded-3xl sm:py-16 shadow-2xl">
            <RefreshCw className="h-6 w-6 animate-spin text-sky-400" />
            <p className="mt-3 text-xs font-bold text-slate-400">Loading Team Stats...</p>
          </div>
        ) : statsError ? (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-center text-xs font-bold text-rose-200 sm:rounded-3xl sm:p-6">
            {statsError}
          </div>
        ) : selectedStats ? (
          <GameStats stats={selectedStats} />
        ) : (
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/90 p-6 text-center text-xs font-bold text-slate-500 sm:rounded-3xl sm:p-8 shadow-2xl">
            No statistics available for this team.
          </div>
        )}

      </div>
    </main>
  )
}