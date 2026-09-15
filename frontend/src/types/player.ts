import { Team } from "./team"
import { RosterStatus } from "./roster"

export interface Player {
  id: number
  position: string
  first_name: string
  last_name: string
  nfl_player_id: string | null
  jersey_number: number | null
  team: Team | null
  headshot_url: string | null
  height: number | null
  birth_date: string | null
  college: string | null
  is_active: boolean
  roster_status: RosterStatus
  local_headshot: string | null;
}