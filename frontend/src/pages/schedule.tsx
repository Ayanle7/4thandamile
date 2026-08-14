import { useEffect, useState } from "react"
import { getGames } from "@/api/schedules/scheduleApi"
import { Game } from "@/types/game"
import { Card } from "@/components/ui/card"
import { getTeamLogo } from "@/assets/teamLogos"

export default function Schedule() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [week, setWeek] = useState(1)

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const data = await getGames(2026, week)
        setGames(data)
      } catch (error) {
        console.error("Failed to fetch games:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [week])

  if (loading) return <p>Loading...</p>

  return (
    <div className="min-h-screen bg-gray-200 py-6">
      <div className="mx-auto w-full px-10">

        <Card className="min-h-screen w-full">

          {/* Week navigation */}
          <div className="p-6">
            Week {week}
          </div>

          {/* Fixtures */}
          <div>
            {games.map((game) => (
              <div
                key={game.id}
                className="
                  flex
                  w-full
                  cursor-pointer
                  items-center
                  justify-center
                  gap-8
                  border-t
                  p-6
                  transition-colors
                  hover:bg-gray-200
                "
              >

                {/* Away team */}
                <div className="flex items-center gap-4">
                  <img
                    src={getTeamLogo(game.away_team.name)}
                    alt={game.away_team.name}
                    className="h-12 w-12 object-contain"
                  />

                  <span className="font-semibold">
                    {game.away_team.abbreviation}
                  </span>
                </div>

                {/* @ */}
                <span className="font-bold text-gray-500">
                  @
                </span>

                {/* Home team */}
                <div className="flex items-center gap-4">
                  <span className="font-semibold">
                    {game.home_team.abbreviation}
                  </span>

                  <img
                    src={getTeamLogo(game.home_team.name)}
                    alt={game.home_team.name}
                    className="h-12 w-12 object-contain"
                  />
                </div>

              </div>
            ))}
          </div>

        </Card>

      </div>
    </div>
  )
}