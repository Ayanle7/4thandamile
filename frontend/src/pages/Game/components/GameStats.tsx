import { GameStats as GameStatsType } from "@/types/gameStats"

interface GameStatsProps {
  stats: GameStatsType
}

export default function GameStats({ stats }: GameStatsProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">Team Statistics</h2>

      <div className="mt-6 space-y-4">
        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">First Downs</span>
          <span className="font-semibold">{stats.first_downs}</span>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Passing Yards</span>
          <span className="font-semibold">{stats.passing_yards}</span>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Rushing Yards</span>
          <span className="font-semibold">{stats.rushing_yards}</span>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Turnovers</span>
          <span className="font-semibold">
            {stats.interceptions_thrown + stats.fumbles_lost}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Penalties</span>
          <span className="font-semibold">
            {stats.penalties} for {stats.penalty_yards} yards
          </span>
        </div>
      </div>
    </div>
  )
}