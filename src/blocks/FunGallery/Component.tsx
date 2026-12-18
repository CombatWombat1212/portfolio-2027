import React from 'react'

import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { FunGalleryBlock as FunGalleryBlockProps } from '@/payload-types'

export const FunGalleryBlock: React.FC<FunGalleryBlockProps> = (props) => {
  return <SectionBlockWrapper id={props.id} />
}
