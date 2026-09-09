import { Game } from "@/types/game"
import GameMatchup from "./GameMatchup"
import { Calendar, MapPin } from "lucide-react"

interface GameHeaderProps {
  game: Game
  userTimeZone?: string
}

export default function GameHeader({ game, userTimeZone }: GameHeaderProps) {
  const isFinal = game.status === "final"

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/90 shadow-2xl backdrop-blur-xl">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/60 px-6 py-4 text-xs font-bold text-slate-400">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-sky-400" />
          <span className="uppercase tracking-wider text-slate-300">
            Week {game.week} Matchup
          </span>
        </div>

        <div className="flex items-center gap-3">
          {game.stadium && (
            <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              <span>{game.stadium}</span>
            </div>
          )}

          {isFinal ? (
            <span className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-[10px] font-black tracking-widest text-sky-400 uppercase">
              FINAL
            </span>
          ) : (
            <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-[10px] font-black tracking-widest text-sky-300 uppercase">
              UPCOMING
            </span>
          )}
        </div>
      </div>

      {/* Matchup Body */}
      <div className="px-6 py-8 sm:py-10">
        <GameMatchup game={game} userTimeZone={userTimeZone} />
      </div>
    </div>
  )
}