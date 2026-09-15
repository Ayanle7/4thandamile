const playerHeadshots = import.meta.glob(
  "/src/assets/player_headshots/*.webp",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>

const headshotMap: Record<string, string> = Object.entries(
  playerHeadshots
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

export const getPlayerHeadshot = (
  nflPlayerId: string | null
) => {
  if (!nflPlayerId) {
    return ""
  }

  return headshotMap[nflPlayerId] || ""
}