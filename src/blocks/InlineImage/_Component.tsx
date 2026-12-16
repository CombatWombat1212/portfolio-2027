// Zoom Approach
// 'use client'
//
// import React, { useEffect, useState } from 'react'
//
// import type { InlineImageBlock as InlineImageBlockProps } from '@/payload-types'
//
// import { Media } from '@/components/Media'
// import { cn } from '@/utilities/ui'
//
// const POP_DISTANCE = '0.4rem'
// const OPEN_TRANSITION_DURATION = 0 // ms
// const OPEN_TO_START_DELAY = 600 // ms
// const IMAGE_HOLD_DURATION = 800 // ms
//
// export const InlineImageBlock: React.FC<InlineImageBlockProps> = ({ caption, image }) => {
//   const [hovered, setHovered] = useState(false)
//   const [activeIndex, setActiveIndex] = useState(0)
//
//   const images = (image ?? []).filter((img) => typeof img === 'object' && img !== null)
//   const count = images.length
//
//   useEffect(() => {
//     if (!hovered || count < 2) return
//
//     const timeouts: ReturnType<typeof setTimeout>[] = []
//     const firstSwitchDelay = OPEN_TRANSITION_DURATION + OPEN_TO_START_DELAY
//     // i === count wraps back to 0 so the sequence lands on the first image
//     for (let i = 1; i <= count; i++) {
//       timeouts.push(
//         setTimeout(
//           () => setActiveIndex(i % count),
//           firstSwitchDelay + (i - 1) * IMAGE_HOLD_DURATION,
//         ),
//       )
//     }
//     return () => timeouts.forEach(clearTimeout)
//   }, [hovered, count])
//
//   if (count === 0) return null
//
//   const vars = {
//     '--pop-distance': POP_DISTANCE,
//     '--open-transition-duration': `${OPEN_TRANSITION_DURATION}ms`,
//   } as React.CSSProperties
//
//   return (
//     <span
//       className="relative inline-block align-baseline mx-2 z-10"
//       style={vars}
//       onMouseEnter={() => {
//         setActiveIndex(0)
//         setHovered(true)
//       }}
//       onMouseLeave={() => {
//         setActiveIndex(0)
//         setHovered(false)
//       }}
//     >
//       {caption && (
//         <span className="type-h6 absolute bottom-full left-0 mb-2 whitespace-nowrap">
//           {caption}
//         </span>
//       )}
//       <div
//         className={cn(
//           'relative transition-transform duration-(--open-transition-duration) ease-spring z-10',
//           hovered ? 'scale-200' : '',
//         )}
//       >
//         {images.map((img, i) => {
//           const isFirst = i === 0
//           const isActive = activeIndex === i
//
//           return (
//             <Media
//               key={img.id ?? i}
//               resource={img}
//               loading="eager"
//               className={cn(
//                 'pr-(--pop-distance) pb-(--pop-distance) z-1',
//                 isFirst ? 'w-[8rem] h-auto block' : 'absolute inset-0',
//                 isActive ? '' : 'invisible',
//               )}
//               pictureClassName={isFirst ? '' : 'block size-full'}
//               imgClassName="size-full border-2 border-foreground object-cover"
//             />
//           )
//         })}
//         <div className="pt-(--pop-distance) pl-(--pop-distance) absolute inset-0 -z-1">
//           <div className="bg-foreground size-full" />
//         </div>
//       </div>
//     </span>
//   )
// }
