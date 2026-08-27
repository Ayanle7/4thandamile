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
    <div className="flex justify-center overflow-x-auto border-b">
      {divisions.map((division) => (
        <button
            key={division}
            onClick={() => onDivisionChange(division)}
            className="
              group
              relative
              px-6
              py-3
              transition-all
              duration-300
              "
            >
            <span
              className={`
                relative
                z-10
                inline-block
                transition-transform
                duration-300
                ${
                  activeDivision === division
                    ? "translate-y-0 font-bold"
                    : "group-hover:-translate-y-2"
                }
              `}
            >
              {division}
            </span>

            
            {activeDivision === division && (
              <div
                className="
                  absolute
                  bottom-0
                  left-1/2
                  h-1
                  w-10
                  -translate-x-1/2
                  rounded-full
                  bg-black
                "
              />
            )}
          </button>
        
      ))}
    </div>
  )
}