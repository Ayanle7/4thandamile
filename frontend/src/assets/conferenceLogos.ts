const conferenceLogos = import.meta.glob(
  "@/assets/conferenceLogos/*.png",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>

const logoMap: Record<string, string> = Object.entries(
  conferenceLogos
).reduce(
  (acc, [path, url]) => {
    const fileName = path.split("/").pop()?.split(".")[0]

    if (fileName) {
      acc[fileName] = url
    }

    return acc
  },
  {} as Record<string, string>
)

export const getConferenceLogo = (conferenceName: string) => {
  return logoMap[conferenceName] || ""
}