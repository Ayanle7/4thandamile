export interface GameStats {
  id: number
  game: number
  team: number

  pass_completions: number
  pass_attempts: number
  passing_yards: number
  passing_touchdowns: number
  interceptions_thrown: number
  times_sacked: number
  sack_yards_lost: number

  rush_attempts: number
  rushing_yards: number
  rushing_touchdowns: number
  fumbles_lost: number

  sacks: number
  interceptions: number
  forced_fumbles: number
  fumbles_recovered: number
  defensive_touchdowns: number

  field_goals_made: number
  field_goals_attempted: number
  extra_points_made: number
  extra_points_attempted: number

  punts: number
  punt_yards: number

  first_downs: number
  third_down_attempts: number
  third_down_conversions: number
  fourth_down_attempts: number
  fourth_down_conversions: number

  time_of_possession: string

  red_zone_attempts: number
  red_zone_conversions: number

  penalties: number
  penalty_yards: number
}