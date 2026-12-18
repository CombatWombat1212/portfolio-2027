import React from 'react'
import type { Work } from '@/payload-types'
import { HoverList } from '@/components/HoverList'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'

export type WorkRestListProps = {
  items: Work[]
  className?: string
}

export function WorkRestList({ items, className }: WorkRestListProps) {
  const hoverListItems = items.map(({ id, title, industry, slug, thumbnail }) => {
    const href = `/work/${slug}`
    const subtitle = cmsObjectNotNull(industry) ? industry.title : null

    return {
      id,
      href,
      title,
      subtitle,
      image: thumbnail,
    }
  })

  return <HoverList aria-label="Additional Work" items={hoverListItems} className={className} />
}
