type DivisionTabsProps = {
  divisions: string[]
  activeDivision: string
  onDivisionChange: (division: string) => void
}

export default function DivisionTabs({
  divisions,
  activeDivision,
  onDivisionChange,
}: DivisionTabsProps) {
  return (
    <div className="flex justify-center gap-2 border-b px-4">
      {divisions.map((division) => (
        <button
          key={division}
          type="button"
          onClick={() => onDivisionChange(division)}
          className={`
            px-6 py-3 text-sm font-semibold transition-colors
            ${
              activeDivision === division
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-black"
            }
          `}
        >
          {division}
        </button>
      ))}
    </div>
  )
}