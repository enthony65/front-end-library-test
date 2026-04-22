import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Author } from '../types/author.types'
import type { Book } from '../types/book.types'

vi.mock('./storage', () => {
  let authors: Author[] = []
  let books: Book[] = []

  return {
    readAuthors: vi.fn(async () => authors),
    writeAuthors: vi.fn(async (next: Author[]) => {
      authors = next
    }),
    readBooks: vi.fn(async () => books),
    writeBooks: vi.fn(async (next: Book[]) => {
      books = next
    }),
    __setBooks: (next: Book[]) => {
      books = next
    },
    __reset: () => {
      authors = []
      books = []
    },
  }
})

import * as storage from './storage'
import { createBook, deleteBook, listBooks } from './books.service'

type StorageTestHooks = {
  __setBooks: (next: Book[]) => void
  __reset: () => void
}
const hooks = storage as unknown as StorageTestHooks

describe('books.service', () => {
  beforeEach(() => {
    hooks.__reset()
  })

  describe('createBook', () => {
    it('cria livro com campos obrigatórios e opcionais', async () => {
      const created = await createBook({
        name: '  Dom Casmurro  ',
        author_id: '  a1  ',
        pages: 350,
        coverDataUrl: 'data:image/png;base64,AAAA',
      })

      expect(created).not.toBeNull()
      expect(created?.name).toBe('Dom Casmurro')
      expect(created?.author_id).toBe('a1')
      expect(created?.pages).toBe(350)
      expect(created?.coverDataUrl).toBe('data:image/png;base64,AAAA')
      expect(created?.id).toBeTypeOf('string')
    })

    it('lança erro quando o título está vazio', async () => {
      await expect(createBook({ name: '   ', author_id: 'a1' })).rejects.toThrow('Título é obrigatório.')
    })

    it('lança erro quando o autor está vazio', async () => {
      await expect(createBook({ name: 'Livro', author_id: '   ' })).rejects.toThrow('Autor é obrigatório.')
    })
  })

  describe('deleteBook', () => {
    it('remove livro existente', async () => {
      hooks.__setBooks([
        { id: 'b1', name: 'A', author_id: 'a1' },
        { id: 'b2', name: 'B', author_id: 'a1' },
      ])

      const result = await deleteBook('b1')

      expect(result).toEqual({ ok: true })
      const remaining = await listBooks()
      expect(remaining.map((b) => b.id)).toEqual(['b2'])
    })
  })
})
