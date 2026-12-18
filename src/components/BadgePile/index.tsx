'use client'

import Matter from 'matter-js'
import { useEffect, useRef, useState } from 'react'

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
  const [debugShapes, setDebugShapes] = useState<DebugShape[]>([])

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

    // TEMP
    setDebugShapes([
      { name: 'floor', rect: floorRect, className: 'bg-red-500/10' },
      { name: 'left-wall', rect: leftWallRect, className: 'bg-blue-500/10' },
      { name: 'right-wall', rect: rightWallRect, className: 'bg-blue-500/10' },
    ])

    return () => {
      Matter.Engine.clear(engine)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      className={cn('relative h-90 content-start flex flex-wrap gap-4 py-8', className)}
    >
      {items.map((item, i) => (
        <Badge key={`${item}-${i}`} variant="focus">
          {item}
        </Badge>
      ))}

      {debugShapes.map(({ name, rect, className }) => (
        <div
          key={name}
          aria-hidden
          className={cn('pointer-events-none absolute', className)}
          style={{
            left: rect.x - rect.width / 2,
            top: rect.y - rect.height / 2,
            width: rect.width,
            height: rect.height,
          }}
        />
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

type DebugShape = {
  name: string
  rect: Rect
  className: string
}

// Matter.Bodies.rectangle with its arguments labelled
function createRectangle({ x, y, width, height, options }: Rect) {
  return Matter.Bodies.rectangle(x, y, width, height, options)
}
