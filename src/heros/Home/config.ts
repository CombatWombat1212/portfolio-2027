import type { Field } from 'payload'
import { InlineImageBlock } from 'src/blocks/InlineImage/config'

import {
  UnderlineFeature,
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
        UnderlineFeature(),
        FixedToolbarFeature(),
        BlocksFeature({
          inlineBlocks: [InlineImageBlock],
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
