import { Game } from "@/types/game"
import GameCard from "./GameCard"
import { Link } from "react-router-dom"

type Props = {
  games: Game[]
}

export default function ScheduleList({ games }: Props) {
  return (
    <div className="divide-y divide-slate-800/80">
      {games.map((game) => (
        <Link
          key={game.id}
          to={`/games/${game.id}`}
          className="block transition hover:bg-slate-900/60"
        >
          <GameCard game={game} />
        </Link>
      ))}
    </div>
  )
}