import { describe, expect, it } from 'vitest'
import { countAuthorsWithoutBooks } from './dashboard.helpers'

describe('countAuthorsWithoutBooks', () => {
  it('conta autores sem livro vinculado', () => {
    const authors = [
      { id: 'a1', name: 'Autor 1' },
      { id: 'a2', name: 'Autor 2' },
      { id: 'a3', name: 'Autor 3' },
    ]
    const books = [{ id: 'b1', name: 'Livro 1', author_id: 'a1' }]

    const out = countAuthorsWithoutBooks(authors, books)

    expect(out).toBe(2)
  })
})
