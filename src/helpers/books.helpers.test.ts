import { describe, expect, it } from 'vitest'
import { bookCoverAlt, findAuthorName, formatPagesCell } from './books.helpers'

describe('books.helpers', () => {
  it('resolve nome do autor pelo id', () => {
    const authors = [
      { id: 'a1', name: 'Machado de Assis' },
      { id: 'a2', name: 'Clarice Lispector' },
    ]

    expect(findAuthorName(authors, 'a2')).toBe('Clarice Lispector')
    expect(findAuthorName(authors, 'x')).toBe('Autor desconhecido')
    expect(findAuthorName(authors, undefined)).toBe('—')
  })

  it('formata páginas e texto alternativo da capa', () => {
    expect(formatPagesCell(350)).toBe('350')
    expect(formatPagesCell(undefined)).toBe('—')

    expect(bookCoverAlt({ id: 'b1', name: 'Dom Casmurro', author_id: 'a1' })).toBe('Capa do livro: Dom Casmurro')
    expect(bookCoverAlt({ id: 'b2', name: '   ', author_id: 'a1' })).toBe('Capa do livro')
  })
})
