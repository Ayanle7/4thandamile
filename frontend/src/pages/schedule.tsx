import { useEffect, useState } from "react"
import { getGames } from "@/api/schedules/scheduleApi"
import { Game } from "@/types/game"
import { Card } from "@/components/ui/card"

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
  <div className="min-h-screen bg-gray-200">
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Card>

        {/* Week navigation */}
        <div>
          Week 1
        </div>

        {/* Fixtures */}
        {games.map((game) => (
          <div key={game.id}>
            {game.away_team.abbreviation} @ {game.home_team.abbreviation}
          </div>
        ))}

      </Card>
    </div>
  </div>
  )
}