import api from "../apiClient"
import { GameStats } from "@/types/gameStats"

export const getGameStats = async (
  gameId: number | string
): Promise<GameStats[]> => {
  const response = await api.get("/game-stats/", {
    params: {
      game: gameId,
    },
  })

  return response.data.results ?? response.data
}