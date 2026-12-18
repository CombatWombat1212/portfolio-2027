import React from 'react'

import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { WorkContentBlock as WorkContentBlockProps } from '@/payload-types'

export const WorkContentBlock: React.FC<WorkContentBlockProps> = (props) => {
  return <SectionBlockWrapper id={props.id} />
}
