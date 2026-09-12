import { useEffect, useState } from "react"

import { getTeams } from "@/api/teams/teamsApi"
import { Team } from "@/types/team"

export function useTeams() {
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true)

        const data = await getTeams()
        setTeams(data)
      } catch (error) {
        console.error("Failed to fetch teams:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTeams()
  }, [])

  return {
    teams,
    loading,
  }
}