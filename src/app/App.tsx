import { useEffect, useRef } from 'react'
import { GameDetailPage } from '@/features/game-catalog/pages/GameDetailPage'
import { GameListPage } from '@/features/game-catalog/pages/GameListPage'
import { LatestGamesSection } from '@/features/game-catalog/pages/LatestGamesSection'
import { useHashRoute } from '@/features/router/lib/hash-route'
import { ChannelHero } from '@/features/site-shell/components/ChannelHero'
import { SiteFooter } from '@/features/site-shell/components/SiteFooter'
import { SiteHeader } from '@/features/site-shell/components/SiteHeader'

const DETAIL_PREFIX = '/game/'
const LIST_PATH = '/games'

function skipToMain() {
  const main = document.getElementById('main')
  if (!main) return
  main.focus()
  main.scrollIntoView({ block: 'start' })
}

function App() {
  const { path, params } = useHashRoute()
  const slug = path.startsWith(DETAIL_PREFIX)
    ? decodeURIComponent(path.slice(DETAIL_PREFIX.length))
    : null
  const page = params.get('page')
  const isList = path === LIST_PATH
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (slug === null) {
      document.title = isList
        ? 'Semua Game — Katalog Game HasKelip'
        : 'HasKelip — Katalog Game'
    }
    if (isFirstRender.current) {
      isFirstRender.current = false
      window.scrollTo(0, 0)
      return
    }
    const active = document.activeElement
    if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) return
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus()
  }, [path, page, slug, isList])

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
      ) : isList ? (
        <GameListPage />
      ) : (
        <>
          <ChannelHero />
          <LatestGamesSection />
        </>
      )}
      <SiteFooter />
    </div>
  )
}

export default App
