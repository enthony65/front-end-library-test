import { Form, Input, InputNumber, Modal, Select, message } from 'antd'
import { useEffect } from 'react'
import { getErrorMessage, isAntdFormValidateError } from '../../helpers/form-errors'
import { createBook } from '../../services/books.service'
import type { Author } from '../../types/author.types'
import { BookCoverUploadField } from './BookCoverUploadField'

export interface BookCreateModalProps {
  open: boolean
  authors: Author[]
  onCancel: () => void
  onSuccess: () => void | Promise<void>
}

interface BookFormValues {
  name: string
  author_id: string
  pages?: number
  coverDataUrl?: string
}

export function BookCreateModal({ open, authors, onCancel, onSuccess }: BookCreateModalProps) {
  const [form] = Form.useForm()

  useEffect(() => {
    if (open) {
      form.resetFields()
    }
  }, [open, form])

  const handleOk = async () => {
    try {
      const values = (await form.validateFields()) as BookFormValues
      await createBook({
        name: values.name,
        author_id: values.author_id,
        pages: values.pages,
        coverDataUrl: values.coverDataUrl,
      })
      await onSuccess()
      onCancel()
    } catch (e: unknown) {
      if (isAntdFormValidateError(e)) {
        return
      }
      message.error(getErrorMessage(e, 'Não foi possível salvar o livro.'))
      throw e
    }
  }

  return (
    <Modal
      title="Novo livro"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Salvar"
      cancelText="Cancelar"
      okButtonProps={{ 'data-cy': 'book-save-button' }}
      cancelButtonProps={{ 'data-cy': 'book-cancel-button' }}
      width={560}
      destroyOnHidden
      forceRender
    >
      <Form form={form} layout="vertical" style={{ marginTop: 8 }}>
        <Form.Item name="name" label="Título" rules={[{ required: true, message: 'Informe o título.' }]}>
          <Input data-cy="book-title-input" placeholder="Nome do livro" />
        </Form.Item>
        <Form.Item
          name="author_id"
          label="Autor"
          rules={[{ required: true, message: 'Selecione um autor.' }]}
        >
          <Select
            data-cy="book-author-select"
            placeholder={authors.length === 0 ? 'Cadastre um autor primeiro' : 'Selecione'}
            options={authors.map((a) => ({ value: a.id, label: a.name }))}
            disabled={authors.length === 0}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="pages" label="Páginas (opcional)">
          <InputNumber min={1} step={1} style={{ width: '100%' }} placeholder="Opcional" />
        </Form.Item>
        <Form.Item
          name="coverDataUrl"
          label="Capa (opcional)"
          extra="JPEG, PNG ou WebP; até cerca de 1,5 MB."
          valuePropName="value"
        >
          <BookCoverUploadField />
        </Form.Item>
      </Form>
    </Modal>
  )
}
