import React from 'react'

import type { WorkListBlock as WorkListBlockProps } from '@/payload-types'

import { SectionBlockTitle } from '@/components/SectionBlock/SectionBlockTitle'
import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'

import { WorkHighlightList } from './WorkHighlightList'
import { WorkRestList } from './WorkRestList'

export const WorkListBlock: React.FC<WorkListBlockProps> = ({
  id,
  sectionTitle,
  work,
  highlightCount,
}) => {
  const items = (work ?? []).filter(cmsObjectNotNull)
  if (items.length === 0) return null

  const workHighlighted = items.slice(0, highlightCount)
  const workRest = items.slice(highlightCount)

  const hasWorkHighlighted = workHighlighted.length > 0
  const hasWorkRest = workRest.length > 0

  return (
    <>
      <SectionBlockWrapper id={id} innerClassName="flex flex-col">
        {sectionTitle && <SectionBlockTitle border={false}>{sectionTitle}</SectionBlockTitle>}
        {hasWorkHighlighted && <WorkHighlightList items={workHighlighted} />}
      </SectionBlockWrapper>

      <SectionBlockWrapper
        innerClassName="flex flex-col"
        sectionClassName="overflow-hidden pb-32 -mb-32 pt-32 -mt-32"
      >
        {hasWorkRest && <WorkRestList items={workRest} />}
      </SectionBlockWrapper>
    </>
  )
}
