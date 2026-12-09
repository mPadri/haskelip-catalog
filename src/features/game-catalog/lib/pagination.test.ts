import { describe, expect, it } from 'vitest'
import { PAGE_SIZE, clampPage, paginate, totalPages } from './pagination'

describe('PAGE_SIZE', () => {
  it('is 9', () => {
    expect(PAGE_SIZE).toBe(9)
  })
})

describe('totalPages', () => {
  it('always returns at least one page', () => {
    expect(totalPages(0)).toBe(1)
  })

  it('rounds partial pages up', () => {
    expect(totalPages(1)).toBe(1)
    expect(totalPages(PAGE_SIZE)).toBe(1)
    expect(totalPages(PAGE_SIZE + 1)).toBe(2)
    expect(totalPages(PAGE_SIZE * 2)).toBe(2)
    expect(totalPages(PAGE_SIZE * 2 + 1)).toBe(3)
  })
})

describe('clampPage', () => {
  it('falls back to page 1 for null, NaN, and Infinity', () => {
    expect(clampPage(null, 3)).toBe(1)
    expect(clampPage(Number.NaN, 3)).toBe(1)
    expect(clampPage(Number.POSITIVE_INFINITY, 3)).toBe(1)
  })

  it('clamps below 1 and above the last page', () => {
    expect(clampPage(0, 3)).toBe(1)
    expect(clampPage(-5, 3)).toBe(1)
    expect(clampPage(4, 3)).toBe(3)
    expect(clampPage(99, 3)).toBe(3)
  })

  it('truncates fractional pages', () => {
    expect(clampPage(2.9, 3)).toBe(2)
  })
})

describe('paginate', () => {
  const items = Array.from({ length: PAGE_SIZE * 2 + 3 }, (_, index) => index + 1)

  it('returns the slice for the requested page', () => {
    expect(paginate(items, 1)).toEqual(items.slice(0, PAGE_SIZE))
    expect(paginate(items, 2)).toEqual(items.slice(PAGE_SIZE, PAGE_SIZE * 2))
    expect(paginate(items, 3)).toEqual(items.slice(PAGE_SIZE * 2))
  })

  it('returns an empty array past the last page', () => {
    expect(paginate(items, 4)).toEqual([])
  })

  it('does not mutate the input array', () => {
    const copy = [...items]
    paginate(items, 2)
    expect(items).toEqual(copy)
  })
})
