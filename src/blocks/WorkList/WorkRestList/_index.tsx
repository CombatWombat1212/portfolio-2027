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
// import React, { useRef, useState } from 'react'
// import type { Work } from '@/payload-types'
// import { BrutalistShadow } from '@/components/BrutalistShadow'
// import { Media } from '@/components/Media'
// import { cn } from '@/utilities/ui'
// import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'

// const config = {
//   previewWidth: '20rem',
//   popDistance: '0.4rem',
//   // Horizontal follow smoothing
//   followSpring: { stiffness: 250, damping: 30, mass: 0.6 },
//   // Moving between rows: vertical travel + rolodex slide
//   rowChangeTransition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] } satisfies Transition,
// }

// // 1 = moved down a row (new image comes in from the bottom), -1 = moved up
// type Direction = 1 | -1

// type ActiveRow = { index: number; direction: Direction }

// export type WorkRestListProps = {
//   items: Work[]
//   className?: string
// }

// export function WorkRestList({ items, className }: WorkRestListProps) {
//   const listRef = useRef<HTMLDivElement>(null)
//   const [active, setActive] = useState<ActiveRow | null>(null)

//   // Preview position, relative to the list
//   const xTarget = useMotionValue(0)
//   const x = useSpring(xTarget, config.followSpring)
//   const y = useMotionValue(0)

//   function trackPointer(e: React.PointerEvent) {
//     const list = listRef.current
//     if (!list) return
//     xTarget.set(e.clientX - list.getBoundingClientRect().left)
//   }

//   function handleRowEnter(index: number, e: React.PointerEvent<HTMLAnchorElement>) {
//     if (e.pointerType === 'touch') return

//     const row = e.currentTarget
//     const rowCenterY = row.offsetTop + row.offsetHeight / 2
//     trackPointer(e)

//     // Appearing: snap straight into place, no travel
//     if (!active) {
//       x.jump(xTarget.get())
//       y.jump(rowCenterY)
//       setActive({ index, direction: 1 })
//       return
//     }

//     if (index === active.index) return

//     animate(y, rowCenterY, config.rowChangeTransition)
//     setActive({ index, direction: index > active.index ? 1 : -1 })
//   }

//   function handleListLeave(e: React.PointerEvent<HTMLDivElement>) {
//     if (e.pointerType === 'touch') return
//     setActive(null)
//   }

//   return (
//     <div
//       ref={listRef}
//       aria-label="Additional Work"
//       className={cn('relative flex flex-col', className)}
//       onPointerMove={trackPointer}
//       onPointerLeave={handleListLeave}
//     >
//       {items.map((item, index) => {
//         const { title, industry: industryRaw, slug } = item

//         const industry = cmsObjectNotNull(industryRaw) ? industryRaw.title : ''
//         const ariaLabel = industry ? `${title}, ${industry}` : title

//         return (
//           // This will eventually be its own component, reuseable, and able to be used by WorkRestList or elsewhere.
//           //   <WorkRestRow key={item.id} item={item} />

//           <Link
//             key={`work-rest-${index}`}
//             href={`/work/${slug}`}
//             aria-label={ariaLabel}
//             onPointerEnter={(e) => handleRowEnter(index, e)}
//             className="group relative block overflow-hidden border-t-1 border-foreground last-of-type:border-b-1"
//           >
//             <HoverRowInner title={title} industry={industry} variant="light" />
//             <HoverRowInner
//               title={title}
//               industry={industry}
//               variant="dark"
//               className="absolute inset-0 [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-0 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:[clip-path:inset(0_0_0_0)]"
//             />
//           </Link>
//         )
//       })}

//       {/* Appears/disappears instantly: mounted only while a row is hovered */}
//       {active && (
//         <motion.div
//           aria-hidden
//           className="pointer-events-none absolute top-0 left-0 z-20"
//           style={{ x, y }}
//         >
//           <WorkRestPreview items={items} active={active} />
//         </motion.div>
//       )}
//     </div>
//   )
// }

// const slideVariants: Variants = {
//   enter: (direction: Direction) => ({ y: direction > 0 ? '100%' : '-100%' }),
//   center: { y: '0%' },
//   exit: (direction: Direction) => ({ y: direction > 0 ? '-100%' : '100%' }),
// }

// function WorkRestPreview({ items, active }: { items: Work[]; active: ActiveRow }) {
//   const { index, direction } = active
//   const thumbnail = items[index]?.thumbnail

//   return (
//     <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: config.previewWidth }}>
//       <BrutalistShadow offset={config.popDistance} stroke="0.125rem">
//         <div className="relative aspect-[2/1.2] overflow-hidden">
//           {/* Rolodex: outgoing image leaves one way while the new one enters from the other */}
//           <AnimatePresence initial={false} custom={direction}>
//             <motion.div
//               key={index}
//               custom={direction}
//               variants={slideVariants}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={config.rowChangeTransition}
//               className="absolute inset-0"
//             >
//               {cmsObjectNotNull(thumbnail) && (
//                 <Media
//                   resource={thumbnail}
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

// const hoverRowInnerVariants = cva('py-4 px-4', {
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

// type HoverRowInnerProps = VariantProps<typeof hoverRowInnerVariants> & {
//   title: Work['title']
//   industry: string
//   className?: string
// }

// function HoverRowInner({ title, industry, variant, className }: HoverRowInnerProps) {
//   const isDark = variant === 'dark'

//   return (
//     <div
//       aria-hidden={isDark}
//       className={cn('flex flex-row justify-between', hoverRowInnerVariants({ variant }), className)}
//     >
//       <h3 className="type-h3 font-medium">{title}</h3>
//       <span className="type-h3 font-normal">{industry}</span>
//     </div>
//   )
// }
