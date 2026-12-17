import Link from 'next/link'
import React from 'react'

import type { Work } from '@/payload-types'

import { cn } from '@/utilities/ui'

export type WorkRestProps = {
  items: Work[]
  className?: string
}

export function WorkRest({ items, className }: WorkRestProps) {
  return (
    <div aria-label="Additional Work" className={cn('flex flex-col', className)}>
      {items.map((item, key) => {
        const { title, industry, slug } = item

        return (
          // This will eventually be its own component, reuseable, and able to be used by WorkRest or elsewhere.
          //   <WorkRestRow key={item.id} item={item} />

          <Link
            key={`work-rest-${key}`}
            href={`/work/${slug}`}
            className="border-t-1 border-foreground py-4 px-4 last-of-type:border-b-1"
          >
            <h3 className="type-h3 font-medium">{title}</h3>
          </Link>
        )
      })}
    </div>
  )
}

// function WorkRestRow({ item }: { item: Work }) {
//   const { title, slug, industry } = item

//   return (
//   )
// }
