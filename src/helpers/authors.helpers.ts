import type { Author } from '../types/author.types'

export function formatAuthorEmailCell(author: Author | null | undefined): string {
  if (!author?.email) {
    return '—'
  }
  return author.email
}
