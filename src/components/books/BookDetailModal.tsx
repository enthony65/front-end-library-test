import { Descriptions, Image, Modal } from 'antd'
import { bookCoverAlt, findAuthorName } from '../../helpers/books.helpers'
import type { Author } from '../../types/author.types'
import type { Book } from '../../types/book.types'

export interface BookDetailModalProps {
  open: boolean
  book: Book | null
  authors: Author[]
  onCancel: () => void
}

export function BookDetailModal({ open, book, authors, onCancel }: BookDetailModalProps) {
  return (
    <Modal title="Detalhe do livro" open={open} onCancel={onCancel} footer={null} destroyOnHidden>
      {book ? (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="Título">{book.name}</Descriptions.Item>
          <Descriptions.Item label="Autor">{findAuthorName(authors, book.author_id)}</Descriptions.Item>
          <Descriptions.Item label="Páginas">{book.pages != null ? book.pages : '—'}</Descriptions.Item>
          <Descriptions.Item label="Capa">
            {book.coverDataUrl ? (
              <Image
                src={book.coverDataUrl}
                alt={bookCoverAlt(book)}
                style={{ maxWidth: 220, maxHeight: 320, objectFit: 'contain' }}
              />
            ) : (
              '—'
            )}
          </Descriptions.Item>
          <Descriptions.Item label="ID">{book.id}</Descriptions.Item>
        </Descriptions>
      ) : null}
    </Modal>
  )
}
