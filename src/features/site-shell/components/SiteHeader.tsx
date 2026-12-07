import { homePath } from '@/features/router/lib/hash-route'
import { channel } from '@/features/site-shell/lib/links'
import { GamepadIcon } from '@/shared/components/GamepadIcon'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href={homePath()}
          className="flex min-w-0 items-center gap-3"
          aria-label={`${channel.name} — beranda`}
        >
          <GamepadIcon className="size-7 shrink-0 text-brand-strong" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span
              translate="no"
              className="truncate text-base font-extrabold tracking-tight text-ink"
            >
              {channel.name}
            </span>
            <span className="truncate text-xs text-ink-muted">Katalog Game</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-1 sm:gap-2">
            <li>
              <a
                className="hidden rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink sm:inline-flex"
                href={channel.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                className="hidden rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink sm:inline-flex"
                href={channel.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className="hidden rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink sm:inline-flex"
                href={channel.telegram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-3.5 py-2 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-strong hover:text-white"
                href={channel.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GamepadIcon className="size-4" />
                Channel
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
