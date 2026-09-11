import { ChevronLeft, ChevronRight, Flame } from "lucide-react"

type Props = {
  week: number
  setWeek: (week: number) => void
}

export default function WeekNavigation({ week, setWeek }: Props) {
  return (
    <div className="flex w-full justify-center px-2 py-2 sm:px-4">
      <div className="relative flex w-full max-w-md items-center justify-between gap-2 rounded-2xl border border-slate-800/90 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-2xl sm:max-w-none sm:justify-center sm:gap-6 sm:rounded-3xl sm:p-2.5">
        
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute -top-12 left-1/2 h-20 w-48 -translate-x-1/2 rounded-full bg-sky-500/20 blur-2xl" />

        {/* PREVIOUS BUTTON */}
        <button
          onClick={() => setWeek(Math.max(1, week - 1))}
          disabled={week === 1}
          aria-label="Previous week"
          className="
            group
            relative
            flex
            h-11
            w-11
            sm:h-14
            sm:w-14
            shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-xl
            sm:rounded-2xl
            border
            border-slate-800
            bg-slate-950/80
            text-slate-300
            shadow-md
            transition-all
            duration-200
            hover:scale-105
            hover:border-sky-500/50
            hover:bg-slate-800
            hover:text-sky-400
            hover:shadow-sky-950/50
            active:scale-95
            disabled:cursor-not-allowed
            disabled:border-slate-800/30
            disabled:bg-slate-950/30
            disabled:text-slate-700
            disabled:opacity-30
            disabled:hover:scale-100
          "
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5] transition-transform duration-200 group-hover:-translate-x-0.5" />
        </button>

        {/* CENTERED WEEK BRANDING */}
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-950/90 px-4 py-2 shadow-inner sm:min-w-[210px] sm:flex-initial sm:rounded-2xl sm:px-6 sm:py-2.5">
          <div className="mb-0.5 inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-950/80 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-sky-400 shadow-sm sm:px-2.5 sm:text-xs">
            <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-sky-400 animate-pulse" />
            Week
          </div>

          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-xl font-black tracking-tight text-white drop-shadow-md sm:text-4xl">
              {week}
            </span>
            <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider sm:text-sm">
              / 18
            </span>
          </div>
        </div>

        {/* NEXT BUTTON */}
        <button
          onClick={() => setWeek(Math.min(18, week + 1))}
          disabled={week === 18}
          aria-label="Next week"
          className="
            group
            relative
            flex
            h-11
            w-11
            sm:h-14
            sm:w-14
            shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-xl
            sm:rounded-2xl
            border
            border-slate-800
            bg-slate-950/80
            text-slate-300
            shadow-md
            transition-all
            duration-200
            hover:scale-105
            hover:border-sky-500/50
            hover:bg-slate-800
            hover:text-sky-400
            hover:shadow-sky-950/50
            active:scale-95
            disabled:cursor-not-allowed
            disabled:border-slate-800/30
            disabled:bg-slate-950/30
            disabled:text-slate-700
            disabled:opacity-30
            disabled:hover:scale-100
          "
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>

      </div>
    </div>
  )
}