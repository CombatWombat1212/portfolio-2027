import React from 'react'

import type { TiltedBoxBlock as TiltedBoxBlockProps } from '@/payload-types'

export const TiltedBoxBlock: React.FC<TiltedBoxBlockProps> = ({ text }) => {
  if (!text) return null

  return <span>{text}</span>
}
