import { channel } from '@/features/site-shell/lib/links'
import { GamepadIcon } from '@/shared/components/GamepadIcon'

export function ChannelHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-14 pb-4 sm:px-6 sm:pt-20"
    >
      <div className="flex flex-col gap-6">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium tracking-wide text-brand-strong">
          <GamepadIcon className="size-3.5" />
          Clip · First Impression · Gameplay Live
        </p>

        <div className="flex flex-col gap-4">
          <h1
            id="hero-heading"
            className="text-balance break-words text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl"
          >
            Katalog game
            <br className="hidden sm:block" />{' '}
            <span translate="no" className="text-brand-strong">
              {channel.name}
            </span>
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
            Momen ngakak, first impression game terbaru, dan gameplay live yang pernah
            mampir di channel. Semua game di sini punya tautan unduhan resmi, jadi kamu
            bisa langsung coba sendiri.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-strong hover:text-white"
            href={channel.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GamepadIcon className="size-4" />
            Kunjungi YouTube
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-raised px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-brand-strong"
            href={channel.youtubeLive}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tonton Live
          </a>
        </div>

        <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
          <div className="flex items-center gap-2">
            <dt className="sr-only">YouTube</dt>
            <dd>
              <a
                className="hover:text-brand-strong"
                href={channel.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                youtube.com/{channel.handle}
              </a>
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">TikTok</dt>
            <dd>
              <a
                className="hover:text-brand-strong"
                href={channel.tiktok}
                target="_blank"
                rel="noopener noreferrer"
              >
                tiktok.com/{channel.handle}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
