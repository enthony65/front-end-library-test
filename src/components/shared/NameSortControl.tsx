import { Segmented, Typography } from 'antd'
import type { NameSortDirection } from '../../helpers/list-sort.helpers'

const { Text } = Typography

export interface NameSortControlProps {
  label: string
  ariaLabel: string
  value: NameSortDirection
  onChange: (direction: NameSortDirection) => void
}

export function NameSortControl({ label, ariaLabel, value, onChange }: NameSortControlProps) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Text type="secondary">{label}</Text>
      <Segmented<NameSortDirection>
        aria-label={ariaLabel}
        value={value}
        onChange={(v) => onChange(v)}
        options={[
          { label: 'A–Z', value: 'asc' },
          { label: 'Z–A', value: 'desc' },
        ]}
      />
    </div>
  )
}
