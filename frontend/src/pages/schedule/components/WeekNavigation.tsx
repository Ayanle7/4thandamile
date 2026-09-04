import { ChevronLeft, ChevronRight } from "lucide-react"

type Props = {
  week: number
  setWeek: (week: number) => void
}

export default function WeekNavigation({
  week,
  setWeek,
}: Props) {
  const weeks = Array.from(
    { length: 18 },
    (_, index) => index + 1
  )

  return (
    <div className="flex items-center border-b border-slate-700 bg-slate-900">

      {/* Previous */}
      <button
        onClick={() =>
          setWeek(Math.max(1, week - 1))
        }
        disabled={week === 1}
        aria-label="Previous week"
        className="
          flex
          h-12
          w-12
          cursor-pointer
          shrink-0
          items-center
          justify-center
          text-slate-400
          transition-colors
          hover:bg-slate-800
          hover:text-white
          disabled:cursor-not-allowed
          disabled:opacity-30
        "
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Weeks */}
      <div className="flex flex-1 overflow-x-auto scrollbar-hide">
        {weeks.map((weekNumber) => (
          <button
            key={weekNumber}
            onClick={() => setWeek(weekNumber)}
            className={`
              cursor-pointer
              whitespace-nowrap
              px-4
              py-4
              text-sm
              font-semibold
              transition-colors
              ${
                week === weekNumber
                  ? "border-b-2 border-orange-500 text-orange-500"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }
            `}
          >
            Week {weekNumber}
          </button>
        ))}
      </div>

      {/* Next */}
      <button
        onClick={() =>
          setWeek(Math.min(18, week + 1))
        }
        disabled={week === 18}
        aria-label="Next week"
        className="
          flex
          h-12
          w-12
          shrink-0
          cursor-pointer
          items-center
          justify-center
          text-slate-400
          transition-colors
          hover:bg-slate-800
          hover:text-white
          disabled:cursor-not-allowed
          disabled:opacity-30
        "
      >
        <ChevronRight className="h-5 w-5" />
      </button>

    </div>
  )
}