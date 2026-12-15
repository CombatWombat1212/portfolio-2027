'use client'
import type { VibeCarouselBlock } from '@/payload-types'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const BlockLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<VibeCarouselBlock>()

  const label = data?.data?.sectionTitle || 'Vibe Carousel'

  return <div>{label}</div>
}
