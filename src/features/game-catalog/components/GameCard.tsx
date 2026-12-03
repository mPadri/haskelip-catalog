import type { Game } from '@/features/game-catalog/lib/games'

export function GameCard({ game }: { game: Game }) {
  return (
    <article className="group flex min-w-0 flex-col gap-4 rounded-card border border-line bg-surface-raised p-5 shadow-sm transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg motion-reduce:transform-none">
      <header className="flex min-w-0 flex-col gap-1.5">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug tracking-tight text-ink">
          {game.title}
        </h3>
        <p className="truncate text-sm text-ink-muted">
          {game.developer} · {game.releaseYear}
        </p>
      </header>

      <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">
        {game.description}
      </p>

      <ul className="flex flex-wrap gap-2 text-xs text-ink-muted">
        {game.featured ? (
          <li className="rounded-md bg-brand/10 px-2 py-1 font-semibold uppercase tracking-wide text-brand-strong">
            Unggulan
          </li>
        ) : null}
        <li className="rounded-md bg-surface-muted px-2 py-1 text-ink-muted">
          {game.genre}
        </li>
        <li className="rounded-md bg-surface-muted px-2 py-1 text-ink-muted">
          {game.price}
        </li>
        <li className="max-w-full truncate rounded-md bg-surface-muted px-2 py-1 text-ink-muted">
          {game.platforms.join(', ')}
        </li>
      </ul>

      <a
        className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-strong hover:text-white"
        href={game.downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Unduh ${game.title} (membuka tab baru)`}
      >
        Unduh
        <svg
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <path d="M15 3h6v6M10 14 21 3" />
        </svg>
      </a>
    </article>
  )
}
