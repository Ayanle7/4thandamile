import api from "../apiClient"
import { Player } from "@/types/player"

interface GetPlayersParams {
  page?: number
  team?: string
  position?: string
  status?: string
}

interface PlayersResponse {
  count: number
  next: string | null
  previous: string | null
  results: Player[]
}

export const getPlayers = async ({
  page = 1,
  team = "",
  position = "",
  status = "",
}: GetPlayersParams): Promise<PlayersResponse> => {
  const response = await api.get("/players/", {
    params: {
      page,
      team: team || undefined,
      position: position || undefined,
      status: status || undefined,
    },
  })

  return response.data
}