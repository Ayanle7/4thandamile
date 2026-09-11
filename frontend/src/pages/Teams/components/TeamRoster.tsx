import { useState } from "react"
import { Sword, Shield, Zap, UserX } from "lucide-react"

import { Player } from "@/types/player"
import { RosterStatus } from "@/types/roster"
import RosterPlayerList from "./RosterPlayerList"

interface TeamRosterProps {
  players: Player[]
}

const rosterTabs: {
  status: RosterStatus
  label: string
}[] = [
  {
    status: "ACT",
    label: "Active Roster",
  },
  {
    status: "RES",
    label: "Injured Reserve",
  },
  {
    status: "DEV",
    label: "Practice Squad",
  },
  {
    status: "PUP",
    label: "PUP List",
  },
]

export default function TeamRoster({ players }: TeamRosterProps) {
  const [selectedStatus, setSelectedStatus] = useState<RosterStatus>("ACT")

  const filteredPlayers = players.filter(
    (player) => player.roster_status === selectedStatus
  )

  const offense = filteredPlayers.filter((player) =>
    ["QB", "RB", "FB", "WR", "TE", "OL"].includes(player.position)
  )

  const defense = filteredPlayers.filter((player) =>
    ["DL", "LB", "DB"].includes(player.position)
  )

  const specialTeams = filteredPlayers.filter((player) =>
    ["K", "P", "LS", "KR"].includes(player.position)
  )

  const selectedTab = rosterTabs.find((tab) => tab.status === selectedStatus)

  return (
    <div className="space-y-6 text-slate-100 antialiased sm:space-y-8">
      {/* ROSTER STATUS TABS */}
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center border-b border-slate-800/80 pb-4 sm:pb-5">
        {rosterTabs.map((tab) => {
          const count = players.filter(
            (player) => player.roster_status === tab.status
          ).length

          const isSelected = selectedStatus === tab.status

          return (
            <button
              key={tab.status}
              onClick={() => setSelectedStatus(tab.status)}
              className={`group flex items-center justify-between sm:justify-start gap-1.5 rounded-xl px-2.5 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 sm:px-4 sm:py-2 sm:text-xs ${
                isSelected
                  ? "border border-blue-500/30 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "border border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <span className="whitespace-normal leading-tight text-left sm:truncate">
                {tab.label}
              </span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] font-extrabold shrink-0 sm:px-2 sm:text-[10px] ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200"
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* SELECTED ROSTER CONTENT */}
      <section className="space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
              {selectedTab?.label}
            </h3>
            <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400 sm:text-xs">
              {filteredPlayers.length}{" "}
              {filteredPlayers.length === 1 ? "Player" : "Players"} Assigned
            </p>
          </div>
        </div>

        {/* OFFENSE */}
        {offense.length > 0 && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Sword className="h-3.5 w-3.5" />
              </span>
              <h4 className="text-base font-bold text-white tracking-tight sm:text-lg">
                Offense
              </h4>
              <span className="text-xs font-semibold text-slate-500">
                ({offense.length})
              </span>
            </div>

            <RosterPlayerList players={offense} />
          </div>
        )}

        {/* DEFENSE */}
        {defense.length > 0 && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Shield className="h-3.5 w-3.5" />
              </span>
              <h4 className="text-base font-bold text-white tracking-tight sm:text-lg">
                Defense
              </h4>
              <span className="text-xs font-semibold text-slate-500">
                ({defense.length})
              </span>
            </div>

            <RosterPlayerList players={defense} />
          </div>
        )}

        {/* SPECIAL TEAMS */}
        {specialTeams.length > 0 && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Zap className="h-3.5 w-3.5" />
              </span>
              <h4 className="text-base font-bold text-white tracking-tight sm:text-lg">
                Special Teams
              </h4>
              <span className="text-xs font-semibold text-slate-500">
                ({specialTeams.length})
              </span>
            </div>

            <RosterPlayerList players={specialTeams} />
          </div>
        )}

        {/* NO PLAYERS EMPTY STATE */}
        {filteredPlayers.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-950/40 py-10 sm:py-12 text-center backdrop-blur-sm">
            <div className="mb-3 rounded-full border border-slate-800 bg-slate-900 p-3 text-slate-500">
              <UserX className="h-6 w-6" />
            </div>
            <p className="text-xs font-semibold text-slate-300 sm:text-sm">
              No players currently in this category
            </p>
            <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
              Select another status tab to view assigned team members.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}