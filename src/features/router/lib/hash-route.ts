import { useEffect, useState } from 'react'

function currentPath(): string {
  const hash = window.location.hash.replace(/^#/, '')
  return hash === '' ? '/' : hash
}

export function useHashRoute(): string {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onHashChange = () => setPath(currentPath())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return path
}

export function gamePath(slug: string): string {
  return `#/game/${slug}`
}

export function homePath(): string {
  return '#/'
}
