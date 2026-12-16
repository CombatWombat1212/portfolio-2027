import React from 'react'

import type { InlineImageBlock as InlineImageBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

// Rendered inline inside rich text (e.g. the home hero h1), so only phrasing elements here.
export const InlineImageBlock: React.FC<InlineImageBlockProps> = ({ caption, image }) => {
  const firstImage = image?.[0]
  if (!firstImage) return null

  

  return (
    <>
      {/* <span className="relative inline-block align-middle">
        {caption && (
          <span className="type-h6 absolute bottom-full left-0 mb-2 whitespace-nowrap">
            {caption}
          </span>
        )}
        <Media
          resource={first}
          htmlElement={null}
          size="124px"
          imgClassName="block h-[6rem] w-[7.75rem] border-2 border-foreground object-cover"
        />
      </span> */}
    </>
  )
}
