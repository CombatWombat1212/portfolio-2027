// import Link from 'next/link'
// import React from 'react'

// import type { Work } from '@/payload-types'

// import { tagTitles } from '../WorkHighlight'

// export const WorkRest: React.FC<{ items: Work[] }> = ({ items }) => (
//   <ul className="mt-36 border-b border-foreground/25">
//     {items.map((item) => (
//       <WorkRestRow key={item.id} item={item} />
//     ))}
//   </ul>
// )

// const WorkRestRow: React.FC<{ item: Work }> = ({ item }) => {
//   const { title, slug, industry } = item
//   const industryLabel = tagTitles(industry).join(', ')

//   return (
//     <li className="border-t border-foreground/25">
//       <Link href={`/work/${slug}`} className="flex items-center justify-between gap-8 py-6 pl-5.5">
//         <h3>{title}</h3>
//         {industryLabel && <span className="type-h3">{industryLabel}</span>}
//       </Link>
//     </li>
//   )
// }
