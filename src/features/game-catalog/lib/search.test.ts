import { describe, expect, it } from 'vitest'
import { matchesTitle } from './search'

describe('matchesTitle', () => {
  it('matches everything for empty or whitespace queries', () => {
    expect(matchesTitle('GTA San Andreas', '')).toBe(true)
    expect(matchesTitle('GTA San Andreas', '   ')).toBe(true)
  })

  it('matches case-insensitively', () => {
    expect(matchesTitle('GTA San Andreas', 'gta')).toBe(true)
    expect(matchesTitle('GTA San Andreas', 'ANDREAS')).toBe(true)
  })

  it('matches substrings anywhere in the title', () => {
    expect(matchesTitle('Naruto Ultimate Ninja Storm 3', 'ninja')).toBe(true)
    expect(matchesTitle('Naruto Ultimate Ninja Storm 3', 'storm')).toBe(true)
  })

  it('ignores surrounding whitespace in the query', () => {
    expect(matchesTitle('FIFA 17', '  fifa  ')).toBe(true)
  })

  it('rejects non-matching queries', () => {
    expect(matchesTitle('FIFA 17', 'pes')).toBe(false)
  })
})
