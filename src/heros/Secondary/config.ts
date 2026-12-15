import type { Field } from 'payload'
import {
  lexicalEditor,
  BlocksFeature,
  HeadingFeature,
  FixedToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { InlineImageBlock } from 'src/blocks/InlineImage/config'

export const secondaryFields: Field[] = [
  {
    name: 'secondaryHeading',
    label: 'Heading',
    type: 'richText',
    editor: lexicalEditor({
      features: ({}) => [
        FixedToolbarFeature(),
        HeadingFeature({ enabledHeadingSizes: ['h1'] }),
        BlocksFeature({
          inlineBlocks: [InlineImageBlock],
        }),
      ],
    }),
    required: true,
  },
]
