import { Image, Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useMemo } from 'react'
import { bookCoverAlt, findAuthorName, formatPagesCell } from '../../helpers/books.helpers'
import type { Author } from '../../types/author.types'
import type { Book } from '../../types/book.types'
import { ActionsCell } from '../shared/ActionsCell'

export interface BooksTableProps {
  dataSource: Book[]
  authors: Author[]
  loading: boolean
  onView: (record: Book) => void
  onDelete: (record: Book) => void
}

export function BooksTable({ dataSource, authors, loading, onView, onDelete }: BooksTableProps) {
  const columns: ColumnsType<Book> = useMemo(
    () => [
      {
        title: 'Capa',
        key: 'cover',
        width: 72,
        align: 'center',
        render: (_, row) =>
          row.coverDataUrl ? (
            <Image
              src={row.coverDataUrl}
              alt={bookCoverAlt(row)}
              width={48}
              height={64}
              style={{ objectFit: 'cover', borderRadius: 4 }}
            />
          ) : (
            '—'
          ),
      },
      { title: 'Título', dataIndex: 'name', key: 'name', ellipsis: true },
      {
        title: 'Autor',
        key: 'author',
        width: 220,
        ellipsis: true,
        render: (_, row) => findAuthorName(authors, row.author_id),
      },
      {
        title: 'Páginas',
        dataIndex: 'pages',
        key: 'pages',
        width: 100,
        render: (v: number | undefined) => formatPagesCell(v),
      },
      {
        title: 'Ações',
        key: 'actions',
        width: 260,
        render: (_, record) => (
          <ActionsCell
            record={record}
            onView={onView}
            onDelete={onDelete}
            viewDataCy="book-view-button"
            deleteDataCy="book-delete-button"
          />
        ),
      },
    ],
    [authors, onView, onDelete],
  )

  return (
    <Table<Book>
      data-cy="books-table"
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={dataSource}
      scroll={{ x: 'max-content' }}
      locale={{ emptyText: 'Nenhum livro cadastrado.' }}
    />
  )
}
