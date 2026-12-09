import { GameGrid } from '@/features/game-catalog/components/GameGrid'
import { gamesByPostedAt } from '@/features/game-catalog/lib/games'
import { gamesPath } from '@/features/router/lib/hash-route'
import { EmptyState } from '@/shared/components/EmptyState'

const LATEST_COUNT = 6

export function LatestGamesSection() {
  const latest = gamesByPostedAt.slice(0, LATEST_COUNT)

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-4 pb-8 outline-none sm:px-6"
    >
      <section aria-labelledby="latest-heading" className="mt-12 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2
            id="latest-heading"
            className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            Game terbaru
          </h2>
          <p className="text-sm text-ink-muted">Enam entri terbaru di katalog.</p>
        </div>

        {latest.length === 0 ? (
          <EmptyState message="Belum ada game di katalog." />
        ) : (
          <GameGrid games={latest} />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="text-ink-muted">
            Menampilkan {latest.length} dari {gamesByPostedAt.length} game
          </p>
          <a
            className="inline-flex items-center gap-1 font-medium text-ink-muted hover:text-brand-strong"
            href={gamesPath()}
          >
            Lihat semua game
            <svg
              aria-hidden="true"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  )
}
