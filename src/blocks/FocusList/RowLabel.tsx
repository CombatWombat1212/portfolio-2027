'use client'
import { FocusListBlock } from '@/payload-types'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<NonNullable<FocusListBlock['items']>[number]>()

  return <div>{data?.data?.item || 'Item'}</div>
}
