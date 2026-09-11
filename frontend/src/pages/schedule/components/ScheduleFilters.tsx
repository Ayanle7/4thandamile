import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import {
  ArrowLeft,
  X,
  ChevronRight,
  Check,
  Filter,
  RotateCcw,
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
  const [conference, setConference] = useState<"AFC" | "NFC">("NFC")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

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

  // Dynamic theme accents based on active conference inside the filter drawer
  const isAfc = conference === "AFC"
  const themeAccentText = isAfc ? "text-red-400" : "text-sky-400"
  const themeHoverBorder = isAfc ? "hover:border-red-500/50" : "hover:border-sky-500/50"
  const themeHoverShadow = isAfc ? "hover:shadow-red-950/40" : "hover:shadow-sky-950/40"
  const badgeBorder = isAfc ? "border-red-400/30 bg-red-950 text-red-300" : "border-sky-400/30 bg-sky-950 text-sky-300"
  const selectAllBtnStyles = isAfc
    ? "border-red-400/30 bg-red-950/80 text-red-300 hover:bg-red-900/80"
    : "border-sky-400/30 bg-sky-950/80 text-sky-300 hover:bg-sky-900/80"
  const selectedTeamCard = isAfc
    ? "border-red-500/60 bg-red-950/40 shadow-sm shadow-red-950"
    : "border-sky-500/60 bg-sky-950/40 shadow-sm shadow-sky-950"
  const selectedCheckbox = isAfc
    ? "border-red-400 bg-red-500 text-slate-950 shadow-sm shadow-red-400/50"
    : "border-sky-400 bg-sky-400 text-slate-950 shadow-sm shadow-sky-400/50"
  const doneButtonStyles = isAfc
    ? "border-red-400/40 bg-red-500 shadow-red-500/20 hover:bg-red-400 text-white"
    : "border-sky-400/40 bg-sky-500 shadow-sky-500/20 hover:bg-sky-400 text-slate-950"

  return (
    <>
      {/* TRIGGER FILTER BUTTON */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={`
            group
            flex
            cursor-pointer
            items-center
            gap-2
            rounded-xl
            border
            border-slate-800
            bg-slate-950/80
            px-3.5
            py-2
            text-xs
            font-bold
            text-white
            shadow-sm
            backdrop-blur-md
            transition-all
            duration-200
            sm:px-4
            sm:py-2.5
            sm:text-sm
            ${themeHoverBorder}
            ${themeHoverShadow}
            hover:bg-slate-900
          `}
        >
          <Filter className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${themeAccentText}`} />

          <span className="tracking-tight">
            {selectedTeams.length > 0
              ? `${selectedTeams.length} Selected`
              : "Filter Teams"}
          </span>

          {selectedTeams.length > 0 && (
            <span className={`flex h-5 items-center justify-center rounded-full border px-2 text-[11px] font-black ${badgeBorder}`}>
              {selectedTeams.length}
            </span>
          )}

          <ChevronRight className={`h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:${themeAccentText}`} />
        </button>
      </div>

      {/* PORTAL OVERLAY & DRAWER */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] ${
              isOpen ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* BACKDROP OVERLAY */}
            <div
              onClick={() => setIsOpen(false)}
              className={`
                absolute
                inset-0
                bg-slate-950/80
                backdrop-blur-sm
                transition-opacity
                duration-300
                ${
                  isOpen
                    ? "opacity-100"
                    : "opacity-0"
                }
              `}
            />

            {/* DRAWER PANEL */}
            <aside
              className={`
                absolute
                inset-y-0
                right-0
                flex
                w-full
                max-w-md
                flex-col
                border-l
                border-slate-800/80
                bg-slate-950
                text-slate-100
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
              {/* DRAWER HEADER */}
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="
                      rounded-xl
                      border
                      border-slate-800
                      bg-slate-900
                      p-2
                      text-slate-400
                      transition
                      hover:border-slate-700
                      hover:text-white
                    "
                    aria-label="Close"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>

                  <h2 className="text-lg font-black tracking-tight text-white sm:text-xl">
                    Filter By Team
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="
                    rounded-xl
                    border
                    border-slate-800
                    bg-slate-900
                    p-2
                    text-slate-400
                    transition
                    hover:border-slate-700
                    hover:text-white
                  "
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* CONFERENCE TABS */}
              <div className="border-b border-slate-800/80 bg-slate-950 px-4 sm:px-6">
                <div className="grid grid-cols-2 gap-2 pt-3">
                  {(["AFC", "NFC"] as const).map((item) => {
                    const isItemActive = conference === item
                    const isItemAfc = item === "AFC"
                    const tabActiveText = isItemAfc ? "text-red-400" : "text-sky-400"
                    const tabIndicator = isItemAfc ? "bg-red-500 shadow-sm shadow-red-500/50" : "bg-sky-400 shadow-sm shadow-sky-400/50"

                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setConference(item)}
                        className={`
                          relative
                          pb-3
                          pt-2
                          text-center
                          text-xs
                          font-black
                          uppercase
                          tracking-wider
                          transition-all
                          sm:text-sm
                          ${
                            isItemActive
                              ? tabActiveText
                              : "text-slate-400 hover:text-slate-200"
                          }
                        `}
                      >
                        {item}
                        {isItemActive && (
                          <span className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full ${tabIndicator}`} />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* CONFERENCE CONTROLS */}
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/50 px-4 py-3 sm:px-6">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 sm:text-xs">
                  {conferenceTeams.length} {conference} Teams
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className={`
                      cursor-pointer
                      rounded-lg
                      border
                      px-3
                      py-1.5
                      text-xs
                      font-extrabold
                      transition
                      ${selectAllBtnStyles}
                    `}
                  >
                    Select All
                  </button>

                  <button
                    type="button"
                    onClick={handleClearConference}
                    className="
                      cursor-pointer
                      rounded-lg
                      border
                      border-slate-800
                      bg-slate-900
                      px-3
                      py-1.5
                      text-xs
                      font-bold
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

              {/* TEAMS LIST */}
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
                <div className="space-y-2.5">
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
                          group
                          flex
                          w-full
                          cursor-pointer
                          items-center
                          justify-between
                          rounded-2xl
                          border
                          p-3
                          transition-all
                          duration-200
                          sm:p-3.5
                          ${
                            isSelected
                              ? selectedTeamCard
                              : "border-slate-800/80 bg-slate-900/80 hover:border-slate-700 hover:bg-slate-900"
                          }
                        `}
                      >
                        {/* Team information */}
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 p-1.5 shadow-inner sm:h-11 sm:w-11">
                            <img
                              src={getTeamLogo(team.name)}
                              alt={team.name}
                              className="h-full w-full object-contain"
                            />
                          </div>

                          <div className="text-left">
                            <p className={`text-xs font-extrabold text-white transition-colors sm:text-sm group-hover:${themeAccentText}`}>
                              {team.name}
                            </p>

                            <p className={`text-[11px] font-black uppercase tracking-wider sm:text-xs ${themeAccentText}`}>
                              {team.abbreviation}
                            </p>
                          </div>
                        </div>

                        {/* Selection indicator */}
                        <div
                          className={`
                            flex
                            h-6
                            w-6
                            items-center
                            justify-center
                            rounded-full
                            border
                            transition-all
                            ${
                              isSelected
                                ? selectedCheckbox
                                : "border-slate-700 bg-slate-950"
                            }
                          `}
                        >
                          {isSelected && (
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* BOTTOM CONTROLS */}
              <div className="border-t border-slate-800/80 bg-slate-950/90 px-4 py-4 sm:px-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="
                      flex
                      cursor-pointer
                      items-center
                      gap-1.5
                      rounded-xl
                      px-3
                      py-3
                      text-xs
                      font-extrabold
                      uppercase
                      tracking-wider
                      text-slate-400
                      transition
                      hover:bg-slate-900
                      hover:text-white
                    "
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className={`
                      flex-1
                      cursor-pointer
                      rounded-xl
                      border
                      px-5
                      py-3
                      text-xs
                      font-black
                      uppercase
                      tracking-wider
                      shadow-lg
                      transition
                      active:scale-98
                      ${doneButtonStyles}
                    `}
                  >
                    Done ({selectedTeams.length})
                  </button>
                </div>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  )
}