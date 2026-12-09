import clsx from 'clsx'
import React from 'react'
import RichText from '@/components/RichText'

import type { Work, RelatedWorksBlock as RelatedWorksBlockProps } from '@/payload-types'

// Disabled component, code kept for reference in src/components/_Card
// import { Card } from '../../components/_Card'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export type RelatedWorksProps = {
  className?: string
  docs?: Work[]
  introContent?: DefaultTypedEditorState
}

export const RelatedWorksBlock: React.FC<RelatedWorksProps> = (props) => {
  const { className, docs, introContent } = props

  return (
    <div className={clsx('lg:container', className)}>
      {introContent && <RichText data={introContent} enableGutter={false} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch">
        {docs?.map((doc) => {
          if (typeof doc === 'string') return null

          // return <Card key={index} doc={doc} relationTo="works" showCategories />
          return null
        })}
      </div>
    </div>
  )
}
