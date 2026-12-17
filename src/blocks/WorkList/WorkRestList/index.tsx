import React from 'react'
import type { Work } from '@/payload-types'
import { HoverList, HoverListRow, HoverListRowInner } from '@/components/HoverList'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'

export type WorkRestListProps = {
  items: Work[]
  className?: string
}

export function WorkRestList({ items, className }: WorkRestListProps) {
  return (
    <HoverList aria-label="Additional Work" className={className}>
      {items.map((item) => {
        const { title, industry: industryRaw, slug } = item

        const industry = cmsObjectNotNull(industryRaw) ? industryRaw.title : ''
        const ariaLabel = industry ? `${title}, ${industry}` : title

        return (
          <HoverListRow
            key={item.id}
            href={`/work/${slug}`}
            aria-label={ariaLabel}
            className="border-t-1 border-foreground last-of-type:border-b-1"
            inactive={<HoverListRowInner title={title} subtitle={industry} variant="light" />}
            active={<HoverListRowInner title={title} subtitle={industry} variant="dark" />}
          />
        )
      })}
    </HoverList>
  )
}
