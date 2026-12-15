'use client'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

// Row label for arrays whose rows are a single `link()` field — shows the link's label.
export const LinkRowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<{ link?: { label?: string | null } }>()

  return <div>{data?.data?.link?.label || 'Link'}</div>
}
