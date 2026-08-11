// types/game.ts
import { Team } from "./team"

export interface Game {
  id: number
  season: number
  week: number
  home_team: Team
  away_team: Team
  home_score: number | null
  away_score: number | null
  status: "scheduled" | "final"
  kickoff: string
  game_type: string
}

