import React from 'react'

import type { InlineImageBlock as InlineImageBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

export const InlineImageBlock: React.FC<InlineImageBlockProps> = ({ caption, image }) => {
  const firstImage = image?.[0]
  if (!firstImage) return null

  const vars = {
    '--pop-distance': '0.4rem',
  } as React.CSSProperties

  return (
    <span className="relative inline-block align-baseline mx-2 group z-10" style={vars}>
      {caption && (
        <span className="type-h6 absolute bottom-full left-0 mb-2 whitespace-nowrap">
          {caption}
        </span>
      )}
      <div className="relative transition-transform duration-300 ease-spring group-hover:scale-200 z-10">
        <Media
          resource={firstImage}
          className="w-[8rem] h-auto pr-(--pop-distance) pb-(--pop-distance) block z-1"
          imgClassName="size-full border-2 border-foreground object-cover"
        />
        <div className="pt-(--pop-distance) pl-(--pop-distance) absolute inset-0 -z-1">
          <div className="bg-foreground size-full" />
        </div>
      </div>
    </span>
  )
}
