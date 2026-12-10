// import type { Metadata } from 'next'
//
// import { RelatedWorkBlock as RelatedWork } from '@/blocks/RelatedWork/Component'
// import { PayloadRedirects } from '@/components/PayloadRedirects'
// import configPromise from '@payload-config'
// import { getPayload } from 'payload'
// import { draftMode } from 'next/headers'
// import React, { cache } from 'react'
// import RichText from '@/components/RichText'
//
// import type { Work } from '@/payload-types'
//
// import { WorkHero } from '@/heros/Work'
// import { generateMeta } from '@/utilities/generateMeta'
// import PageClient from './page.client'
// import { LivePreviewListener } from '@/components/LivePreviewListener'
//
// export async function generateStaticParams() {
//   const payload = await getPayload({ config: configPromise })
//   const work = await payload.find({
//     collection: 'work',
//     draft: false,
//     limit: 1000,
//     overrideAccess: false,
//     pagination: false,
//     select: {
//       slug: true,
//     },
//   })
//
//   const params = work.docs.map(({ slug }) => {
//     return { slug }
//   })
//
//   return params
// }
//
// type Args = {
//   params: Promise<{
//     slug?: string
//   }>
// }
//
// export default async function Work({ params: paramsPromise }: Args) {
//   const { isEnabled: draft } = await draftMode()
//   const { slug = '' } = await paramsPromise
//   // Decode to support slugs with special characters
//   const decodedSlug = decodeURIComponent(slug)
//   const url = '/work/' + decodedSlug
//   const work = await queryWorkBySlug({ slug: decodedSlug })
//
//   if (!work) return <PayloadRedirects url={url} />
//
//   return (
//     <article className="pt-16 pb-16">
//       <PageClient />
//
//       {/* Allows redirects for valid pages too */}
//       <PayloadRedirects disableNotFound url={url} />
//
//       {draft && <LivePreviewListener />}
//
//       <WorkHero work={work} />
//
//       <div className="flex flex-col items-center gap-4 pt-8">
//         <div className="container">
//           <RichText className="max-w-[48rem] mx-auto" data={work.content} enableGutter={false} />
//           {work.relatedWork && work.relatedWork.length > 0 && (
//             <RelatedWork
//               className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
//               docs={work.relatedWork.filter((work) => typeof work === 'object')}
//             />
//           )}
//         </div>
//       </div>
//     </article>
//   )
// }
//
// export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
//   const { slug = '' } = await paramsPromise
//   // Decode to support slugs with special characters
//   const decodedSlug = decodeURIComponent(slug)
//   const work = await queryWorkBySlug({ slug: decodedSlug })
//
//   return generateMeta({ doc: work })
// }
//
// const queryWorkBySlug = cache(async ({ slug }: { slug: string }) => {
//   const { isEnabled: draft } = await draftMode()
//
//   const payload = await getPayload({ config: configPromise })
//
//   const result = await payload.find({
//     collection: 'work',
//     draft,
//     limit: 1,
//     overrideAccess: draft,
//     pagination: false,
//     where: {
//       slug: {
//         equals: slug,
//       },
//     },
//   })
//
//   return result.docs?.[0] || null
// })
