import { GameStats as GameStatsType } from "@/types/gameStats"
import { BarChart3 } from "lucide-react"

interface GameStatsProps {
  stats: GameStatsType
}

export default function GameStats({ stats }: GameStatsProps) {
  const statRows = [
    { label: "First Downs", value: stats.first_downs, max: 35 },
    { label: "Passing Yards", value: stats.passing_yards, max: 400 },
    { label: "Rushing Yards", value: stats.rushing_yards, max: 250 },
    {
      label: "Turnovers",
      value: stats.interceptions_thrown + stats.fumbles_lost,
      formatted: `${stats.interceptions_thrown + stats.fumbles_lost} (${stats.interceptions_thrown} INT, ${stats.fumbles_lost} FUM)`,
      max: 5,
    },
    {
      label: "Penalties",
      value: stats.penalties,
      formatted: `${stats.penalties} for ${stats.penalty_yards} yds`,
      max: 15,
    },
  ]

  return (
    <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
      <div className="mb-6 flex items-center gap-2 border-b border-slate-800/80 pb-4">
        <BarChart3 className="h-5 w-5 text-sky-400" />
        <h2 className="text-lg font-black text-white">Team Statistics</h2>
      </div>

      <div className="space-y-5">
        {statRows.map((row) => {
          const percentage = Math.min(
            100,
            Math.max(10, (row.value / row.max) * 100)
          )

          return (
            <div key={row.label} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-400">{row.label}</span>
                <span className="text-sky-300">
                  {row.formatted ?? row.value}
                </span>
              </div>

              {/* Stat visual bar */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}