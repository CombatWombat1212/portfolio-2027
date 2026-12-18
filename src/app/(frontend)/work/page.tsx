import type { Metadata } from 'next/types'

// Disabled component, code kept for reference in src/components/_CollectionArchive
// import { CollectionArchive } from '@/components/_CollectionArchive'
import { PageRange } from '@/components/_PageRange'
// import { Pagination } from '@/components/_Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const work = await payload.find({
    collection: 'work',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      industry: true,
      meta: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container mb-16">
        <div className="prose max-w-none">
          <h1>Work</h1>
        </div>
      </div>

      <div className="container mb-8">
        <PageRange
          collection="work"
          currentPage={work.page}
          limit={12}
          totalDocs={work.totalDocs}
        />
      </div>

      {/* <CollectionArchive work={work.docs} /> */}

      {/* Temporarily disabled */}
      {/* <div className="container">
        {work.totalPages > 1 && work.page && (
          <Pagination page={work.page} totalPages={work.totalPages} />
        )}
      </div> */}
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Payload Website Template Work`,
  }
}
