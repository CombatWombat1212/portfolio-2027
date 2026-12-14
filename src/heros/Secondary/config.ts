import type { Field } from 'payload'
import { lexicalEditor, BlocksFeature, HeadingFeature } from '@payloadcms/richtext-lexical'
import { InlineImageBlock } from 'src/blocks/InlineImage/config'

export const secondaryFields: Field[] = [
  {
    name: 'secondaryHeading',
    type: 'richText',
    editor: lexicalEditor({
      features: ({}) => [
        HeadingFeature({ enabledHeadingSizes: ['h1'] }),
        BlocksFeature({
          inlineBlocks: [InlineImageBlock],
        }),
      ],
    }),
    required: true,
  },
]
