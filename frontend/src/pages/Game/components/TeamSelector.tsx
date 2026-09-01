import { getTeamLogo } from "@/assets/teamLogos"
import { GameTeam } from "@/types/game"

interface TeamSelectorProps {
  homeTeam: GameTeam
  awayTeam: GameTeam
  selectedTeam: "home" | "away"
  onSelect: (team: "home" | "away") => void
}

export default function TeamSelector({
  homeTeam,
  awayTeam,
  selectedTeam,
  onSelect,
}: TeamSelectorProps) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-xl bg-white shadow-sm">
      {/* Away team */}
      <button
        type="button"
        onClick={() => onSelect("away")}
        className={`flex items-center justify-center gap-3 border-b-2 p-4 transition ${
          selectedTeam === "away"
            ? "border-black bg-gray-50"
            : "border-transparent"
        }`}
      >
        <img
          src={getTeamLogo(awayTeam.name)}
          alt={awayTeam.name}
          className="h-10 w-10 object-contain"
        />

        <span className="font-semibold">
          {awayTeam.abbreviation}
        </span>
      </button>

      {/* Home team */}
      <button
        type="button"
        onClick={() => onSelect("home")}
        className={`flex items-center justify-center gap-3 border-b-2 p-4 transition ${
          selectedTeam === "home"
            ? "border-black bg-gray-50"
            : "border-transparent"
        }`}
      >
        <img
          src={getTeamLogo(homeTeam.name)}
          alt={homeTeam.name}
          className="h-10 w-10 object-contain"
        />

        <span className="font-semibold">
          {homeTeam.abbreviation}
        </span>
      </button>
    </div>
  )
}