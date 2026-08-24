export type DivisionTeam = {
  id: number
  name: string
  abbreviation: string
}

export type Division = {
  id: number
  conference: string
  region: string
  teams: DivisionTeam[]
}