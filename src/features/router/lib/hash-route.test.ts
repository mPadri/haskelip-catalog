// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest'
import {
  gamePath,
  gamesPath,
  hashHref,
  homePath,
  replaceHashParams,
  setHashParams,
} from './hash-route'

describe('path helpers', () => {
  it('builds encoded game paths', () => {
    expect(gamePath('celeste')).toBe('#/game/celeste')
    expect(gamePath('doki doki')).toBe('#/game/doki%20doki')
    expect(gamePath('a/b')).toBe('#/game/a%2Fb')
  })

  it('exposes the games list and home paths', () => {
    expect(gamesPath()).toBe('#/games')
    expect(homePath()).toBe('#/')
  })
})

describe('hashHref', () => {
  it('sets values while keeping existing params', () => {
    const current = new URLSearchParams('genre=Platformer')
    expect(hashHref('/games', current, { page: '2' })).toBe(
      '#/games?genre=Platformer&page=2',
    )
  })

  it('deletes params for null and empty values', () => {
    const current = new URLSearchParams('genre=Platformer&page=2')
    expect(hashHref('/games', current, { page: null })).toBe(
      '#/games?genre=Platformer',
    )
    expect(hashHref('/games', current, { genre: '' })).toBe('#/games?page=2')
  })

  it('returns a clean path when there are no params', () => {
    expect(hashHref('/games', new URLSearchParams(), {})).toBe('#/games')
  })

  it('does not mutate the provided params', () => {
    const current = new URLSearchParams('genre=Platformer')
    hashHref('/games', current, { page: '2' })
    expect(current.toString()).toBe('genre=Platformer')
  })
})

describe('setHashParams', () => {
  beforeEach(() => {
    window.location.hash = '#/games'
  })

  it('writes merged params to the hash', () => {
    setHashParams({ genre: 'Platformer', page: '2' })
    expect(window.location.hash).toBe('#/games?genre=Platformer&page=2')
  })

  it('removes a param when given null', () => {
    window.location.hash = '#/games?genre=Platformer&page=2'
    setHashParams({ page: null })
    expect(window.location.hash).toBe('#/games?genre=Platformer')
  })
})

describe('replaceHashParams', () => {
  beforeEach(() => {
    window.location.hash = '#/games'
  })

  it('writes merged params without adding a history entry', () => {
    const historyLength = window.history.length
    replaceHashParams({ q: 'gta', page: null })
    expect(window.location.hash).toBe('#/games?q=gta')
    expect(window.history.length).toBe(historyLength)
  })

  it('removes a param when given null and keeps the rest', () => {
    window.location.hash = '#/games?q=gta&page=2'
    replaceHashParams({ page: null })
    expect(window.location.hash).toBe('#/games?q=gta')
  })
})
