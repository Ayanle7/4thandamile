import { useState } from "react"
import {
  ArrowLeft,
  X,
  ChevronRight,
  Check,
} from "lucide-react"

import { Team } from "@/types/team"
import { getTeamLogo } from "@/assets/teamLogos"

type Props = {
  teams: Team[]
  selectedTeams: string[]
  setSelectedTeams: (teams: string[]) => void
}

export default function ScheduleFilters({
  teams,
  selectedTeams,
  setSelectedTeams,
}: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const [conference, setConference] = useState<"AFC" | "NFC">("AFC")

  const conferenceTeams = teams.filter(
    (team) => team.conference === conference
  )

  const handleTeamSelect = (abbreviation: string) => {
    if (selectedTeams.includes(abbreviation)) {
      setSelectedTeams(
        selectedTeams.filter((team) => team !== abbreviation)
      )
    } else {
      setSelectedTeams([
        ...selectedTeams,
        abbreviation,
      ])
    }
  }

  const handleSelectAll = () => {
    const conferenceAbbreviations = conferenceTeams.map(
      (team) => team.abbreviation
    )

    setSelectedTeams([
      ...new Set([
        ...selectedTeams,
        ...conferenceAbbreviations,
      ]),
    ])
  }

  const handleClearConference = () => {
    const conferenceAbbreviations = conferenceTeams.map(
      (team) => team.abbreviation
    )

    setSelectedTeams(
      selectedTeams.filter(
        (team) => !conferenceAbbreviations.includes(team)
      )
    )
  }

  const handleReset = () => {
    setSelectedTeams([])
  }

  return (
    <>
      {/* Filter button */}
      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="
            flex
            cursor-pointer
            items-center
            gap-3
            rounded-lg
            border
            border-slate-700
            bg-slate-800
            px-4
            py-3
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-slate-700
          "
        >
          <span>🏈</span>

          <span>
            {selectedTeams.length > 0
              ? `${selectedTeams.length} selected`
              : "Teams"}
          </span>

          <ChevronRight className="h-4 w-4 text-slate-400" />
        </button>
      </div>

      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`
          fixed
          inset-0
          z-40
          bg-black/50
          transition-opacity
          duration-300
          ${
            isOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      />

      {/* Drawer */}
      <aside
        className={`
          fixed
          inset-y-0
          right-0
          z-50
          flex
          w-full
          max-w-md
          flex-col
          bg-slate-950
          text-white
          shadow-2xl
          transition-transform
          duration-300
          ease-in-out
          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="
                rounded-md
                p-2
                text-slate-400
                transition
                hover:bg-slate-800
                hover:text-white
              "
              aria-label="Close"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <h2 className="text-lg font-bold">
              Select Teams
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="
              rounded-md
              p-2
              text-slate-400
              transition
              hover:bg-slate-800
              hover:text-white
            "
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* AFC / NFC tabs */}
        <div className="border-b border-slate-800 px-5">
          <div className="grid grid-cols-2">
            {(["AFC", "NFC"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setConference(item)}
                className={`
                  border-b-2
                  py-4
                  text-sm
                  font-bold
                  transition
                  ${
                    conference === item
                      ? "border-orange-500 text-orange-500"
                      : "border-transparent text-slate-400 hover:text-white"
                  }
                `}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Conference controls */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
          <span className="text-sm text-slate-400">
            {conferenceTeams.length} Teams
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSelectAll}
              className="
                cursor-pointer
                rounded-md
                px-3
                py-2
                text-xs
                font-semibold
                text-orange-500
                transition
                hover:bg-slate-800
              "
            >
              Select all
            </button>

            <button
              type="button"
              onClick={handleClearConference}
              className="
                cursor-pointer
                rounded-md
                px-3
                py-2
                text-xs
                font-semibold
                text-slate-400
                transition
                hover:bg-slate-800
                hover:text-white
              "
            >
              Clear
            </button>
          </div>
        </div>

        {/* Teams */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="space-y-2">
            {conferenceTeams.map((team) => {
              const isSelected =
                selectedTeams.includes(team.abbreviation)

              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() =>
                    handleTeamSelect(team.abbreviation)
                  }
                  className={`
                    flex
                    w-full
                    cursor-pointer
                    items-center
                    justify-between
                    rounded-lg
                    border
                    px-4
                    py-3
                    transition
                    ${
                      isSelected
                        ? "border-orange-500 bg-orange-500/10"
                        : "border-slate-800 bg-slate-900 hover:bg-slate-800"
                    }
                  `}
                >
                  {/* Team information */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center">
                      <img
                        src={getTeamLogo(team.name)}
                        alt={team.name}
                        className="h-9 w-9 object-contain"
                      />
                    </div>

                    <div className="text-left">
                      <p className="text-sm font-semibold text-white">
                        {team.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        {team.abbreviation}
                      </p>
                    </div>
                  </div>

                  {/* Selection indicator */}
                  <div
                    className={`
                      flex
                      h-5
                      w-5
                      items-center
                      justify-center
                      rounded-full
                      border
                      ${
                        isSelected
                          ? "border-orange-500 bg-orange-500"
                          : "border-slate-600"
                      }
                    `}
                  >
                    {isSelected && (
                      <Check className="h-3 w-3 text-white" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Bottom controls */}
        <div className="border-t border-slate-800 bg-slate-950 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="
                cursor-pointer
                rounded-lg
                px-4
                py-3
                text-sm
                font-semibold
                text-slate-400
                transition
                hover:bg-slate-800
                hover:text-white
              "
            >
              Reset filters
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="
                cursor-pointer
                rounded-lg
                bg-orange-500
                px-5
                py-3
                text-sm
                font-bold
                text-white
                transition
                hover:bg-orange-600
              "
            >
              Done
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}