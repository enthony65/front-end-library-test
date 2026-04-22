import type { Author } from '../types/author.types'
import type { Book } from '../types/book.types'

export function countAuthorsWithoutBooks(authors: Author[], books: Book[]): number {
  return authors.filter((a) => !books.some((b) => b.author_id === a.id)).length
}
