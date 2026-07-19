import { useEffect, useState } from "react"
import { getGames } from "@/api/schedules/scheduleApi"
import { Game } from "@/types/game"

export default function Schedule() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getGames().then((data) => {
      setGames(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <div>
      {games.map((game) => (
        <div key={game.id}>
          {game.home_team} vs {game.away_team}
        </div>
      ))}
    </div>
  )
}