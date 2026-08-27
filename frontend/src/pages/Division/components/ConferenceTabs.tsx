type ConferenceTabsProps = {
  activeConference: string
  onConferenceChange: (conference: string) => void
}

const conferences = [
  {
    name: "AFC",
    logo: "/src/assets/logos/AFC.png",
  },
  {
    name: "NFC",
    logo: "/src/assets/logos/NFC.png",
  },
]

export default function ConferenceTabs({
  activeConference,
  onConferenceChange,
}: ConferenceTabsProps) {
  return (
    <div className="flex items-center justify-center gap-12">
      {conferences.map((conference) => (
        <button
          key={conference.name}
          type="button"
          onClick={() => onConferenceChange(conference.name)}
          aria-label={`Select ${conference.name}`}
          className={`
            group
            cursor-pointer
            border-none
            bg-transparent
            p-2
            outline-none
            transition-all
            duration-300
            ease-out
            hover:-translate-y-2
            hover:scale-110
            hover:drop-shadow-[0_12px_10px_rgba(0,0,0,0.25)]
            focus-visible:ring-2
            focus-visible:ring-gray-400
            focus-visible:ring-offset-4
            ${
              activeConference === conference.name
                ? "scale-105"
                : "opacity-80"
            }
          `}
        >
          <img
            src={conference.logo}
            alt={conference.name}
            className="
              h-24
              w-24
              object-contain
              transition-transform
              duration-300
              group-hover:rotate-1
            "
          />
        </button>
      ))}
    </div>
  )
}