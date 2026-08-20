import { Game } from "@/types/game"
import GameCard from "./GameCard"

type Props = {
  games: Game[]
}

export default function ScheduleList({ games }: Props) {
  return (
    <div>
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
        />
      ))}
    </div>
  )
}