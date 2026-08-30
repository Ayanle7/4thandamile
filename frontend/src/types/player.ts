import { Team } from "./team"

export interface Player {
  id: number
  position: string
  first_name: string
  last_name: string
  jersey_number: number | null
  team: Team | null
  headshot_url: string | null
  height: number | null
  birth_date: string | null
  college: string | null
  is_active: boolean
}