import { GameCatalogPage } from '@/features/game-catalog/pages/GameCatalogPage'
import { ChannelHero } from '@/features/site-shell/components/ChannelHero'
import { SiteFooter } from '@/features/site-shell/components/SiteFooter'
import { SiteHeader } from '@/features/site-shell/components/SiteHeader'

function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-on-brand"
      >
        Lewati ke konten utama
      </a>
      <SiteHeader />
      <ChannelHero />
      <GameCatalogPage />
      <SiteFooter />
    </div>
  )
}

export default App
