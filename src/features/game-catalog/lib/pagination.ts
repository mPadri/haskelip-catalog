export const PAGE_SIZE = 9

export function totalPages(count: number): number {
  return Math.max(1, Math.ceil(count / PAGE_SIZE))
}

export function clampPage(page: number | null, pages: number): number {
  if (page === null || !Number.isFinite(page)) return 1
  return Math.min(Math.max(1, Math.trunc(page)), pages)
}

export function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * PAGE_SIZE
  return items.slice(start, start + PAGE_SIZE)
}
