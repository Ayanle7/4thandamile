import { useEffect, useState } from "react"

interface CurrentScheduleWeek {
  season: number
  week: number
}

export function useCurrentScheduleWeek() {
  const [currentWeek, setCurrentWeek] = useState<number | null>(null)
  const [currentSeason, setCurrentSeason] = useState<number | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchCurrentWeek = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/games/current-week/`
        )

        if (!response.ok) {
          throw new Error("Failed to fetch current schedule week")
        }

        const data: CurrentScheduleWeek = await response.json()

        setCurrentWeek(data.week)
        setCurrentSeason(data.season)
      } catch (error) {
        console.error("Failed to fetch current schedule week:", error)
        setError(true)
      }
    }

    fetchCurrentWeek()
  }, [])

  return {
    currentWeek,
    currentSeason,
    error,
  }
}