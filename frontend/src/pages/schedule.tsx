import { useEffect, useState } from "react"
import { getGames } from "@/api/schedules/scheduleApi"
import { Game } from "@/types/game"

export default function Schedule() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const data = await getGames()
        setGames(data)
      } catch (error) {
        console.error("Failed to fetch games:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <div>
      {games.map((game) => (
        <div key={game.id}>
          {game.away_team.abbreviation} @ {game.home_team.abbreviation}
        </div>
      ))}
    </div>
  )
}