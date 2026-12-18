import React from 'react'

import { SectionBlockWrapper } from '@/components/SectionBlock/SectionBlockWrapper'

import type { ContactBlock as ContactBlockProps } from '@/payload-types'

export const ContactBlock: React.FC<ContactBlockProps> = (props) => {
  return <SectionBlockWrapper id={props.id} />
}
