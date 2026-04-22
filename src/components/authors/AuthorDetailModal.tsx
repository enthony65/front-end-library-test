import { Descriptions, Modal } from 'antd'
import type { Author } from '../../types/author.types'

export interface AuthorDetailModalProps {
  open: boolean
  author: Author | null
  onCancel: () => void
}

export function AuthorDetailModal({ open, author, onCancel }: AuthorDetailModalProps) {
  return (
    <Modal title="Detalhe do autor" open={open} onCancel={onCancel} footer={null} destroyOnHidden>
      {author ? (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="Nome">{author.name}</Descriptions.Item>
          <Descriptions.Item label="E-mail">{author.email ?? '—'}</Descriptions.Item>
          <Descriptions.Item label="ID">{author.id}</Descriptions.Item>
        </Descriptions>
      ) : null}
    </Modal>
  )
}
