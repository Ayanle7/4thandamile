import api from "../apiClient"
import { Team } from "@/types/team"

type TeamResponse = {
  count: number
  next: string | null
  previous: string | null
  results: Team[]
}

export const getTeams = async (): Promise<Team[]> => {
  const teams: Team[] = []
  let page = 1
  let next: string | null = "/teams/"

  while (next) {
    const response = await api.get<TeamResponse>(next)

    teams.push(...response.data.results)

    next = response.data.next
    page++
  }

  return teams
}