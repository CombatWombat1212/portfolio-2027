import React from 'react'

import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { FunListBlock as FunListBlockProps } from '@/payload-types'

export const FunListBlock: React.FC<FunListBlockProps> = (props) => {
  return <SectionBlockWrapper id={props.id} />
}
