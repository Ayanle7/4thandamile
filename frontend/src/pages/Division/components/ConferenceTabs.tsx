import { getConferenceLogo } from "@/assets/conferenceLogos"

type ConferenceTabsProps = {
  activeConference: string
  onConferenceChange: (conference: string) => void
}

const conferences = [
  {
    name: "AFC",
    logo: getConferenceLogo("AFC"),
  },
  {
    name: "NFC",
    logo: getConferenceLogo("NFC"),
  },
]

export default function ConferenceTabs({
  activeConference,
  onConferenceChange,
}: ConferenceTabsProps) {
  return (
    <div className="flex items-center justify-center gap-6 border-b border-slate-800/80 bg-slate-950/60 p-6">
      {conferences.map((conference) => {
        const isActive = activeConference === conference.name

        return (
          <button
            key={conference.name}
            type="button"
            onClick={() => onConferenceChange(conference.name)}
            aria-label={`Select ${conference.name}`}
            className={`
              group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-transparent px-8 py-4 transition-all duration-300
              ${
                isActive
                  ? "bg-slate-900"
                  : "bg-slate-900/40 opacity-50 hover:bg-slate-900/80 hover:opacity-100"
              }
            `}
          >
            <img
              src={conference.logo}
              alt={conference.name}
              className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20"
            />

            <span
              className={`mt-2 text-xs font-black tracking-widest ${
                isActive ? "text-white" : "text-slate-400"
              }`}
            >
              {conference.name}
            </span>

            {isActive && (
              <div className="absolute -bottom-px left-1/2 h-0.5 w-12 -translate-x-1/2 rounded-full bg-slate-400" />
            )}
          </button>
        )
      })}
    </div>
  )
}