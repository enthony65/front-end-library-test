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
    __setAuthors: (next: Author[]) => {
      authors = next
    },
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
import { createAuthor, deleteAuthor, listAuthors } from './authors.service'

type StorageTestHooks = {
  __setAuthors: (next: Author[]) => void
  __setBooks: (next: Book[]) => void
  __reset: () => void
}
const hooks = storage as unknown as StorageTestHooks

describe('authors.service', () => {
  beforeEach(() => {
    hooks.__reset()
  })

  describe('createAuthor', () => {
    it('cria autor com id gerado e persistido', async () => {
      const created = await createAuthor({ name: '  Machado  ', email: '  machado@x.com ' })

      expect(created).not.toBeNull()
      expect(created?.name).toBe('Machado')
      expect(created?.email).toBe('machado@x.com')
      expect(created?.id).toBeTypeOf('string')
      const saved = await listAuthors()
      expect(saved).toHaveLength(1)
    })

    it('lança erro quando nome é vazio', async () => {
      await expect(createAuthor({ name: '   ' })).rejects.toThrow('Nome é obrigatório.')
    })
  })

  describe('deleteAuthor', () => {
    it('remove autor quando não há livros vinculados', async () => {
      hooks.__setAuthors([
        { id: 'a1', name: 'Ana' },
        { id: 'a2', name: 'Bruno' },
      ])

      const result = await deleteAuthor('a1')

      expect(result).toEqual({ ok: true })
      const remaining = await listAuthors()
      expect(remaining.map((a) => a.id)).toEqual(['a2'])
    })

    it('não remove quando existem livros vinculados ao autor (regra do desafio)', async () => {
      hooks.__setAuthors([{ id: 'a1', name: 'Ana' }])
      hooks.__setBooks([{ id: 'b1', name: 'Livro', author_id: 'a1' }])

      const result = await deleteAuthor('a1')

      expect(result).toEqual({
        ok: false,
        message: 'Não é possível excluir: existem livros vinculados a este autor.',
      })
      const remaining = await listAuthors()
      expect(remaining).toHaveLength(1)
    })
  })
})
