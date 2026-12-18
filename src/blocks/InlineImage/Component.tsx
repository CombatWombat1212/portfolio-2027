'use client'

import React from 'react'

import type { InlineImageBlock as InlineImageBlockProps } from '@/payload-types'

import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'
import { cn } from '@/utilities/ui'

import { ImageHoverCycle } from './ImageHoverCycle'
import { useImageCycle } from './utilities/useImageCycle'

const config = {
  popDistance: '0.4rem',
  thumbnailWidth: '8rem',
  expandedScale: 2, // Multiplier
  openTransitionDuration: 0, // ms
  openToStartDelay: 700, // ms
  imageHoldDuration: 700, // ms
  loopDelay: 1800, // ms
}

export const InlineImageBlock: React.FC<InlineImageBlockProps> = ({ caption, image }) => {
  const images = (image ?? []).filter(cmsObjectNotNull)
  const count = images.length

  const { hovered, activeIndex, onMouseEnter, onMouseLeave } = useImageCycle(count, config)

  if (count === 0) return null

  const vars = {
    '--pop-distance': config.popDistance,
    '--thumbnail-width': config.thumbnailWidth,
    '--expanded-scale': config.expandedScale,
  } as React.CSSProperties

  return (
    <span
      className="relative inline-block align-baseline mx-2 z-10"
      style={vars}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {caption && (
        <span className="type-h6 absolute bottom-full left-0 mb-2 whitespace-nowrap">
          {caption}
        </span>
      )}

      <ImageHoverCycle
        images={images.slice(0, 1)}
        activeIndex={0}
        className="w-(--thumbnail-width) z-10"
      />

      <span
        className={cn(
          'pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50',
          'w-[calc((var(--thumbnail-width)-var(--pop-distance))*var(--expanded-scale)+var(--pop-distance))]',
          hovered ? '' : 'invisible',
        )}
      >
        {count > 1 && (
          <span className="type-h6 absolute bottom-full right-(--pop-distance) mb-2 whitespace-nowrap">
            {activeIndex + 1}/{count}
          </span>
        )}
        <ImageHoverCycle images={images} activeIndex={activeIndex} />
      </span>
    </span>
  )
}
