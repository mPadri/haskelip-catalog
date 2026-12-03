import { useMemo } from 'react'
import { FilterChip } from '@/features/game-catalog/components/FilterChip'
import { GameCard } from '@/features/game-catalog/components/GameCard'
import { games, genres, platforms } from '@/features/game-catalog/lib/games'
import { setHashParams, useHashRoute } from '@/features/router/lib/hash-route'
import { EmptyState } from '@/shared/components/EmptyState'

export function GameCatalogPage() {
  const { params } = useHashRoute()
  const genre = params.get('genre')
  const platform = params.get('platform')

  const visibleGames = useMemo(
    () =>
      games.filter(
        (game) =>
          (genre === null || game.genre === genre) &&
          (platform === null || game.platforms.includes(platform)),
      ),
    [genre, platform],
  )

  const isFiltered = genre !== null || platform !== null

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-4 pb-8 outline-none sm:px-6"
    >
      <section aria-labelledby="catalog-heading" className="mt-12 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2
              id="catalog-heading"
              className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Daftar Game
            </h2>
            <p className="text-sm text-ink-muted">
              Pilih genre atau platform buat mempersempit daftar.
            </p>
          </div>
          <p aria-live="polite" className="text-sm font-medium text-ink-muted">
            {visibleGames.length} game
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-card border border-line bg-surface-hollow p-4 sm:p-5">
          <div
            role="group"
            aria-labelledby="genre-filter-label"
            className="flex flex-wrap items-center gap-2"
          >
            <span
              id="genre-filter-label"
              className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              Genre
            </span>
            <FilterChip
              label="Semua"
              isActive={genre === null}
              onSelect={() => setHashParams({ genre: null })}
            />
            {genres.map((item) => (
              <FilterChip
                key={item}
                label={item}
                isActive={genre === item}
                onSelect={() => setHashParams({ genre: item })}
              />
            ))}
          </div>

          <div
            role="group"
            aria-labelledby="platform-filter-label"
            className="flex flex-wrap items-center gap-2"
          >
            <span
              id="platform-filter-label"
              className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              Platform
            </span>
            <FilterChip
              label="Semua"
              isActive={platform === null}
              onSelect={() => setHashParams({ platform: null })}
            />
            {platforms.map((item) => (
              <FilterChip
                key={item}
                label={item}
                isActive={platform === item}
                onSelect={() => setHashParams({ platform: item })}
              />
            ))}
          </div>
        </div>

        {visibleGames.length === 0 ? (
          <EmptyState message="Belum ada game yang cocok dengan filter ini. Coba pilih kombinasi lain." />
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleGames.map((game) => (
              <li key={game.slug} className="flex">
                <div className="flex w-full">
                  <GameCard game={game} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {isFiltered ? (
          <p className="text-sm text-ink-muted">
            Filter aktif: {genre ?? 'semua genre'} · {platform ?? 'semua platform'}
          </p>
        ) : null}
      </section>
    </main>
  )
}
