import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { BrutalistShadow } from '@/components/BrutalistShadow'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

export type ImageHoverCycleProps = {
  images: MediaType[]
  activeIndex: number
  className?: string
}

export function ImageHoverCycle({ images, activeIndex, className }: ImageHoverCycleProps) {
  return (
    <BrutalistShadow offset="var(--pop-distance)" stroke="0.125rem" className={className}>
      {images.map((img, i) => {
        const isFirst = i === 0
        const isActive = activeIndex === i

        return (
          <Media
            key={img.id ?? i}
            resource={img}
            loading="eager"
            className={cn(
              isFirst ? 'w-full h-auto block' : 'absolute inset-0',
              isActive ? '' : 'invisible',
            )}
            pictureClassName={isFirst ? '' : 'block size-full'}
            imgClassName="size-full object-cover"
          />
        )
      })}
    </BrutalistShadow>
  )
}
