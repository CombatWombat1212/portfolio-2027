import React from 'react'

import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { ExperienceListBlock as ExperienceListBlockProps } from '@/payload-types'

export const ExperienceListBlock: React.FC<ExperienceListBlockProps> = (props) => {
  return <SectionBlockWrapper id={props.id} />
}
