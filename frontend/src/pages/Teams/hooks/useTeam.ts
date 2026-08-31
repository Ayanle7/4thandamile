import { useEffect, useState } from "react"

import { getPlayers } from "@/api/players/playersApi"
import { getTeams } from "@/api/teams/teamsApi"
import { Player } from "@/types/player"
import { Team } from "@/types/team"

export function useTeam(
  teamAbbreviation: string | undefined
) {
  const [team, setTeam] = useState<Team | null>(null)
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTeam = async () => {
      if (!teamAbbreviation) {
        setError("Team not found.")
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const teams = await getTeams()

        const selectedTeam = teams.find(
          (team) =>
            team.abbreviation.toLowerCase() ===
            teamAbbreviation.toLowerCase()
        )

        if (!selectedTeam) {
          setError("Team not found.")
          return
        }

        setTeam(selectedTeam)

        const playerData = await getPlayers({
          team: selectedTeam.abbreviation,
          page_size: 100,
        })

        setPlayers(playerData.results)
      } catch (error) {
        console.error("Failed to fetch team:", error)
        setError("Failed to load team.")
      } finally {
        setLoading(false)
      }
    }

    fetchTeam()
  }, [teamAbbreviation])

  return {
    team,
    players,
    loading,
    error,
  }
}