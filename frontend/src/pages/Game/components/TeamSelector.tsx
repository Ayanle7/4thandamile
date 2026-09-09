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
    <div className="grid grid-cols-2 rounded-2xl border border-slate-800 bg-slate-900/90 p-1.5 shadow-2xl backdrop-blur-xl">
      {/* Away Team */}
      <button
        type="button"
        onClick={() => onSelect("away")}
        className={`flex items-center justify-center gap-3 rounded-xl px-4 py-3 font-extrabold transition-all ${
          selectedTeam === "away"
            ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20"
            : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
        }`}
      >
        <img
          src={getTeamLogo(awayTeam.name)}
          alt={awayTeam.name}
          className="h-6 w-6 object-contain"
        />
        <span className="text-sm tracking-wide">{awayTeam.abbreviation} Stats</span>
      </button>

      {/* Home Team */}
      <button
        type="button"
        onClick={() => onSelect("home")}
        className={`flex items-center justify-center gap-3 rounded-xl px-4 py-3 font-extrabold transition-all ${
          selectedTeam === "home"
            ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20"
            : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
        }`}
      >
        <img
          src={getTeamLogo(homeTeam.name)}
          alt={homeTeam.name}
          className="h-6 w-6 object-contain"
        />
        <span className="text-sm tracking-wide">{homeTeam.abbreviation} Stats</span>
      </button>
    </div>
  )
}