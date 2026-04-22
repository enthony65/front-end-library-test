import type { Book, BookCreateInput } from '../types/book.types'
import type { DeleteResult } from '../types/delete-result.types'
import { generateId } from '../helpers/id.helpers'
import { readBooks, writeBooks } from './storage'

export async function listBooks(): Promise<Book[]> {
  const list = await readBooks()
  return [...list].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
}

export async function getBookById(id: string): Promise<Book | null> {
  const list = await readBooks()
  return list.find((b) => b.id === id) ?? null
}

export async function createBook(input: BookCreateInput): Promise<Book | null> {
  const name = String(input.name ?? '').trim()
  if (!name) {
    throw new Error('Título é obrigatório.')
  }
  const author_id = String(input.author_id ?? '').trim()
  if (!author_id) {
    throw new Error('Autor é obrigatório.')
  }

  const pagesRaw = input.pages
  const pages =
    pagesRaw == null || String(pagesRaw).trim() === ''
      ? undefined
      : Number.isFinite(Number(pagesRaw))
        ? Number(pagesRaw)
        : undefined

  const coverRaw = input.coverDataUrl
  const coverDataUrl =
    coverRaw == null || String(coverRaw).trim() === '' ? undefined : String(coverRaw)

  const id = generateId()
  const books = await readBooks()
  const row: Book = {
    id,
    name,
    author_id,
    ...(pages != null ? { pages } : {}),
    ...(coverDataUrl ? { coverDataUrl } : {}),
  }
  books.push(row)
  await writeBooks(books)
  return getBookById(id)
}

export async function deleteBook(id: string): Promise<DeleteResult> {
  const books = await readBooks()
  const next = books.filter((b) => b.id !== id)
  if (next.length === books.length) {
    return { ok: false, message: 'Livro não encontrado.' }
  }
  await writeBooks(next)
  return { ok: true }
}
