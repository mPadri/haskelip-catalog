import { describe, expect, it } from 'vitest'
import {
  games,
  gamesByPostedAt,
  genres,
  getGameBySlug,
  platforms,
} from './games'

const modules = import.meta.glob('../../../../content/games/*.json', { eager: true })

function fileNameSlug(path: string): string {
  return path.split('/').pop()!.replace(/\.json$/, '')
}

function postedTime(game: { postedAt?: string }): number | null {
  if (!game.postedAt) return null
  const time = Date.parse(game.postedAt)
  return Number.isNaN(time) ? null : time
}

describe('games', () => {
  it('derives every slug from its JSON file name', () => {
    expect(games.map((game) => game.slug).sort()).toEqual(
      Object.keys(modules).map(fileNameSlug).sort(),
    )
  })

  it('has unique slugs', () => {
    const slugs = games.map((game) => game.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('is sorted by title using Indonesian collation', () => {
    const titles = games.map((game) => game.title)
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, 'id')))
  })

  it('exposes sorted unique genres and platforms', () => {
    expect(genres).toEqual(
      [...new Set(games.map((game) => game.genre))].sort((a, b) =>
        a.localeCompare(b, 'id'),
      ),
    )
    expect(platforms).toEqual(
      [...new Set(games.flatMap((game) => game.platforms))].sort((a, b) =>
        a.localeCompare(b, 'id'),
      ),
    )
  })

  it('finds a game by its slug', () => {
    const first = games[0]
    expect(getGameBySlug(first.slug)).toBe(first)
    expect(getGameBySlug('__slug_tidak_ada__')).toBeUndefined()
  })
})

describe('gamesByPostedAt', () => {
  it('contains exactly the same games as `games`', () => {
    expect(gamesByPostedAt.map((game) => game.slug).sort()).toEqual(
      games.map((game) => game.slug).sort(),
    )
  })

  it('orders dated games newest-first and leaves undated games last', () => {
    const times = gamesByPostedAt.map(postedTime)

    const firstUndated = times.indexOf(null)
    if (firstUndated !== -1) {
      expect(times.slice(firstUndated).every((time) => time === null)).toBe(true)
    }

    const dated = times.filter((time): time is number => time !== null)
    expect(dated).toEqual([...dated].sort((a, b) => b - a))
  })
})
