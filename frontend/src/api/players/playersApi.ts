import api from "../apiClient"
import { Player } from "@/types/player"

export const getPlayers = async (
  page = 1
): Promise<Player[]> => {
  const response = await api.get("/players/", {
    params: {
      page,
    },
  })

  return response.data.results
}