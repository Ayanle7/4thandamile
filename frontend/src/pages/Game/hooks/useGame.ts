import { useEffect, useState } from "react"

import { getGame } from "@/api/games/gamesApi"
import { Game } from "@/types/game"

export function useGame(gameId: string | undefined) {
  const [game, setGame] = useState<Game | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchGame = async () => {
      if (!gameId) {
        setError("Game not found.")
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const data = await getGame(gameId)

        setGame(data)
      } catch (error) {
        console.error("Failed to fetch game:", error)
        setError("Failed to load game.")
      } finally {
        setLoading(false)
      }
    }

    fetchGame()
  }, [gameId])

  return {
    game,
    loading,
    error,
  }
}