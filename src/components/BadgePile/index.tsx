'use client'

import Matter from 'matter-js'
import { useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { ResetIcon } from '@/assets/icons/ResetIcon'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

import { createRectangle } from './utilities'

const FLOOR_THICKNESS = 200
const WALL_THICKNESS = 200
const INVIEW_START = 0.5
const OUTVIEW_PADDING = '50px'
const RESET_HOLD_MS = 200

export type BadgePileProps = {
  items: string[]
  className?: string
  ariaLabel?: string
}

export function BadgePile({ items, className, ariaLabel }: BadgePileProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)

  const isArrived = useInView(containerRef, { amount: INVIEW_START })
  const isNearby = useInView(containerRef, { margin: OUTVIEW_PADDING })
  const [isDropped, setIsDropped] = useState(false)

  useEffect(() => {
    if (isArrived) setIsDropped(true)
    else if (!isNearby) setIsDropped(false)
  }, [isArrived, isNearby])

  useEffect(() => {
    if (!isDropped) return

    const container = containerRef.current
    const group = groupRef.current
    if (!container || !group) return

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

    const containerBounds = container.getBoundingClientRect()
    const badgeElements = Array.from(group.children) as HTMLElement[]

    const badges = badgeElements.map((badgeElement) => {
      const badgeBounds = badgeElement.getBoundingClientRect()

      const badgeRect = {
        x: badgeBounds.left - containerBounds.left + badgeBounds.width / 2,
        y: badgeBounds.top - containerBounds.top + badgeBounds.height / 2,
        width: badgeBounds.width,
        height: badgeBounds.height,
      }

      const badge = createRectangle(badgeRect)

      return { badgeElement, badgeRect, badge }
    })

    Matter.Composite.add(
      engine.world,
      badges.map(({ badge }) => badge),
    )

    function syncBadges() {
      for (const { badgeElement, badgeRect, badge } of badges) {
        const offsetX = badge.position.x - badgeRect.x
        const offsetY = badge.position.y - badgeRect.y
        badgeElement.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${badge.angle}rad)`
      }
    }

    Matter.Events.on(engine, 'afterUpdate', syncBadges)

    const runner = Matter.Runner.create()
    Matter.Runner.run(runner, engine)

    return () => {
      Matter.Runner.stop(runner)
      Matter.Events.off(engine, 'afterUpdate', syncBadges)
      Matter.Engine.clear(engine)

      // Reset
      for (const { badgeElement } of badges) badgeElement.style.transform = ''
    }
  }, [isDropped])

  return (
    <div ref={containerRef} aria-label={ariaLabel} className={cn('relative h-100 py-8', className)}>
      <div ref={groupRef} className="mx-auto max-w-300 flex flex-wrap justify-center gap-8">
        {items.map((item, i) => (
          <Badge key={`${item}-${i}`} variant="focus">
            {item}
          </Badge>
        ))}
      </div>

      <Button
        size="icon"
        aria-label="Reset"
        className="absolute top-7 right-8 z-10 cursor-pointer"
        onClick={() => {
          setIsDropped(false)
          setTimeout(() => setIsDropped(true), RESET_HOLD_MS)
        }}
      >
        <ResetIcon className="size-5" />
      </Button>
    </div>
  )
}
