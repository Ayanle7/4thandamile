import { Link } from "react-router-dom"
import { ChevronRight, User } from "lucide-react"

import { Player } from "@/types/player"

interface RosterPlayerRowProps {
  player: Player
}

export default function RosterPlayerRow({ player }: RosterPlayerRowProps) {
  return (
    <Link
      to={`/players/${player.id}`}
      className="
        group
        relative
        block
        border-b
        border-slate-800
        bg-slate-900/90
        px-4
        py-3.5
        transition-all
        duration-150
        hover:border-sky-500/50
        hover:bg-slate-800
        hover:shadow-lg
        hover:shadow-sky-950/50
        last:border-b-0
        sm:px-6
      "
    >
      <div className="flex items-center gap-4">
        
        {/* 1. HIGH-CONTRAST JERSEY NUMBER */}
        <div className="w-12 shrink-0 text-xl font-black tracking-tight text-sky-400 transition-transform duration-150 group-hover:scale-110">
          {player.jersey_number !== null ? `#${player.jersey_number}` : "—"}
        </div>

        {/* 2. HEADSHOT FRAME */}
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-slate-700 bg-slate-950 shadow-md transition-all duration-150 group-hover:border-sky-400">
          {player.headshot_url ? (
            <img
              src={player.headshot_url}
              alt={`${player.first_name} ${player.last_name}`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex items-center justify-center text-slate-400">
              <User className="h-7 w-7" />
            </div>
          )}
        </div>

        {/* 3. PLAYER NAME & MOBILE SUBTEXT */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-extrabold text-white transition-colors group-hover:text-sky-300 sm:text-lg">
            {player.first_name} {player.last_name}
          </p>
          {player.college && (
            <p className="truncate text-xs font-semibold text-slate-300 sm:hidden">
              {player.college}
            </p>
          )}
        </div>

        {/* 4. VIBRANT POSITION BADGE */}
        <div className="w-20 shrink-0 text-center">
          <span className="inline-block w-full rounded-md border border-sky-400/30 bg-sky-950/80 px-2.5 py-1 text-xs font-black uppercase tracking-widest text-sky-300 shadow-sm transition-all group-hover:border-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950">
            {player.position}
          </span>
        </div>

        {/* 5. COLLEGE (DESKTOP) */}
        <div className="hidden w-44 shrink-0 truncate text-sm font-bold text-slate-300 sm:block">
          {player.college || "—"}
        </div>

        {/* 6. ACTION CHEVRON */}
        <div className="flex shrink-0 items-center text-slate-400 transition-all duration-150 group-hover:translate-x-1 group-hover:text-sky-400">
          <ChevronRight className="h-6 w-6 stroke-[2.5]" />
        </div>

      </div>
    </Link>
  )
}