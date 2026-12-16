import React from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

export type ImageFrameProps = {
  images: MediaType[]
  activeIndex: number
  className?: string
  children?: React.ReactNode
}

export function ImageFrame({ images, activeIndex, className, children }: ImageFrameProps) {
  return (
    <div className={cn('relative', className)}>
      {children}
      {images.map((img, i) => {
        const isFirst = i === 0
        const isActive = activeIndex === i

        return (
          <Media
            key={img.id ?? i}
            resource={img}
            loading="eager"
            className={cn(
              'pr-(--pop-distance) pb-(--pop-distance) z-1',
              isFirst ? 'w-full h-auto block' : 'absolute inset-0',
              isActive ? '' : 'invisible',
            )}
            pictureClassName={isFirst ? '' : 'block size-full'}
            imgClassName="size-full border-2 border-foreground object-cover"
          />
        )
      })}
      <div className="pt-(--pop-distance) pl-(--pop-distance) absolute inset-0 -z-1">
        <div className="bg-foreground size-full" />
      </div>
    </div>
  )
}
