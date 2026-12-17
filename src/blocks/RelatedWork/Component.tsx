// TODO: Will use a server action or server side logic to algorithmically pull related works. Possibly using cookies. Not sure yet.
// TODO: This component will also work like `Work Hero` where its technically a block, and I want it built as one, following the same structure and prop handling, but it will be hardcoded inside the work page.

import clsx from 'clsx'
import React from 'react'
import RichText from '@/components/RichText'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'

import type { Work, RelatedWorkBlock as RelatedWorkBlockProps } from '@/payload-types'

// Disabled component, code kept for reference in src/components/_Card
// import { Card } from '../../components/_Card'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export type RelatedWorkProps = RelatedWorkBlockProps & {
  className?: string
  docs?: Work[]
  introContent?: DefaultTypedEditorState
}

export const RelatedWorkBlock: React.FC<RelatedWorkProps> = (props) => {
  const { className, docs, introContent } = props

  return (
    <div className={clsx('lg:container', className)}>
      {introContent && <RichText data={introContent} enableGutter={false} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch">
        {docs?.map((doc) => {
          if (!cmsObjectNotNull(doc)) return null

          // return <Card key={index} doc={doc} relationTo="work" showCategories />
          return null
        })}
      </div>
    </div>
  )
}
