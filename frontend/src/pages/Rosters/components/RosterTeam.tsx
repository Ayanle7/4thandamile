import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"

import { getTeamLogo } from "@/assets/teamLogos"

interface RosterTeamProps {
  team: {
    name: string
    abbreviation: string
  }
}

export default function RosterTeam({ team }: RosterTeamProps) {
  return (
    <Link
      to={`/teams/${team.abbreviation}`}
      className="
        group
        relative
        flex
        items-center
        gap-3
        rounded-xl
        border
        border-slate-800
        bg-slate-950/80
        p-3
        shadow-sm
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:border-sky-500/50
        hover:bg-slate-800/80
        hover:shadow-md
        hover:shadow-sky-950/40
      "
    >
      {/* TEAM LOGO FRAME */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-1.5 shadow-inner transition-transform duration-200 group-hover:scale-105 group-hover:border-sky-400/40">
        <img
          src={getTeamLogo(team.name)}
          alt={team.name}
          className="h-full w-full object-contain"
        />
      </div>

      {/* TEAM INFORMATION */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-white transition-colors group-hover:text-sky-300">
          {team.name}
        </p>

        <p className="text-xs font-black uppercase tracking-wider text-sky-400">
          {team.abbreviation}
        </p>
      </div>

      {/* CHEVRON ACTION INDICATOR */}
      <ChevronRight
        className="
          h-5
          w-5
          shrink-0
          stroke-[2.5]
          text-slate-500
          transition-all
          duration-200
          group-hover:translate-x-1
          group-hover:text-sky-400
        "
      />
    </Link>
  )
}