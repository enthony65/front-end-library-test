import { Form, Input, Modal, message } from 'antd'
import { useEffect } from 'react'
import { getErrorMessage, isAntdFormValidateError } from '../../helpers/form-errors'
import { createAuthor } from '../../services/authors.service'

export interface AuthorCreateModalProps {
  open: boolean
  onCancel: () => void
  onSuccess: () => void | Promise<void>
}

export function AuthorCreateModal({ open, onCancel, onSuccess }: AuthorCreateModalProps) {
  const [form] = Form.useForm()

  useEffect(() => {
    if (open) {
      form.resetFields()
    }
  }, [open, form])

  const handleOk = async () => {
    try {
      const values = (await form.validateFields()) as { name: string; email?: string }
      await createAuthor({
        name: values.name,
        email: values.email,
      })
      await onSuccess()
      onCancel()
    } catch (e: unknown) {
      if (isAntdFormValidateError(e)) {
        return
      }
      message.error(getErrorMessage(e, 'Não foi possível salvar o autor.'))
      throw e
    }
  }

  return (
    <Modal
      title="Novo autor"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Salvar"
      cancelText="Cancelar"
      okButtonProps={{ 'data-cy': 'author-save-button' }}
      cancelButtonProps={{ 'data-cy': 'author-cancel-button' }}
      destroyOnHidden
      forceRender
    >
      <Form form={form} layout="vertical" style={{ marginTop: 8 }}>
        <Form.Item name="name" label="Nome" rules={[{ required: true, message: 'Informe o nome.' }]}>
          <Input data-cy="author-name-input" placeholder="Nome completo" autoComplete="name" />
        </Form.Item>
        <Form.Item
          name="email"
          label="E-mail"
          normalize={(v) => (v == null || String(v).trim() === '' ? undefined : v)}
          rules={[{ type: 'email', message: 'E-mail inválido.' }]}
        >
          <Input data-cy="author-email-input" placeholder="Opcional" autoComplete="email" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
