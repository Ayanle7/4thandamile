type DivisionTabsProps = {
  divisions: string[]
  activeDivision: string
  onDivisionChange: (division: string) => void
  activeConference?: string
}

export default function DivisionTabs({
  divisions,
  activeDivision,
  onDivisionChange,
  activeConference = "NFC",
}: DivisionTabsProps) {
  const isAfc = activeConference === "AFC"
  
  // Dynamic active background and shadow based on conference
  const activeStyles = isAfc
    ? "bg-red-500 text-white shadow-md shadow-red-500/20"
    : "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20"

  return (
    <div className="flex justify-center overflow-x-auto border-b border-slate-800/80 bg-slate-950/40 px-4 py-3 no-scrollbar">
      <div className="flex gap-2">
        {divisions.map((division) => {
          const isActive = activeDivision === division

          return (
            <button
              key={division}
              onClick={() => onDivisionChange(division)}
              className={`
                relative rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-wider transition-all duration-200
                ${
                  isActive
                    ? activeStyles
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
                }
              `}
            >
              {division}
            </button>
          )
        })}
      </div>
    </div>
  )
}