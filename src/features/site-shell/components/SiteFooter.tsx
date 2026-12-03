import { channel } from '@/features/site-shell/lib/links'
import { GamepadIcon } from '@/shared/components/GamepadIcon'
import {
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from '@/shared/components/SocialIcons'

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <GamepadIcon className="mt-0.5 size-8 shrink-0 text-brand-strong" />
            <div className="flex flex-col gap-1">
              <p translate="no" className="text-base font-extrabold tracking-tight text-ink">
                {channel.name}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                Clip momen, first impression game terbaru, dan gameplay live — sekadar
                hiburan bareng.
              </p>
            </div>
          </div>

          <ul className="flex items-center gap-2">
            <li>
              <a
                className="grid size-10 place-items-center rounded-xl border border-line bg-surface-raised text-ink-muted transition-colors duration-150 hover:border-brand hover:text-brand-strong"
                href={channel.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`YouTube ${channel.name}`}
              >
                <YouTubeIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                className="grid size-10 place-items-center rounded-xl border border-line bg-surface-raised text-ink-muted transition-colors duration-150 hover:border-brand hover:text-brand-strong"
                href={channel.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${channel.name}`}
              >
                <InstagramIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                className="grid size-10 place-items-center rounded-xl border border-line bg-surface-raised text-ink-muted transition-colors duration-150 hover:border-brand hover:text-brand-strong"
                href={channel.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${channel.name}`}
              >
                <TikTokIcon className="size-5" />
              </a>
            </li>
          </ul>
        </div>

        <p className="border-t border-line pt-6 text-xs leading-relaxed text-ink-muted">
          Semua tautan unduhan mengarah ke toko resmi masing-masing penerbit. Situs ini
          tidak menghosting berkas game apa pun.
        </p>
      </div>
    </footer>
  )
}
