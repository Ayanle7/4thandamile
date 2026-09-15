import { Link } from "react-router-dom"
import { ChevronRight, User } from "lucide-react"

import { Player } from "@/types/player"
import { getPlayerHeadshot } from "@/assets/playerHeadshots"

interface RosterPlayerRowProps {
  player: Player
}

export default function RosterPlayerRow({
  player,
}: RosterPlayerRowProps) {
  const headshot = getPlayerHeadshot(player.nfl_player_id)

  return (
    <Link
      to={`/players/${player.id}`}
      className="
        group
        block
        border-b
        border-slate-800
        bg-slate-900/90
        px-4
        py-3
        hover:bg-slate-800
        last:border-b-0
        sm:px-6
      "
    >
      <div className="flex items-center gap-4">

        {/* Jersey number */}
        <div className="w-12 shrink-0 text-xl font-black text-sky-400">
          {player.jersey_number !== null
            ? `#${player.jersey_number}`
            : "—"}
        </div>

        {/* Headshot */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
          {headshot ? (
            <img
              src={headshot}
              alt={`${player.first_name} ${player.last_name}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <User className="h-7 w-7 text-slate-400" />
          )}
        </div>

        {/* Name */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-extrabold text-white sm:text-lg">
            {player.first_name} {player.last_name}
          </p>

          {player.college && (
            <p className="truncate text-xs text-slate-300 sm:hidden">
              {player.college}
            </p>
          )}
        </div>

        {/* Position */}
        <div className="w-20 shrink-0 text-center">
          <span className="inline-block w-full rounded-md border border-sky-400/30 bg-sky-950/80 px-2.5 py-1 text-xs font-black uppercase tracking-widest text-sky-300">
            {player.position}
          </span>
        </div>

        {/* College */}
        <div className="hidden w-44 shrink-0 truncate text-sm font-bold text-slate-300 sm:block">
          {player.college || "—"}
        </div>

        {/* Chevron */}
        <div className="shrink-0 text-slate-400">
          <ChevronRight className="h-6 w-6" />
        </div>

      </div>
    </Link>
  )
}