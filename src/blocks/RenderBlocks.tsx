import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { slugify } from '@/fields/sectionId/slugify'

// Disabled block, code kept for reference in src/blocks/_ArchiveBlock
// import { ArchiveBlock } from '@/blocks/_ArchiveBlock/Component'
// Disabled block, code kept for reference in src/blocks/_CallToAction
// import { CallToActionBlock } from '@/blocks/_CallToAction/Component'
// import { ContentBlock } from '@/blocks/Content/Component'

import { WorkContentBlock } from '@/blocks/WorkContent/Component'
import { ExperienceListBlock } from '@/blocks/ExperienceList/Component'
import { FocusListBlock } from '@/blocks/FocusList/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { FunListBlock } from '@/blocks/FunList/Component'
import { FunGalleryBlock } from '@/blocks/FunGallery/Component'
import { MediaBlock } from '@/blocks/Media/Component'
import { RelatedWorkBlock } from '@/blocks/RelatedWork/Component'
import { WorkListBlock } from '@/blocks/WorkList/Component'
import { VibeListBlock } from '@/blocks/VibeList/Component'
import { VibeCarouselBlock } from '@/blocks/VibeCarousel/Component'

const blockComponents = {
  // archive: ArchiveBlock,
  // content: ContentBlock,
  // cta: CallToActionBlock,
  relatedWorkBlock: RelatedWorkBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  workContentBlock: WorkContentBlock,
  experienceListBlock: ExperienceListBlock,
  focusListBlock: FocusListBlock,
  funGalleryBlock: FunGalleryBlock,
  vibeListBlock: VibeListBlock,
  vibeCarouselBlock: VibeCarouselBlock,
  funListBlock: FunListBlock,
  workListBlock: WorkListBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType as keyof typeof blockComponents]

            if (Block) {
              const anchorId = block.sectionId ? slugify(block.sectionId) : block.id || undefined

              return (
                <div className="my-16" key={index} id={anchorId}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}

                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
