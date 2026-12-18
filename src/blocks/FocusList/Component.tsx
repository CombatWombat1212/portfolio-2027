import React from 'react'

import { SectionBlockTitle } from '@/components/SectionBlock/SectionBlockTitle'
import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { FocusListBlock as FocusListBlockProps } from '@/payload-types'

import { BadgePile } from '@/components/BadgePile'

export const FocusListBlock: React.FC<FocusListBlockProps> = ({ id, sectionTitle, items }) => {
  const focusItems = (items ?? []).map(({ item }) => item).filter((item): item is string => !!item)
  if (focusItems.length === 0) return null

  return (
    <SectionBlockWrapper id={id} innerClassName="flex flex-col">
      {sectionTitle && <SectionBlockTitle>{sectionTitle}</SectionBlockTitle>}
      <BadgePile ariaLabel={sectionTitle ?? 'Focus'} items={focusItems} />
    </SectionBlockWrapper>
  )
}
