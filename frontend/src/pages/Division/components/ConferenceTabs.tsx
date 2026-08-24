type ConferenceTabsProps = {
  activeConference: string
  onConferenceChange: (conference: string) => void
}

export default function ConferenceTabs({
  activeConference,
  onConferenceChange,
}: ConferenceTabsProps) {
  return (
    <div className="flex justify-center border-b">
      <button
        type="button"
        onClick={() => onConferenceChange("AFC")}
        className={`
          px-8 py-3 text-sm font-semibold transition-colors
          ${
            activeConference === "AFC"
              ? "border-b-2 border-black text-black"
              : "text-gray-500 hover:text-black"
          }
        `}
      >
        AFC
      </button>

      <button
        type="button"
        onClick={() => onConferenceChange("NFC")}
        className={`
          px-8 py-3 text-sm font-semibold transition-colors
          ${
            activeConference === "NFC"
              ? "border-b-2 border-black text-black"
              : "text-gray-500 hover:text-black"
          }
        `}
      >
        NFC
      </button>
    </div>
  )
}