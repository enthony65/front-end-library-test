import { Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useMemo } from 'react'
import { formatAuthorEmailCell } from '../../helpers/authors.helpers'
import type { Author } from '../../types/author.types'
import { ActionsCell } from '../shared/ActionsCell'

export interface AuthorsTableProps {
  dataSource: Author[]
  loading: boolean
  onView: (record: Author) => void
  onDelete: (record: Author) => void
}

export function AuthorsTable({ dataSource, loading, onView, onDelete }: AuthorsTableProps) {
  const columns: ColumnsType<Author> = useMemo(
    () => [
      { title: 'Nome', dataIndex: 'name', key: 'name', ellipsis: true },
      {
        title: 'E-mail',
        key: 'email',
        width: 260,
        render: (_, row) => formatAuthorEmailCell(row),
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
            viewDataCy="author-view-button"
            deleteDataCy="author-delete-button"
          />
        ),
      },
    ],
    [onView, onDelete],
  )

  return (
    <Table<Author>
      data-cy="authors-table"
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={dataSource}
      scroll={{ x: 'max-content' }}
      locale={{ emptyText: 'Nenhum autor cadastrado.' }}
    />
  )
}
