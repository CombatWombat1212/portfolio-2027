import * as React from 'react'
import SectionSelectClient, { OptionsData } from './index.client'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { slugify } from '@/fields/sectionId/slugify'

const SectionSelect: React.FC<any> = async (data) => {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
  })

  const optionsByPageId = pages?.docs.reduce((acc, page) => {
    if (!page.id) {
      return acc
    }
    acc[page.id] = (page.layout ?? []).map((block, i) => {
      return {
        label: `Section ${i + 1} (${block?.sectionId || block?.blockName || block?.blockType})`,
        value: block?.sectionId ? slugify(block.sectionId) : block?.id!,
      }
    })
    return acc
  }, {} as OptionsData)

  return <SectionSelectClient path={data.path} options={optionsByPageId} />
}

export default SectionSelect
