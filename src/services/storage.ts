import localforage from 'localforage'
import type { Author } from '../types/author.types'
import type { Book } from '../types/book.types'

const store = localforage.createInstance({
  name: 'contato-seguro',
  storeName: 'data',
})

const KEYS = {
  authors: 'authors:v1',
  books: 'books:v1',
} as const

export async function readAuthors(): Promise<Author[]> {
  const data = await store.getItem<unknown>(KEYS.authors)
  return Array.isArray(data) ? (data as Author[]) : []
}

export async function writeAuthors(authors: Author[]): Promise<void> {
  await store.setItem(KEYS.authors, authors)
}

export async function readBooks(): Promise<Book[]> {
  const data = await store.getItem<unknown>(KEYS.books)
  return Array.isArray(data) ? (data as Book[]) : []
}

export async function writeBooks(books: Book[]): Promise<void> {
  await store.setItem(KEYS.books, books)
}
