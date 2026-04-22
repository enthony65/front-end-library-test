import { Typography } from 'antd'
import type { ReactNode } from 'react'

const { Title } = Typography

export interface PageHeaderProps {
  id: string
  title: string
  actions?: ReactNode
}

export function PageHeader({ id, title, actions }: PageHeaderProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 12,
      }}
    >
      <Title id={id} level={1} style={{ margin: 0, fontSize: 22, lineHeight: 1.35 }}>
        {title}
      </Title>
      {actions}
    </div>
  )
}
