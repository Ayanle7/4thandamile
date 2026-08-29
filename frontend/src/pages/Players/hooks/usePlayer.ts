import { useEffect, useState } from "react"

import { getPlayers } from "@/api/players/playerApi"
import { Player } from "@/types/player"

export function usePlayers(page = 1) {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await getPlayers(page)
        setPlayers(data)
      } catch (error) {
        console.error("Failed to fetch players:", error)
        setError("Failed to load players.")
      } finally {
        setLoading(false)
      }
    }

    fetchPlayers()
  }, [page])

  return {
    players,
    loading,
    error,
  }
}