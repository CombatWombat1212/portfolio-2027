import React from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utilities/ui'

export type BadgePileProps = {
  items: string[]
  ariaLabel?: string
  className?: string
}

export function BadgePile({ items, ariaLabel, className }: BadgePileProps) {
  return (
    <div
      aria-label={ariaLabel}
      className={cn('flex flex-wrap gap-4 py-8', className)}
    >
      {items.map((item, i) => (
        <Badge key={`${item}-${i}`} variant="focus">
          {item}
        </Badge>
      ))}
    </div>
  )
}
