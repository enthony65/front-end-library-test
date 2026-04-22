import { Button, Space } from 'antd'

export interface ActionsCellProps<T> {
  record: T
  onView: (record: T) => void
  onDelete: (record: T) => void
  viewLabel?: string
  deleteLabel?: string
  viewDataCy?: string
  deleteDataCy?: string
}

/**
 * Ações reutilizável para tabelas (Ver / Excluir).
 * Padroniza acionamentos e visual entre `AuthorsTable` e `BooksTable`.
 */
export function ActionsCell<T>({
  record,
  onView,
  onDelete,
  viewLabel = 'Ver',
  deleteLabel = 'Excluir',
  viewDataCy = 'actions-view',
  deleteDataCy = 'actions-delete',
}: ActionsCellProps<T>) {
  return (
    <Space size="middle" wrap>
      <Button data-cy={viewDataCy} type="primary" onClick={() => onView(record)}>
        {viewLabel}
      </Button>
      <Button data-cy={deleteDataCy} type="primary" danger onClick={() => onDelete(record)}>
        {deleteLabel}
      </Button>
    </Space>
  )
}
