// types/game.ts
export interface Game {
  id: number
  season: number
  week: number
  home_team: number
  away_team: number
  home_score: number
  away_score: number
  status: "scheduled" | "final"
  kickoff: string
  game_type: string
}