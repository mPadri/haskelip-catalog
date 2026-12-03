import { useEffect, useState } from 'react'

export type HashRoute = {
  path: string
  params: URLSearchParams
}

function parseHash(): HashRoute {
  const hash = window.location.hash.replace(/^#/, '')
  const raw = hash === '' ? '/' : hash
  const [path, query = ''] = raw.split('?')
  return {
    path: path === '' ? '/' : path,
    params: new URLSearchParams(query),
  }
}

export function useHashRoute(): HashRoute {
  const [route, setRoute] = useState<HashRoute>(parseHash)

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

export function setHashParams(updates: Record<string, string | null>): void {
  const { path, params } = parseHash()
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === '') {
      params.delete(key)
    } else {
      params.set(key, value)
    }
  }
  const query = params.toString()
  window.location.hash = `${path}${query ? `?${query}` : ''}`
}

export function gamePath(slug: string): string {
  return `#/game/${encodeURIComponent(slug)}`
}

export function homePath(): string {
  return '#/'
}
