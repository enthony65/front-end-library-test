import { PlusOutlined } from '@ant-design/icons'
import { Upload, message } from 'antd'
import type { UploadFile } from 'antd/es/upload/interface'
import { useMemo } from 'react'

const ACCEPT = 'image/jpeg,image/png,image/webp'
const MAX_MB = 1.5
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

export interface BookCoverUploadFieldProps {
  value?: string
  onChange?: (next: string | undefined) => void
}

/**
 * Campo controlado de capa do livro (data URL, sem upload HTTP).
 */
export function BookCoverUploadField({ value, onChange }: BookCoverUploadFieldProps) {
  const fileList = useMemo<UploadFile[]>(() => {
    if (!value) {
      return []
    }
    return [
      {
        uid: '-cover',
        name: 'capa',
        status: 'done',
        url: value,
      },
    ]
  }, [value])

  return (
    <Upload
      aria-label="Enviar imagem da capa do livro"
      listType="picture-card"
      maxCount={1}
      accept={ACCEPT}
      fileList={fileList}
      beforeUpload={(file) => {
        const okType = (ALLOWED_TYPES as readonly string[]).includes(file.type)
        if (!okType) {
          message.error('Use imagem JPEG, PNG ou WebP.')
          return Upload.LIST_IGNORE
        }
        const sizeMb = file.size / (1024 * 1024)
        if (sizeMb > MAX_MB) {
          message.error(`Imagem deve ter no máximo cerca de ${MAX_MB} MB.`)
          return Upload.LIST_IGNORE
        }
        const reader = new FileReader()
        reader.onload = () => {
          const result = reader.result
          if (typeof result === 'string') {
            onChange?.(result)
          }
        }
        reader.onerror = () => {
          message.error('Não foi possível ler o arquivo.')
        }
        reader.readAsDataURL(file)
        return false
      }}
      onRemove={() => {
        onChange?.(undefined)
        return true
      }}
    >
      {fileList.length >= 1 ? null : (
        <div>
          <PlusOutlined />
          <div style={{ marginTop: 8 }}>Capa</div>
        </div>
      )}
    </Upload>
  )
}
