import { useEffect, useRef } from 'react'
import { GameCatalogPage } from '@/features/game-catalog/pages/GameCatalogPage'
import { GameDetailPage } from '@/features/game-catalog/pages/GameDetailPage'
import { useHashRoute } from '@/features/router/lib/hash-route'
import { ChannelHero } from '@/features/site-shell/components/ChannelHero'
import { SiteFooter } from '@/features/site-shell/components/SiteFooter'
import { SiteHeader } from '@/features/site-shell/components/SiteHeader'

const DETAIL_PREFIX = '/game/'

function skipToMain() {
  const main = document.getElementById('main')
  if (!main) return
  main.focus()
  main.scrollIntoView({ block: 'start' })
}

function App() {
  const { path } = useHashRoute()
  const slug = path.startsWith(DETAIL_PREFIX)
    ? decodeURIComponent(path.slice(DETAIL_PREFIX.length))
    : null
  const isFirstRender = useRef(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (slug === null) {
      document.title = 'HasKelip — Katalog Game'
    }
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    document.getElementById('main')?.focus()
  }, [path, slug])

  return (
    <div className="flex min-h-dvh flex-col">
      <button
        type="button"
        onClick={skipToMain}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-on-brand"
      >
        Lewati ke konten utama
      </button>
      <SiteHeader />
      {slug ? (
        <GameDetailPage slug={slug} />
      ) : (
        <>
          <ChannelHero />
          <GameCatalogPage />
        </>
      )}
      <SiteFooter />
    </div>
  )
}

export default App
