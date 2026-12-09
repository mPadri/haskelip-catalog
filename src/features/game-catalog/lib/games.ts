type GameData = {
  title: string
  description: string
  genre: string
  platforms: string[]
  releaseYear: number
  developer: string
  downloads: Array<{ label: string; url: string }>
  featured: boolean
  longDescription?: string
  highlights?: string[]
  channelVideos?: Array<{ title: string; url: string }>
}

export type Game = GameData & { slug: string }

const modules = import.meta.glob<{ default: GameData }>('../../../../content/games/*.json', {
  eager: true,
})

export const games: Game[] = Object.entries(modules)
  .map(([path, module]) => ({
    ...module.default,
    slug: fileNameWithoutExtension(path),
  }))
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
