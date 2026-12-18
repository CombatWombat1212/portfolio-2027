'use client'

import Matter from 'matter-js'
import { useEffect, useRef } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utilities/ui'

const FLOOR_THICKNESS = 200
const WALL_THICKNESS = 200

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

    const containerWidth = container.clientWidth
    const containerHeight = container.clientHeight

    // Shapes that will be used to define the domain.
    const floorRect = {
      x: containerWidth / 2,
      y: containerHeight + FLOOR_THICKNESS / 2,
      width: containerWidth,
      height: FLOOR_THICKNESS,
      options: { isStatic: true },
    }

    const leftWallRect = {
      x: -WALL_THICKNESS / 2,
      y: containerHeight / 2,
      width: WALL_THICKNESS,
      height: containerHeight,
      options: { isStatic: true },
    }

    const rightWallRect = {
      x: containerWidth + WALL_THICKNESS / 2,
      y: containerHeight / 2,
      width: WALL_THICKNESS,
      height: containerHeight,
      options: { isStatic: true },
    }

    const floor = createRectangle(floorRect)
    const leftWall = createRectangle(leftWallRect)
    const rightWall = createRectangle(rightWallRect)

    Matter.Composite.add(engine.world, [floor, leftWall, rightWall])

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

type Rect = {
  x: number
  y: number
  width: number
  height: number
  options?: Matter.IChamferableBodyDefinition
}

// Matter.Bodies.rectangle with its arguments labelled
function createRectangle({ x, y, width, height, options }: Rect) {
  return Matter.Bodies.rectangle(x, y, width, height, options)
}
