export type NameSortDirection = 'asc' | 'desc'

export function sortByNameLocale<T extends { name: string }>(items: T[], direction: NameSortDirection): T[] {
  const mult = direction === 'desc' ? -1 : 1
  return [...items].sort((a, b) => mult * a.name.localeCompare(b.name, 'pt-BR'))
}
