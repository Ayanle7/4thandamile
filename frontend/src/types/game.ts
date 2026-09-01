export interface Game {
  id: number
  season: number
  week: number
  home_team: number | null
  away_team: number | null
  stadium: string
  home_score: number | null
  away_score: number | null
  kickoff: string | null
  status: "scheduled" | "final"
  game_type:
    | "regular_season"
    | "wildcard_weekend"
    | "divisional_round"
    | "conference_championship"
    | "super_bowl"
}