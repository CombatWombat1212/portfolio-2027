'use client'

import Matter from 'matter-js'
import { useEffect } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utilities/ui'

export type BadgePileProps = {
  items: string[]
  ariaLabel?: string
  className?: string
}

export function BadgePile({ items, ariaLabel, className }: BadgePileProps) {
  useEffect(() => {
    const engine = Matter.Engine.create()

    return () => {
      Matter.Engine.clear(engine)
    }
  }, [])

  return (
    <div
      aria-label={ariaLabel}
      className={cn('h-90 content-start flex flex-wrap gap-4 py-8', className)}
    >
      {items.map((item, i) => (
        <Badge key={`${item}-${i}`} variant="focus">
          {item}
        </Badge>
      ))}
    </div>
  )
}
