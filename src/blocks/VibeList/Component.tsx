import React from 'react'

import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { VibeListBlock as VibeListBlockProps } from '@/payload-types'

export const VibeListBlock: React.FC<VibeListBlockProps> = (props) => {
  return <SectionBlockWrapper id={props.id} />
}
