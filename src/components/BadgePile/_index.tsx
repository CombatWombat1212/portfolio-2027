// // REFERENCE — full first draft of BadgePile (2026-12-18), kept to build the real index.tsx from in stages.
// //
// // State when saved:
// // - Working: drop on scroll-into-view (IntersectionObserver, paused while offscreen), waits for fonts before measuring,
// //   mouse dragging (MouseConstraint; wheel + touch handlers removed so the page still scrolls, so no touch dragging),
// //   release outside the pile via window mouseup, "Drop again" reset button (Button size="icon"),
// //   walls rebuilt + re-drop on width change, reduced motion pre-settles the pile synchronously.
// // - Tuning so far: spawn spread 0.5, gap 1.1, max angle 0.08rad, restitution 0, frictionAir 0.01.
// //   Much calmer than the first pass, but badges still sometimes catch a corner and stand on end.
// // - Next idea that was about to be tried: scale each body's inertia up (e.g. Body.setInertia(body, body.inertia * 3))
// //   so badges still tilt but flip upright less often.
// // - Known gaps: no touch dragging; 12 seeded items make a taller pile than the 8 in Figma.

// 'use client'

// import Matter from 'matter-js'
// import { RotateCcw } from 'lucide-react'
// import React, { useEffect, useRef } from 'react'

// import { Button } from '@/components/ui/button'
// import { cn } from '@/utilities/ui'

// const GRAVITY = 1.2
// const WALL_THICKNESS = 200
// // Tags spawn across this centred fraction of the width, so they pile up in the middle like the design instead of spreading wall to wall
// const SPAWN_SPREAD = 0.5
// // Vertical gap between spawned tags, as a multiple of tag height, so they fall one after another
// const SPAWN_GAP = 1.1
// const SPAWN_MAX_ANGLE = 0.08
// // Steps used to pre-settle the pile when the user prefers reduced motion
// const SETTLE_STEPS = 600
// const START_THRESHOLD = 0.3

// const TAG_BODY_OPTIONS: Matter.IChamferableBodyDefinition = {
//   friction: 0.6,
//   frictionStatic: 0.8,
//   restitution: 0,
//   frictionAir: 0.01,
// }

// // Matter's Mouse keeps its DOM handlers on the object but the types don't list them
// type MouseWithHandlers = Matter.Mouse & {
//   mousemove: EventListener
//   mousedown: EventListener
//   mouseup: EventListener
//   mousewheel: EventListener
// }

// type Tag = {
//   element: HTMLLIElement
//   body: Matter.Body
//   width: number
//   height: number
// }

// export type BadgePileProps = {
//   items: string[]
//   ariaLabel?: string
//   className?: string
// }

// export function BadgePile({ items, ariaLabel, className }: BadgePileProps) {
//   const containerRef = useRef<HTMLDivElement>(null)
//   const tagRefs = useRef<HTMLLIElement[]>([])
//   const dropRef = useRef<() => void>(() => {})

//   useEffect(() => {
//     const container = containerRef.current
//     if (!container) return

//     const { Engine, Runner, Bodies, Composite, Events, Mouse, MouseConstraint } = Matter

//     const engine = Engine.create({ gravity: { x: 0, y: GRAVITY } })
//     const runner = Runner.create()
//     const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

//     let walls: Matter.Body[] = []
//     let tags: Tag[] = []
//     let started = false
//     let width = container.clientWidth

//     function buildWalls() {
//       Composite.remove(engine.world, walls)

//       const height = container!.clientHeight
//       const tallHeight = height * 6

//       walls = [
//         // Floor
//         Bodies.rectangle(width / 2, height + WALL_THICKNESS / 2, width + WALL_THICKNESS * 2, WALL_THICKNESS, { isStatic: true }),
//         // Left and right walls reach far above the container so tags can't be flung out sideways
//         Bodies.rectangle(-WALL_THICKNESS / 2, height - tallHeight / 2, WALL_THICKNESS, tallHeight, { isStatic: true }),
//         Bodies.rectangle(width + WALL_THICKNESS / 2, height - tallHeight / 2, WALL_THICKNESS, tallHeight, { isStatic: true }),
//       ]

//       Composite.add(engine.world, walls)
//     }

//     function sync() {
//       for (const { element, body, width: tagWidth, height: tagHeight } of tags) {
//         const x = body.position.x - tagWidth / 2
//         const y = body.position.y - tagHeight / 2
//         element.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`
//         element.style.visibility = 'visible'
//       }
//     }

//     function drop() {
//       Composite.remove(engine.world, tags.map(({ body }) => body))

//       const elements = tagRefs.current.slice(0, items.length)
//       const spawnLeft = (width * (1 - SPAWN_SPREAD)) / 2
//       const spawnWidth = width * SPAWN_SPREAD

//       // Stack the tags above the container in a random order, so each drop builds a different pile
//       const spawnYs: number[] = []
//       let spawnY = 0
//       for (const i of shuffle(elements.map((_, i) => i))) {
//         spawnY -= elements[i].offsetHeight * SPAWN_GAP
//         spawnYs[i] = spawnY
//       }

//       tags = elements.map((element, i) => {
//         const tagWidth = element.offsetWidth
//         const tagHeight = element.offsetHeight
//         const halfWidth = Math.min(tagWidth / 2, width / 2)
//         const x = clamp(spawnLeft + Math.random() * spawnWidth, halfWidth, width - halfWidth)

//         const body = Bodies.rectangle(x, spawnYs[i], tagWidth, tagHeight, {
//           ...TAG_BODY_OPTIONS,
//           angle: (Math.random() * 2 - 1) * SPAWN_MAX_ANGLE,
//         })

//         return { element, body, width: tagWidth, height: tagHeight }
//       })

//       Composite.add(engine.world, tags.map(({ body }) => body))

//       if (reducedMotion.matches) {
//         for (let step = 0; step < SETTLE_STEPS; step++) Engine.update(engine, 1000 / 60)
//       }

//       sync()
//     }

//     dropRef.current = drop

//     Events.on(engine, 'afterUpdate', sync)

//     // Dragging. Matter's wheel and touch handlers call preventDefault, which would block page scrolling over the pile, so they're removed (no dragging on touch for now)
//     const mouse = Mouse.create(container) as MouseWithHandlers
//     container.removeEventListener('wheel', mouse.mousewheel)
//     container.removeEventListener('touchstart', mouse.mousedown)
//     container.removeEventListener('touchmove', mouse.mousemove)
//     container.removeEventListener('touchend', mouse.mouseup)
//     // Releasing outside the pile should still let go of the tag
//     window.addEventListener('mouseup', mouse.mouseup)

//     const mouseConstraint = MouseConstraint.create(engine, {
//       mouse,
//       constraint: { stiffness: 0.2, render: { visible: false } },
//     })
//     Composite.add(engine.world, mouseConstraint)

//     buildWalls()

//     // Start dropping once the pile scrolls into view, and only simulate while it's visible
//     const intersectionObserver = new IntersectionObserver(
//       ([entry]) => {
//         if (!entry.isIntersecting) {
//           Runner.stop(runner)
//           return
//         }

//         Runner.run(runner, engine)

//         if (!started) {
//           started = true
//           // Wait for fonts so tag sizes are measured with the real typeface
//           document.fonts.ready.then(drop)
//         }
//       },
//       { threshold: START_THRESHOLD },
//     )
//     intersectionObserver.observe(container)

//     // A width change moves the walls, so rebuild them and drop again
//     const resizeObserver = new ResizeObserver(() => {
//       const nextWidth = container.clientWidth
//       if (nextWidth === width) return

//       width = nextWidth
//       buildWalls()
//       if (started) drop()
//     })
//     resizeObserver.observe(container)

//     return () => {
//       intersectionObserver.disconnect()
//       resizeObserver.disconnect()
//       window.removeEventListener('mouseup', mouse.mouseup)
//       Runner.stop(runner)
//       Events.off(engine, 'afterUpdate', sync)
//       Composite.clear(engine.world, false)
//       Engine.clear(engine)
//       dropRef.current = () => {}
//     }
//   }, [items])

//   return (
//     <div
//       ref={containerRef}
//       className={cn('relative h-90 overflow-hidden border-t border-foreground', className)}
//     >
//       <ul aria-label={ariaLabel}>
//         {items.map((item, i) => (
//           <li
//             key={`${item}-${i}`}
//             ref={(element) => {
//               if (element) tagRefs.current[i] = element
//             }}
//             className="invisible absolute top-0 left-0 cursor-grab select-none whitespace-nowrap border-2 border-foreground bg-background px-7.5 py-5.75 type-focus [text-box:trim-both_cap_alphabetic] active:cursor-grabbing"
//           >
//             {item}
//           </li>
//         ))}
//       </ul>

//       <Button
//         size="icon"
//         aria-label="Drop again"
//         className="absolute top-7 right-8 z-10"
//         onClick={() => dropRef.current()}
//       >
//         <RotateCcw className="size-6" />
//       </Button>
//     </div>
//   )
// }

// function shuffle<T>(array: T[]) {
//   const shuffled = [...array]
//   for (let i = shuffled.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1))
//     ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
//   }
//   return shuffled
// }

// function clamp(value: number, min: number, max: number) {
//   return Math.min(Math.max(value, min), max)
// }
