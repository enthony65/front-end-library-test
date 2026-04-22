import type { Author, AuthorCreateInput } from '../types/author.types'
import type { DeleteResult } from '../types/delete-result.types'
import { generateId } from '../helpers/id.helpers'
import { readAuthors, writeAuthors, readBooks } from './storage'

export async function listAuthors(): Promise<Author[]> {
  const list = await readAuthors()
  return [...list].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
}

export async function getAuthorById(id: string): Promise<Author | null> {
  const list = await readAuthors()
  return list.find((a) => a.id === id) ?? null
}

export async function createAuthor(input: AuthorCreateInput): Promise<Author | null> {
  const name = String(input.name ?? '').trim()
  if (!name) {
    throw new Error('Nome é obrigatório.')
  }
  const rawEmail = input.email != null ? String(input.email).trim() : ''
  const email = rawEmail === '' ? undefined : rawEmail

  const id = generateId()
  const authors = await readAuthors()
  const row: Author = {
    id,
    name,
    ...(email ? { email } : {}),
  }
  authors.push(row)
  await writeAuthors(authors)
  return getAuthorById(id)
}

export async function deleteAuthor(id: string): Promise<DeleteResult> {
  const books = await readBooks()
  if (books.some((b) => b.author_id === id)) {
    return {
      ok: false,
      message: 'Não é possível excluir: existem livros vinculados a este autor.',
    }
  }
  const authors = await readAuthors()
  const next = authors.filter((a) => a.id !== id)
  if (next.length === authors.length) {
    return { ok: false, message: 'Autor não encontrado.' }
  }
  await writeAuthors(next)
  return { ok: true }
}
