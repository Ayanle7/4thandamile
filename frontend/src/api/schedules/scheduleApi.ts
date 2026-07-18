import api from "../apiClient"
import { Game } from "@/types/game"

export const getGames = async (season?: number, week?: number): Promise<Game[]> => {
  const response = await api.get<Game[]>("/games/", { // plain string, no variable injection
    params: { season, week }
  })
  return response.data
}

export const getGameById = async (id: number): Promise<Game> => {
    const response = await api.get<Game>(`/games/${id}/`)  // can inject variables with ${}
    return response.data
}