import { Button, Modal, message } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { BookCreateModal } from '../components/books/BookCreateModal'
import { BookDetailModal } from '../components/books/BookDetailModal'
import { BooksTable } from '../components/books/BooksTable'
import { NameSortControl } from '../components/shared/NameSortControl'
import { PageHeader } from '../components/shared/PageHeader'
import type { NameSortDirection } from '../helpers/list-sort.helpers'
import { sortByNameLocale } from '../helpers/list-sort.helpers'
import { listAuthors } from '../services/authors.service'
import { deleteBook, listBooks } from '../services/books.service'
import type { Author } from '../types/author.types'
import type { Book } from '../types/book.types'

const MSG_LOAD_BOOKS = 'Não foi possível carregar os dados.'

export function BooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [authors, setAuthors] = useState<Author[]>([])
  const [loading, setLoading] = useState(true)
  const [createOpen, setCreateOpen] = useState(false)
  const [detailBook, setDetailBook] = useState<Book | null>(null)
  const [nameSort, setNameSort] = useState<NameSortDirection>('asc')

  const booksForTable = useMemo(() => sortByNameLocale(books, nameSort), [books, nameSort])

  const syncBooksPageFromStorage = useCallback(async () => {
    const [bookList, authorList] = await Promise.all([listBooks(), listAuthors()])
    setBooks(bookList)
    setAuthors(authorList)
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    try {
      await syncBooksPageFromStorage()
    } catch {
      message.error(MSG_LOAD_BOOKS)
    } finally {
      setLoading(false)
    }
  }, [syncBooksPageFromStorage])

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        await syncBooksPageFromStorage()
      } catch {
        if (!cancelled) {
          message.error(MSG_LOAD_BOOKS)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [syncBooksPageFromStorage])

  const handleDelete = useCallback(
    (record: Book) => {
      Modal.confirm({
        title: 'Excluir livro?',
        content: `Confirma a exclusão de “${record.name}”? Esta ação não pode ser desfeita.`,
        okText: 'Excluir',
        okType: 'danger',
        cancelText: 'Cancelar',
        async onOk() {
          const r = await deleteBook(record.id)
          if (!r.ok) {
            message.error(r.message)
            return Promise.reject(new Error(r.message))
          }
          message.success('Livro excluído.')
          await load()
        },
      })
    },
    [load],
  )

  const handleView = useCallback((record: Book) => {
    setDetailBook(record)
  }, [])

  return (
    <>
      <section aria-labelledby="books-page-heading">
        <div style={{ marginBottom: 16 }}>
          <PageHeader
            id="books-page-heading"
            title="Livros"
            actions={
              <Button data-cy="books-new-button" type="primary" onClick={() => setCreateOpen(true)}>
                Novo livro
              </Button>
            }
          />
          <NameSortControl
            label="Ordenar por título"
            ariaLabel="Ordenar lista de livros por título"
            value={nameSort}
            onChange={setNameSort}
          />
        </div>
        <BooksTable
          dataSource={booksForTable}
          authors={authors}
          loading={loading}
          onView={handleView}
          onDelete={handleDelete}
        />
      </section>
      <BookCreateModal
        open={createOpen}
        authors={authors}
        onCancel={() => setCreateOpen(false)}
        onSuccess={async () => {
          message.success('Livro cadastrado.')
          await load()
        }}
      />
      <BookDetailModal
        open={detailBook != null}
        book={detailBook}
        authors={authors}
        onCancel={() => setDetailBook(null)}
      />
    </>
  )
}
