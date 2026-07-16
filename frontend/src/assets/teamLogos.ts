const teamLogos = import.meta.glob("/src/assets/logos/*.{png,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const logoMap: Record<string, string> = Object.entries(teamLogos).reduce(
  (acc, [path, url]) => {
    const fileName = path.split("/").pop()?.split(".")[0];
    if (fileName) acc[fileName] = url;
    return acc;
  },
  {} as Record<string, string>
);

export const getTeamLogo = (teamName: string) => {
  return logoMap[teamName] || "";
};