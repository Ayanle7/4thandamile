import { useState } from "react"

import { Player } from "@/types/player"
import { RosterStatus } from "@/types/roster"
import PlayerGrid from "@/pages/Players/components/PlayerGrid"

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
    status: "PUP",
    label: "PUP",
  },
  {
    status: "DEV",
    label: "Practice Squad",
  },
]

export default function TeamRoster({
  players,
}: TeamRosterProps) {
  const [selectedStatus, setSelectedStatus] =
    useState<RosterStatus>("ACT")

  const filteredPlayers = players.filter(
    (player) => player.roster_status === selectedStatus
  )

  const offense = filteredPlayers.filter((player) =>
    ["QB", "RB", "FB", "WR", "TE", "OL"].includes(
      player.position
    )
  )

  const defense = filteredPlayers.filter((player) =>
    ["DL", "LB", "DB"].includes(player.position)
  )

  const specialTeams = filteredPlayers.filter((player) =>
    ["K", "P", "LS", "KR"].includes(player.position)
  )

  const selectedTab = rosterTabs.find(
    (tab) => tab.status === selectedStatus
  )

  return (
    <div>
      {/* Roster status tabs */}
      <div className="mb-10 flex flex-wrap gap-2 border-b pb-4">
        {rosterTabs.map((tab) => {
          const count = players.filter(
            (player) => player.roster_status === tab.status
          ).length

          const isSelected =
            selectedStatus === tab.status

          return (
            <button
              key={tab.status}
              onClick={() =>
                setSelectedStatus(tab.status)
              }
              className={
                isSelected
                  ? "rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
                  : "rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
              }
            >
              {tab.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Selected roster */}
      <section>
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            {selectedTab?.label}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {filteredPlayers.length} players
          </p>
        </div>

        {/* Offense */}
        {offense.length > 0 && (
          <div className="mb-10">
            <h3 className="mb-6 text-xl font-semibold">
              Offense
            </h3>

            <PlayerGrid players={offense} />
          </div>
        )}

        {/* Defense */}
        {defense.length > 0 && (
          <div className="mb-10">
            <h3 className="mb-6 text-xl font-semibold">
              Defense
            </h3>

            <PlayerGrid players={defense} />
          </div>
        )}

        {/* Special Teams */}
        {specialTeams.length > 0 && (
          <div>
            <h3 className="mb-6 text-xl font-semibold">
              Special Teams
            </h3>

            <PlayerGrid players={specialTeams} />
          </div>
        )}

        {/* No players */}
        {filteredPlayers.length === 0 && (
          <p className="py-12 text-center text-sm text-gray-500">
            No players found.
          </p>
        )}
      </section>
    </div>
  )
}