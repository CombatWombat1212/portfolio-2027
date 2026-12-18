'use client'

import Matter from 'matter-js'
import { useEffect, useRef } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utilities/ui'

import { createRectangle } from './utilities'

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

    // Domain shapes (Not a sim domain, but a negative space with walls and floor.)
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

    const badgeElement = container.children[0] as HTMLElement
    const badgeBounds = badgeElement.getBoundingClientRect()
    const containerBounds = container.getBoundingClientRect()

    const badgeRect = {
      x: badgeBounds.left - containerBounds.left + badgeBounds.width / 2,
      y: badgeBounds.top - containerBounds.top + badgeBounds.height / 2,
      width: badgeBounds.width,
      height: badgeBounds.height,
    }

    const badge = createRectangle(badgeRect)

    Matter.Composite.add(engine.world, badge)

    function syncBadge() {
      const offsetX = badge.position.x - badgeRect.x
      const offsetY = badge.position.y - badgeRect.y
      badgeElement.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${badge.angle}rad)`
    }

    Matter.Events.on(engine, 'afterUpdate', syncBadge)

    const runner = Matter.Runner.create()
    Matter.Runner.run(runner, engine)

    return () => {
      Matter.Runner.stop(runner)
      Matter.Events.off(engine, 'afterUpdate', syncBadge)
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
