import { useEffect, useState } from "react"

import { getGames } from "@/api/schedules/schedulesApi"
import { Game } from "@/types/game"

export function useSchedule(
  season: number | null,
  week: number | null
) {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (season === null || week === null) {
      setLoading(true)
      return
    }

    const fetchGames = async () => {
      try {
        setLoading(true)

        const data = await getGames(season, week)
        setGames(data)
      } catch (error) {
        console.error("Failed to fetch games:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [season, week])

  return { games, loading }
}