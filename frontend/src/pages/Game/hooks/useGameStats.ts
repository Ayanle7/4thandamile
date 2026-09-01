import { useEffect, useState } from "react"
import { getGameStats } from "@/api/gameStats/gameStatsApi"
import { GameStats } from "@/types/gameStats"

export function useGameStats(gameId: string | undefined) {
  const [stats, setStats] = useState<GameStats[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!gameId) return

    const fetchStats = async () => {
      try {
        setLoading(true)
        const data = await getGameStats(gameId)
        setStats(data)
      } catch {
        setError("Failed to load game statistics.")
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [gameId])

  return {
    stats,
    loading,
    error,
  }
}