import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

// Disabled block, code kept for reference in src/blocks/_ArchiveBlock
// import { ArchiveBlock } from '@/blocks/_ArchiveBlock/Component'
// Disabled block, code kept for reference in src/blocks/_CallToAction
// import { CallToActionBlock } from '@/blocks/_CallToAction/Component'
// import { ContentBlock } from '@/blocks/Content/Component'

import { ContentGalleryBlock } from '@/blocks/ContentGallery/Component'
import { ExperienceBlock } from '@/blocks/Experience/Component'
import { FocusBlock } from '@/blocks/Focus/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { GalleryBlock } from '@/blocks/Gallery/Component'
import { MediaBlock } from '@/blocks/Media/Component'
import { OtherListBlock } from '@/blocks/OtherList/Component'
import { RelatedWorksBlock } from '@/blocks/RelatedWorks/Component'
import { WorkListBlock } from '@/blocks/WorkList/Component'

const blockComponents = {
  // archive: ArchiveBlock,
  // content: ContentBlock,
  // cta: CallToActionBlock,
  relatedWorksBlock: RelatedWorksBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  contentGalleryBlock: ContentGalleryBlock,
  experienceBlock: ExperienceBlock,
  focusBlock: FocusBlock,
  galleryBlock: GalleryBlock,
  otherListBlock: OtherListBlock,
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
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className="my-16" key={index}>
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
