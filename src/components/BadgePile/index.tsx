'use client'

import Matter from 'matter-js'
import { useEffect, useRef } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utilities/ui'

const FLOOR_THICKNESS = 200

export type BadgePileProps = {
  items: string[]
  className?: string
  ariaLabel?: string
}

export function BadgePile({ items, className, ariaLabel }: BadgePileProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const engine = Matter.Engine.create()

    // Shapes that will be used to define the domain.
    const containerWidth = container.clientWidth
    const containerHeight = container.clientHeight

    const floorRect = {
      x: containerWidth / 2,
      y: containerHeight + FLOOR_THICKNESS / 2,
      width: containerWidth,
      height: FLOOR_THICKNESS,
      options: { isStatic: true },
    }

    const { x, y, width, height, options } = floorRect
    const floor = Matter.Bodies.rectangle(x, y, width, height, options)

    Matter.Composite.add(engine.world, floor)

    return () => {
      Matter.Engine.clear(engine)
    }
  }, [])

  return (
    <div
      ref={containerRef}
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
