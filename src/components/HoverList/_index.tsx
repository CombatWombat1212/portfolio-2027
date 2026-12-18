// 'use client'

// import { cva, type VariantProps } from 'class-variance-authority'
// import {
//   AnimatePresence,
//   animate,
//   motion,
//   useMotionValue,
//   useSpring,
//   type Transition,
//   type Variants,
// } from 'motion/react'
// import Link from 'next/link'
// import React, { createContext, useContext, useId, useRef, useState } from 'react'
// import type { Media as MediaType } from '@/payload-types'
// import { BrutalistShadow } from '@/components/BrutalistShadow'
// import { Media } from '@/components/Media'
// import { cn } from '@/utilities/ui'

// const config = {
//   previewWidth: '20rem',
//   popDistance: '0.4rem',
//   followSpring: { stiffness: 250, damping: 30, mass: 0.6 },
//   rowChangeTransition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] } satisfies Transition,
// }

// type PreviewImage = MediaType | string | null | undefined
// type Direction = 1 | -1
// type ActiveRow = { id: string; image: PreviewImage; direction: Direction }
// type HoverListContextValue = {
//   activeRowId: string | null
//   activateRow: (row: { id: string; image: PreviewImage; element: HTMLElement }) => void
// }

// const HoverListContext = createContext<HoverListContextValue | null>(null)

// export type HoverListProps = React.HTMLAttributes<HTMLDivElement>

// export function HoverList({
//   className,
//   children,
//   onPointerMove,
//   onPointerLeave,
//   ...props
// }: HoverListProps) {
//   const listRef = useRef<HTMLDivElement>(null)
//   const [active, setActive] = useState<ActiveRow | null>(null)
//   const activeRowCenterY = useRef(0)

//   // Preview position, relative to the list
//   const xTarget = useMotionValue(0)
//   const x = useSpring(xTarget, config.followSpring)
//   const y = useMotionValue(0)

//   function trackPointer(clientX: number) {
//     const list = listRef.current
//     if (!list) return
//     xTarget.set(clientX - list.getBoundingClientRect().left)
//   }

//   function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
//     onPointerMove?.(e)
//     if (e.pointerType === 'touch') return
//     trackPointer(e.clientX)
//   }

//   function handlePointerLeave(e: React.PointerEvent<HTMLDivElement>) {
//     onPointerLeave?.(e)
//     if (e.pointerType === 'touch') return
//     setActive(null)
//   }

//   const activateRow: HoverListContextValue['activateRow'] = ({ id, image, element }) => {
//     // offsetTop is relative to the list, which is `relative`
//     const rowCenterY = element.offsetTop + element.offsetHeight / 2

//     // Appearing: snap straight into place, no travel
//     if (!active) {
//       x.jump(xTarget.get())
//       y.jump(rowCenterY)
//       activeRowCenterY.current = rowCenterY
//       setActive({ id, image, direction: 1 })
//       return
//     }

//     if (id === active.id) return

//     const direction: Direction = rowCenterY > activeRowCenterY.current ? 1 : -1
//     activeRowCenterY.current = rowCenterY
//     animate(y, rowCenterY, config.rowChangeTransition)
//     setActive({ id, image, direction })
//   }

//   return (
//     <HoverListContext.Provider value={{ activeRowId: active?.id ?? null, activateRow }}>
//       <div
//         {...props}
//         ref={listRef}
//         onPointerMove={handlePointerMove}
//         onPointerLeave={handlePointerLeave}
//         className={cn('relative flex flex-col', className)}
//       >
//         {children}

//         {/* Appears/disappears instantly: mounted only while a row is hovered */}
//         {active && (
//           <motion.div
//             aria-hidden
//             className="pointer-events-none absolute top-0 left-0 z-20"
//             style={{ x, y }}
//           >
//             <HoverListPreview active={active} />
//           </motion.div>
//         )}
//       </div>
//     </HoverListContext.Provider>
//   )
// }

// const slideVariants: Variants = {
//   enter: (direction: Direction) => ({ y: direction > 0 ? '100%' : '-100%' }),
//   center: { y: '0%' },
//   exit: (direction: Direction) => ({ y: direction > 0 ? '-100%' : '100%' }),
// }

// function HoverListPreview({ active }: { active: ActiveRow }) {
//   const { id, image, direction } = active

//   return (
//     <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: config.previewWidth }}>
//       <BrutalistShadow offset={config.popDistance} stroke="0.125rem">
//         <div className="relative aspect-[2/1.2] overflow-hidden">
//           {/* Rolodex: outgoing image leaves one way while the new one enters from the other */}
//           <AnimatePresence initial={false} custom={direction}>
//             <motion.div
//               key={id}
//               custom={direction}
//               variants={slideVariants}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={config.rowChangeTransition}
//               className="absolute inset-0"
//             >
//               {image && typeof image === 'object' && (
//                 <Media
//                   resource={image}
//                   loading="eager"
//                   className="size-full"
//                   pictureClassName="block size-full"
//                   imgClassName="size-full object-cover"
//                   videoClassName="size-full object-cover"
//                 />
//               )}
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </BrutalistShadow>
//     </div>
//   )
// }

// export type HoverListRowProps = Omit<React.ComponentProps<typeof Link>, 'children'> & {
//   // Shown in the list's preview frame while this row is hovered
//   image: PreviewImage
//   inactive: React.ReactNode
//   active: React.ReactNode
// }

// export function HoverListRow({
//   image,
//   inactive,
//   active,
//   className,
//   onPointerEnter,
//   ...props
// }: HoverListRowProps) {
//   const rowId = useId()
//   const list = useContext(HoverListContext)
//   const isActive = list?.activeRowId === rowId

//   function handlePointerEnter(e: React.PointerEvent<HTMLAnchorElement>) {
//     onPointerEnter?.(e)
//     if (e.pointerType === 'touch') return
//     list?.activateRow({ id: rowId, image, element: e.currentTarget })
//   }

//   return (
//     <Link
//       {...props}
//       onPointerEnter={handlePointerEnter}
//       data-active={isActive || undefined}
//       className={cn('group relative block overflow-hidden', className)}
//     >
//       {inactive}
//       <div
//         aria-hidden
//         className="absolute inset-0 grid [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-0 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:[clip-path:inset(0_0_0_0)]"
//       >
//         {active}
//       </div>
//     </Link>
//   )
// }

// const hoverListRowInnerVariants = cva('py-4 px-4', {
//   variants: {
//     variant: {
//       light: 'bg-background text-foreground',
//       dark: 'bg-foreground text-background',
//     },
//   },
//   defaultVariants: {
//     variant: 'light',
//   },
// })

// export type HoverListRowInnerProps = VariantProps<typeof hoverListRowInnerVariants> & {
//   title: string
//   subtitle?: string | null
//   className?: string
// }

// // Default row content; one option for a row's `inactive` / `active`
// export function HoverListRowInner({ title, subtitle, variant, className }: HoverListRowInnerProps) {
//   const isDark = variant === 'dark'

//   return (
//     <div
//       aria-hidden={isDark}
//       className={cn(
//         'flex flex-row justify-between',
//         hoverListRowInnerVariants({ variant }),
//         className,
//       )}
//     >
//       <h3 className="type-h3 font-medium">{title}</h3>
//       {subtitle && <span className="type-h3 font-normal">{subtitle}</span>}
//     </div>
//   )
// }
