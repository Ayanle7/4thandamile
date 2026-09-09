import { ChevronLeft, ChevronRight, Flame } from "lucide-react"

type Props = {
  week: number
  setWeek: (week: number) => void
}

export default function WeekNavigation({ week, setWeek }: Props) {
  return (
    <div className="flex w-full justify-center px-4 py-2">
      <div className="relative flex items-center gap-4 sm:gap-6 rounded-3xl border border-slate-800/90 bg-slate-900/95 p-2 sm:p-2.5 shadow-2xl backdrop-blur-2xl">
        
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
            h-12
            w-12
            sm:h-14
            sm:w-14
            shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-2xl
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
          <ChevronLeft className="h-6 w-6 stroke-[2.5] transition-transform duration-200 group-hover:-translate-x-0.5" />
        </button>

        {/* CENTERED WEEK BRANDING */}
        <div className="flex min-w-[170px] sm:min-w-[210px] flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-950/90 px-6 py-2.5 shadow-inner">
          <div className="mb-0.5 inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-950/80 px-2.5 py-0.5 text-[10px] sm:text-xs font-black uppercase tracking-widest text-sky-400 shadow-sm">
            <Flame className="h-3 w-3 text-sky-400 animate-pulse" />
            Week
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-4xl font-black tracking-tight text-white drop-shadow-md">
              {week}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-500 uppercase tracking-wider">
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
            h-12
            w-12
            sm:h-14
            sm:w-14
            shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-2xl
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
          <ChevronRight className="h-6 w-6 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>

      </div>
    </div>
  )
}