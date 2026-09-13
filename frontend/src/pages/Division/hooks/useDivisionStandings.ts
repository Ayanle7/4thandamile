import { useEffect, useState } from "react"

import { getDivisionStandings } from "@/api/divisions/divisionsApi"
import { DivisionTeam } from "@/types/division"

export function useDivisionStandings(
  divisionId: number | undefined,
  season: number
) {
  const [teams, setTeams] = useState<DivisionTeam[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Wait until a division has been selected
    if (divisionId === undefined) {
      return
    }

    const fetchStandings = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await getDivisionStandings(
          divisionId,
          season
        )

        setTeams(data.standings)
      } catch (error) {
        console.error("Failed to load standings:", error)
        setError("Failed to load division standings.")
      } finally {
        setLoading(false)
      }
    }

    fetchStandings()
  }, [divisionId, season])

  return {
    teams,
    loading,
    error,
  }
}

