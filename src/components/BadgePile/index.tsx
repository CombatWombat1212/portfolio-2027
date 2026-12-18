'use client'

import Matter from 'matter-js'
import { useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { ResetIcon } from '@/assets/icons/ResetIcon'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { clamp } from '@/utilities/clamp'
import { cn } from '@/utilities/ui'

import { EdgeLine, type EdgeLineHandle } from './EdgeLine'
import { createRectangle } from './utilities'

// TODO: You can still retune later if you want.
const FLOOR_THICKNESS = 200
const WALL_THICKNESS = 200
const CEILING_THICKNESS = 200
const CEILING_HEIGHT = 1600
const GRAVITY = 2
const DRAG_STIFFNESS = 0.8
const DRAG_DAMPING = 0.1
const DRAG_ANGULAR_STIFFNESS = 0
const FRICTION_AIR = 0.01
const FRICTION = 0.3
const FRICTION_STATIC = 0
const SLOP = 0
const SLEEPING = true
const INVIEW_START = 0.5
const OUTVIEW_PADDING = '50px'
const RESET_HOLD_MS = 200

// Matter's Mouse keeps its DOM listeners on the object, but its types don't list them
type MouseWithListeners = Matter.Mouse & {
  mousemove: EventListener
  mousedown: EventListener
  mouseup: EventListener
  mousewheel: EventListener
}

// Matter's Constraint has angularStiffness, but its types don't list it
type ConstraintWithAngularStiffness = Matter.Constraint & { angularStiffness: number }

export type BadgePileProps = {
  items: string[]
  className?: string
  ariaLabel?: string
}

export function BadgePile({ items, className, ariaLabel }: BadgePileProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const edgeLineRef = useRef<EdgeLineHandle>(null)
  const resetButtonRef = useRef<HTMLButtonElement>(null)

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
    const edgeLine = edgeLineRef.current
    if (!container || !group || !edgeLine) return

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: GRAVITY },
      enableSleeping: SLEEPING,
    })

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
      y: (containerHeight - CEILING_HEIGHT) / 2,
      width: WALL_THICKNESS,
      height: containerHeight + CEILING_HEIGHT,
      options: { isStatic: true },
    }

    const rightWallRect = {
      x: containerWidth + WALL_THICKNESS / 2,
      y: (containerHeight - CEILING_HEIGHT) / 2,
      width: WALL_THICKNESS,
      height: containerHeight + CEILING_HEIGHT,
      options: { isStatic: true },
    }

    const ceilingRect = {
      x: containerWidth / 2,
      y: -CEILING_HEIGHT - CEILING_THICKNESS / 2,
      width: containerWidth,
      height: CEILING_THICKNESS,
      options: { isStatic: true },
    }

    const floor = createRectangle(floorRect)
    const leftWall = createRectangle(leftWallRect)
    const rightWall = createRectangle(rightWallRect)
    const ceiling = createRectangle(ceilingRect)

    Matter.Composite.add(engine.world, [floor, leftWall, rightWall, ceiling])

    const containerBounds = container.getBoundingClientRect()

    // The reset button is a static obstacle
    const resetButton = resetButtonRef.current
    let resetButtonBody: Matter.Body | null = null
    if (resetButton) {
      const resetButtonBounds = resetButton.getBoundingClientRect()

      const resetButtonRect = {
        x: resetButtonBounds.left - containerBounds.left + resetButtonBounds.width / 2,
        y: resetButtonBounds.top - containerBounds.top + resetButtonBounds.height / 2,
        width: resetButtonBounds.width,
        height: resetButtonBounds.height,
        options: { isStatic: true },
      }

      resetButtonBody = createRectangle(resetButtonRect)
      Matter.Composite.add(engine.world, resetButtonBody)
    }
    const badgeElements = Array.from(group.children) as HTMLElement[]

    const badges = badgeElements.map((badgeElement) => {
      const badgeBounds = badgeElement.getBoundingClientRect()

      const badgeRect = {
        x: badgeBounds.left - containerBounds.left + badgeBounds.width / 2,
        y: badgeBounds.top - containerBounds.top + badgeBounds.height / 2,
        width: badgeBounds.width,
        height: badgeBounds.height,
      }

      const badge = createRectangle({
        ...badgeRect,
        options: {
          frictionAir: FRICTION_AIR,
          friction: FRICTION,
          frictionStatic: FRICTION_STATIC,
          slop: SLOP,
        },
      })

      return { badgeElement, badgeRect, badge }
    })

    const badgeBodies = badges.map(({ badge }) => badge)
    Matter.Composite.add(engine.world, badgeBodies)

    function syncBadges() {
      for (const { badgeElement, badgeRect, badge } of badges) {
        const offsetX = badge.position.x - badgeRect.x
        const offsetY = badge.position.y - badgeRect.y
        badgeElement.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${badge.angle}rad)`
      }

      edgeLine?.update(badgeBodies, containerWidth, containerHeight)
    }

    Matter.Events.on(engine, 'afterUpdate', syncBadges)

    // Dragging
    const mouse = Matter.Mouse.create(container) as MouseWithListeners

    // Cancel scroll capture to avoid inturrupting the page.
    container.removeEventListener('wheel', mouse.mousewheel)
    container.removeEventListener('touchstart', mouse.mousedown)
    container.removeEventListener('touchmove', mouse.mousemove)
    container.removeEventListener('touchend', mouse.mouseup)

    // Move and release are watched on the whole window instead, so you can keep dragging above the line (or anywhere off the pile) and let go there
    container.removeEventListener('mousemove', mouse.mousemove)
    container.removeEventListener('mouseup', mouse.mouseup)
    window.addEventListener('mousemove', mouse.mousemove)
    window.addEventListener('mouseup', mouse.mouseup)

    const mouseConstraint = Matter.MouseConstraint.create(engine, { mouse })
    const dragSpring = mouseConstraint.constraint as ConstraintWithAngularStiffness
    dragSpring.stiffness = DRAG_STIFFNESS
    dragSpring.damping = DRAG_DAMPING
    dragSpring.angularStiffness = DRAG_ANGULAR_STIFFNESS
    Matter.Composite.add(engine.world, mouseConstraint)

    // Keep the point the drag spring pulls towards far enough inside the room (walls, floor, ceiling) that the held badge fits there. A stiff spring aimed past a wall would drag the badge through it
    function clampDragTarget() {
      const heldBody = mouseConstraint.body
      if (!heldBody) return

      // How far the held badge reaches from the point it's held by, in each direction (its rotated bounding box)
      const { pointB } = mouseConstraint.constraint
      const heldX = heldBody.position.x + (pointB?.x ?? 0)
      const heldY = heldBody.position.y + (pointB?.y ?? 0)
      const reachLeft = heldX - heldBody.bounds.min.x
      const reachRight = heldBody.bounds.max.x - heldX
      const reachUp = heldY - heldBody.bounds.min.y
      const reachDown = heldBody.bounds.max.y - heldY

      mouse.position.x = clamp(mouse.position.x, reachLeft, containerWidth - reachRight)
      mouse.position.y = clamp(
        mouse.position.y,
        -CEILING_HEIGHT + reachUp,
        containerHeight - reachDown,
      )

      // Same for the reset button, from the outside: if the target would put the badge inside it, move the target out the nearest side
      if (resetButtonBody) {
        const { min, max } = resetButtonBody.bounds
        const outLeft = min.x - reachRight
        const outRight = max.x + reachLeft
        const outUp = min.y - reachDown
        const outDown = max.y + reachUp
        const { x, y } = mouse.position

        if (x > outLeft && x < outRight && y > outUp && y < outDown) {
          const nearest = Math.min(x - outLeft, outRight - x, y - outUp, outDown - y)
          if (nearest === x - outLeft) mouse.position.x = outLeft
          else if (nearest === outRight - x) mouse.position.x = outRight
          else if (nearest === y - outUp) mouse.position.y = outUp
          else mouse.position.y = outDown
        }
      }
    }

    Matter.Events.on(engine, 'beforeUpdate', clampDragTarget)

    const runner = Matter.Runner.create()
    Matter.Runner.run(runner, engine)

    return () => {
      Matter.Runner.stop(runner)
      Matter.Events.off(engine, 'afterUpdate', syncBadges)
      Matter.Events.off(engine, 'beforeUpdate', clampDragTarget)
      container.removeEventListener('mousedown', mouse.mousedown)
      window.removeEventListener('mousemove', mouse.mousemove)
      window.removeEventListener('mouseup', mouse.mouseup)
      Matter.Engine.clear(engine)

      // Reset
      for (const { badgeElement } of badges) badgeElement.style.transform = ''
      edgeLine.clear()
    }
  }, [isDropped])

  return (
    <div ref={containerRef} className={cn('relative h-100 py-8 overflow-hidden', className)}>
      <div
        ref={groupRef}
        role="list"
        aria-label={ariaLabel}
        className="mx-auto max-w-300 flex flex-wrap justify-center gap-8"
      >
        {items.map((item, i) => (
          <Badge
            key={`${item}-${i}`}
            variant="focus"
            role="listitem"
            className="cursor-grab select-none active:cursor-grabbing"
          >
            {item}
          </Badge>
        ))}
      </div>

      <EdgeLine ref={edgeLineRef} />

      <Button
        ref={resetButtonRef}
        size="icon"
        aria-label="Drop the tags again"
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
