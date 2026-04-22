import type { Author } from '../types/author.types'
import type { Book } from '../types/book.types'

export function findAuthorName(authors: Author[], authorId: string | undefined): string {
  if (authorId == null || authorId === '') {
    return '—'
  }
  const found = authors.find((a) => a.id === authorId)
  return found ? found.name : 'Autor desconhecido'
}

export function formatPagesCell(pages: number | undefined): string {
  if (pages == null) {
    return '—'
  }
  return String(pages)
}

export function bookCoverAlt(book: Book): string {
  const t = book?.name?.trim()
  return t ? `Capa do livro: ${t}` : 'Capa do livro'
}
