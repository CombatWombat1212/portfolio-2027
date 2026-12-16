import type { Field } from 'payload'
import { InlineImageBlock } from 'src/blocks/InlineImage/config'
import { TiltedBoxBlock } from 'src/blocks/TiltedBox/config'

import {
  FixedToolbarFeature,
  HeadingFeature,
  lexicalEditor,
  BlocksFeature,
} from '@payloadcms/richtext-lexical'

export const homeFields: Field[] = [
  {
    name: 'homeHeading',
    label: 'Heading',
    type: 'richText',
    editor: lexicalEditor({
      features: () => [
        HeadingFeature({ enabledHeadingSizes: ['h1'] }),
        FixedToolbarFeature(),
        BlocksFeature({
          inlineBlocks: [InlineImageBlock, TiltedBoxBlock],
        }),
      ],
    }),
    required: true,
  },
  {
    name: 'description',
    type: 'richText',
    editor: lexicalEditor({
      features: () => [],
    }),
    required: true,
  },
  
]
