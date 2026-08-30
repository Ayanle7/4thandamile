import { useEffect, useState } from "react"

import { getPlayers } from "@/api/players/playersApi"
import { getTeams } from "@/api/teams/teamsApi"
import { Player } from "@/types/player"
import { Team } from "@/types/team"


interface PlayerPosition {
  value: string
  label: string
}

interface UsePlayersFilters {
  team: string
  position: string
  status: string
}

export function usePlayers({
  team,
  position,
  status,
}: UsePlayersFilters) {
  const [players, setPlayers] = useState<Player[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [page, setPage] = useState(1)
  const [totalPlayers, setTotalPlayers] = useState(0)

  const positions: PlayerPosition[] = [
    { value: "QB", label: "Quarterback" },
    { value: "RB", label: "Running Back" },
    { value: "FB", label: "Fullback" },
    { value: "WR", label: "Wide Receiver" },
    { value: "TE", label: "Tight End" },
    { value: "OL", label: "Offensive Line" },
    { value: "DL", label: "Defensive Line" },
    { value: "LB", label: "Linebacker" },
    { value: "DB", label: "Defensive Back" },
    { value: "K", label: "Kicker" },
    { value: "P", label: "Punter" },
    { value: "LS", label: "Long Snapper" },
    { value: "KR", label: "Kick Returner" },
  ]

  useEffect(() => {
    setPage(1)
  }, [team, position, status])

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await getPlayers({
          page,
          team,
          position,
          status,
        })

        setPlayers(data.results)
        setTotalPlayers(data.count)
      } catch (error) {
        console.error("Failed to fetch players:", error)
        setError("Failed to load players.")
      } finally {
        setLoading(false)
      }
    }

    fetchPlayers()
  }, [page, team, position, status])

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const data = await getTeams()
        setTeams(data)
      } catch (error) {
        console.error("Failed to fetch teams:", error)
      }
    }

    fetchTeams()
  }, [])

  return {
    players,
    teams,
    positions,
    loading,
    error,
    page,
    setPage,
    totalPlayers,
  }
}