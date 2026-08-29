import { useEffect, useState } from "react"

import { getGames } from "@/api/schedules/schedulesApi"
import { Game } from "@/types/game"

export function useSchedule(week: number) {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true)

        const data = await getGames(2026, week)
        setGames(data)
      } catch (error) {
        console.error("Failed to fetch games:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [week])

  return {
    games,
    loading,
  }
}