import { GameCard } from '@/features/game-catalog/components/GameCard'
import type { Game } from '@/features/game-catalog/lib/games'

export function GameGrid({ games }: { games: Game[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <li key={game.slug} className="flex">
          <div className="flex w-full">
            <GameCard game={game} />
          </div>
        </li>
      ))}
    </ul>
  )
}
