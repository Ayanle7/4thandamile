import api from "../apiClient"
import { Game } from "@/types/game"

export const getGame = async (gameId: string): Promise<Game> => {
  const response = await api.get(`/games/${gameId}/`)
  return response.data
}