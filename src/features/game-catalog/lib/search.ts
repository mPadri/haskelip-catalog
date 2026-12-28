export function matchesTitle(title: string, query: string): boolean {
  const needle = query.trim().toLocaleLowerCase('id')
  if (needle === '') return true
  return title.toLocaleLowerCase('id').includes(needle)
}
