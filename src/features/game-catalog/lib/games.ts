export type Game = {
  title: string
  slug: string
  description: string
  genre: string
  platforms: string[]
  releaseYear: number
  developer: string
  downloadUrl: string
  price: string
  featured: boolean
  longDescription?: string
  highlights?: string[]
  channelVideos?: Array<{ title: string; url: string }>
}

const modules = import.meta.glob<{ default: Game }>('../../../../content/games/*.json', {
  eager: true,
})

export const games: Game[] = Object.entries(modules)
  .map(([path, module]) => {
    const game = module.default
    if (game.slug !== fileNameWithoutExtension(path)) {
      throw new Error(
        `Slug mismatch: "${game.slug}" tidak cocok dengan nama file "${fileNameWithoutExtension(path)}"`,
      )
    }
    return game
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'id'))

export const genres: string[] = [...new Set(games.map((game) => game.genre))].sort(
  (a, b) => a.localeCompare(b, 'id'),
)

export const platforms: string[] = [
  ...new Set(games.flatMap((game) => game.platforms)),
].sort((a, b) => a.localeCompare(b, 'id'))

function fileNameWithoutExtension(path: string): string {
  return path.split('/').pop()!.replace(/\.json$/, '')
}

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug)
}
