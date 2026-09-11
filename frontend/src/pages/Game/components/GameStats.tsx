import { GameStats as GameStatsType } from "@/types/gameStats"
import { BarChart3 } from "lucide-react"

interface GameStatsProps {
  stats: GameStatsType
}

export default function GameStats({ stats }: GameStatsProps) {
  const statRows = [
    {
      label: "First Downs",
      value: stats.first_downs,
      max: 35,
    },
    {
      label: "Passing",
      value: stats.pass_completions,
      formatted: `${stats.pass_completions} / ${stats.pass_attempts}`,
      max: 40,
    },
    {
      label: "Passing Yards",
      value: stats.passing_yards,
      max: 400,
    },
    {
      label: "Rushing Yards",
      value: stats.rushing_yards,
      max: 250,
    },
    {
      label: "Turnovers",
      value: stats.interceptions_thrown + stats.fumbles_lost,
      formatted: `${stats.interceptions_thrown + stats.fumbles_lost} (${stats.interceptions_thrown} INT, ${stats.fumbles_lost} FUM)`,
      max: 5,
    },
    {
      label: "Third Down",
      value: stats.third_down_conversions,
      formatted: `${stats.third_down_conversions} / ${stats.third_down_attempts}`,
      max: 15,
    },
    {
      label: "Fourth Down",
      value: stats.fourth_down_conversions,
      formatted: `${stats.fourth_down_conversions} / ${stats.fourth_down_attempts}`,
      max: 5,
    },
    {
      label: "Time of Possession",
      value: stats.time_of_possession
        ? stats.time_of_possession / 60
        : 0,
      formatted: formatDuration(stats.time_of_possession),
      max: 45,
    },
    {
      label: "Red Zone",
      value: stats.red_zone_conversions,
      formatted: `${stats.red_zone_conversions} / ${stats.red_zone_attempts}`,
      max: 8,
    },
    {
      label: "Penalties",
      value: stats.penalties,
      formatted: `${stats.penalties} for ${stats.penalty_yards} yds`,
      max: 15,
    },
  ]

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-8">
      <div className="mb-4 flex items-center gap-2 border-b border-slate-800/80 pb-3 sm:mb-6 sm:pb-4">
        <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-sky-400" />
        <h2 className="text-base font-black text-white sm:text-lg">
          Team Statistics
        </h2>
      </div>

      <div className="space-y-4 sm:space-y-5">
        {statRows.map((row) => {
          const percentage = Math.min(
            100,
            Math.max(10, (row.value / row.max) * 100)
          )

          return (
            <div key={row.label} className="space-y-1 sm:space-y-1.5">
              <div className="flex justify-between text-[11px] sm:text-xs font-bold">
                <span className="text-slate-400">
                  {row.label}
                </span>

                <span className="text-sky-300">
                  {row.formatted ?? row.value}
                </span>
              </div>

              <div className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full bg-slate-950">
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

function formatDuration(duration: string | number | null | undefined) {
  if (!duration) return "0:00"

  if (typeof duration === "number") {
    const totalSeconds = Math.floor(duration)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60

    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const match = duration.match(/(\d+):(\d+):(\d+)/)

  if (match) {
    const hours = Number(match[1])
    const minutes = Number(match[2])
    const seconds = Number(match[3])

    return `${hours * 60 + minutes}:${seconds
      .toString()
      .padStart(2, "0")}`
  }

  return duration
}