import { useEffect, useMemo } from 'react'
import { GameCard } from '@/features/game-catalog/components/GameCard'
import { games, getGameBySlug } from '@/features/game-catalog/lib/games'
import { homePath } from '@/features/router/lib/hash-route'

export function GameDetailPage({ slug }: { slug: string }) {
  const game = getGameBySlug(slug)

  useEffect(() => {
    document.title = game
      ? `${game.title} — Katalog Game HasKelip`
      : 'Game tidak ditemukan — Katalog Game HasKelip'
  }, [game])

  const related = useMemo(() => {
    if (!game) return []
    return games
      .filter((item) => item.slug !== game.slug && item.genre === game.genre)
      .slice(0, 3)
  }, [game])

  if (!game) {
    return (
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl px-4 py-20 outline-none sm:px-6"
      >
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-strong">
          404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">
          Game tidak ditemukan
        </h1>
        <p className="mt-3 text-ink-muted">
          Game dengan alamat <code className="rounded bg-surface-muted px-1.5 py-0.5">/game/{slug}</code>{' '}
          belum ada di katalog.
        </p>
        <a
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-strong hover:text-white"
          href={homePath()}
        >
          Kembali ke katalog
        </a>
      </main>
    )
  }

  const facts = [
    { label: 'Developer', value: game.developer },
    { label: 'Rilis', value: String(game.releaseYear) },
    { label: 'Genre', value: game.genre },
    { label: 'Platform', value: game.platforms.join(', ') },
  ]

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-4 pb-12 outline-none sm:px-6"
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
            {game.title}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {game.featured ? (
                <span className="rounded-md bg-brand/10 px-2 py-1 font-semibold uppercase tracking-wide text-brand-strong">
                  Unggulan
                </span>
              ) : null}
              <span className="rounded-md bg-surface-muted px-2 py-1 text-ink-muted">
                {game.genre}
              </span>
            </div>
            <h1 className="text-balance break-words text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              {game.title}
            </h1>
            <p className="text-ink-muted">
              {game.developer} · {game.releaseYear} · {game.platforms.join(', ')}
            </p>
          </header>

          <section aria-labelledby="about-heading" className="flex flex-col gap-3">
            <h2 id="about-heading" className="text-xl font-bold tracking-tight text-ink">
              Tentang game ini
            </h2>
            <p className="text-pretty leading-relaxed text-ink-muted">
              {game.longDescription ?? game.description}
            </p>
          </section>

          {game.highlights?.length ? (
            <section aria-labelledby="highlights-heading" className="flex flex-col gap-3">
              <h2
                id="highlights-heading"
                className="text-xl font-bold tracking-tight text-ink"
              >
                Yang bikin menarik
              </h2>
              <ul className="flex flex-col gap-2">
                {game.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-ink-muted">
                    <svg
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-brand-strong"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {game.channelVideos?.length ? (
            <section aria-labelledby="videos-heading" className="flex flex-col gap-3">
              <h2 id="videos-heading" className="text-xl font-bold tracking-tight text-ink">
                Dari channel
              </h2>
              <ul className="flex flex-col gap-2">
                {game.channelVideos.map((video) => (
                  <li key={video.url}>
                    <a
                      className="inline-flex items-center gap-2 text-brand-strong underline-offset-4 hover:underline"
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {video.title}
                      <span className="sr-only">(membuka tab baru)</span>
                      <svg
                        aria-hidden="true"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-line bg-surface-raised p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">
              Ringkasan
            </h2>
            <dl className="mt-3 flex flex-col gap-3 text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5">
                  <dt className="text-ink-muted">{fact.label}</dt>
                  <dd className="font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-col gap-2">
              {game.downloads.map((download) => (
                <a
                  key={download.url}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-center text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-strong hover:text-white"
                  href={download.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${download.label} — membuka tab baru`}
                >
                  {download.label}
                  <svg
                    aria-hidden="true"
                    className="size-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6M10 14 21 3" />
                  </svg>
                </a>
              ))}
            </div>
            {/* <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Tautan mengarah ke toko resmi penerbit.
            </p> */}
          </div>

          <a
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-brand-strong"
            href={homePath()}
          >
            <svg
              aria-hidden="true"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Kembali ke katalog
          </a>
        </aside>
      </div>

      {related.length ? (
        <section aria-labelledby="related-heading" className="mt-16 flex flex-col gap-5">
          <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-ink">
            Game lain dengan genre sama
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <div className="flex w-full">
                  <GameCard game={item} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  )
}
