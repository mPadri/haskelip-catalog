import { useMemo } from 'react'
import { FilterChip } from '@/features/game-catalog/components/FilterChip'
import { GameGrid } from '@/features/game-catalog/components/GameGrid'
import { Pagination } from '@/features/game-catalog/components/Pagination'
import { games, genres, platforms } from '@/features/game-catalog/lib/games'
import { clampPage, paginate, totalPages } from '@/features/game-catalog/lib/pagination'
import { matchesTitle } from '@/features/game-catalog/lib/search'
import {
  hashHref,
  homePath,
  replaceHashParams,
  setHashParams,
  useHashRoute,
} from '@/features/router/lib/hash-route'
import { EmptyState } from '@/shared/components/EmptyState'

export function GameListPage() {
  const { params } = useHashRoute()
  const genre = params.get('genre')
  const platform = params.get('platform')
  const query = params.get('q') ?? ''
  const pageParam = params.get('page')

  const visibleGames = useMemo(
    () =>
      games.filter(
        (game) =>
          (genre === null || game.genre === genre) &&
          (platform === null || game.platforms.includes(platform)) &&
          matchesTitle(game.title, query),
      ),
    [genre, platform, query],
  )

  const pages = totalPages(visibleGames.length)
  const page = clampPage(pageParam === null ? null : Number(pageParam), pages)
  const pageGames = paginate(visibleGames, page)

  const hrefFor = (target: number) =>
    hashHref('/games', params, { page: target === 1 ? null : String(target) })

  function handleSearchChange(value: string) {
    replaceHashParams({ q: value, page: null })
  }

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-4 pb-8 outline-none sm:px-6"
    >
      <nav aria-label="Breadcrumb" className="pt-10">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
          <li>
            <a className="hover:text-brand-strong" href={homePath()}>
              Katalog
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            Semua Game
          </li>
        </ol>
      </nav>

      <section aria-labelledby="games-heading" className="mt-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h1
              id="games-heading"
              className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Semua Game
            </h1>
            <p className="text-sm text-ink-muted">
              Cari judul, atau pilih genre atau platform buat mempersempit daftar.
            </p>
          </div>
          <p aria-live="polite" className="text-sm font-medium text-ink-muted">
            {visibleGames.length} game
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-card border border-line bg-surface-hollow p-4 sm:p-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="game-search"
              className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              Cari
            </label>
            <div className="relative w-full sm:max-w-sm">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="game-search"
                type="search"
                value={query}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Cari judul game"
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-lg border border-line bg-surface-raised py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand"
              />
            </div>
          </div>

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
              onSelect={() => setHashParams({ genre: null, page: null })}
            />
            {genres.map((item) => (
              <FilterChip
                key={item}
                label={item}
                isActive={genre === item}
                onSelect={() => setHashParams({ genre: item, page: null })}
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
              onSelect={() => setHashParams({ platform: null, page: null })}
            />
            {platforms.map((item) => (
              <FilterChip
                key={item}
                label={item}
                isActive={platform === item}
                onSelect={() => setHashParams({ platform: item, page: null })}
              />
            ))}
          </div>
        </div>

        {visibleGames.length === 0 ? (
          <EmptyState
            message={
              query.trim() !== ''
                ? `Tidak ada game dengan judul yang cocok dengan "${query.trim()}".`
                : 'Belum ada game yang cocok dengan filter ini. Coba pilih kombinasi lain.'
            }
          />
        ) : (
          <>
            <GameGrid games={pageGames} />
            {pages > 1 ? <Pagination page={page} pages={pages} hrefFor={hrefFor} /> : null}
          </>
        )}
      </section>
    </main>
  )
}
